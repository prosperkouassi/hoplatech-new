// src/app/api/contact/route.ts

import { NextRequest, NextResponse } from "next/server";

import type { ResultSetHeader } from "mysql2/promise";
import nodemailer from "nodemailer";

import { hasAllowedMutationOrigin, privateNoStore } from "@/lib/http-security";
import { withMysqlConnection } from "@/lib/mysql";
import { rateLimit, rateLimitHeaders } from "@/lib/rate-limit";

export const runtime = "nodejs";

const privateHeaders = { "Cache-Control": privateNoStore };

/* =========================================================
   VARIABLES D'ENVIRONNEMENT
========================================================= */

const requiredSmtpVariables = [
  "SMTP_HOST",
  "SMTP_USER",
  "SMTP_PASSWORD",
  "CONTACT_NOTIFICATION_EMAIL",
] as const;

/* =========================================================
   SMTP / NODEMAILER
========================================================= */

const smtpPort = Number(process.env.SMTP_PORT ?? 465);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: smtpPort,
  secure: smtpPort === 465,

  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

/* =========================================================
   LIMITES DES CHAMPS
========================================================= */

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_LENGTH = 30;
const MAX_COMPANY_LENGTH = 150;
const MAX_SECTOR_LENGTH = 100;
const MAX_SOLUTION_LENGTH = 100;
const MAX_MESSAGE_LENGTH = 5000;

/* =========================================================
   UTILITAIRES
========================================================= */

function cleanString(
  value: unknown
): string {
  return typeof value === "string"
    ? value.trim()
    : "";
}

function isValidEmail(
  email: string
): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    email
  );
}

/*
 * Échappement HTML pour éviter qu'un utilisateur
 * puisse injecter du HTML dans l'e-mail reçu.
 */
function escapeHtml(
  value: string
): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* =========================================================
   POST /api/contact
========================================================= */

export async function POST(
  request: NextRequest
) {
  if (!hasAllowedMutationOrigin(request)) {
    return NextResponse.json(
      { error: "Origine de la requête refusée." },
      { status: 403, headers: privateHeaders }
    );
  }

  try {
    /* =====================================================
       LECTURE DU BODY
    ===================================================== */

    let body: unknown;

    try {
      body =
        await request.json();
    } catch {
      return NextResponse.json(
        {
          error:
            "Requête invalide.",
        },
        {
          status: 400,
          headers: privateHeaders,
        }
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        {
          error:
            "Données invalides.",
        },
        {
          status: 400,
          headers: privateHeaders,
        }
      );
    }

    const data =
      body as Record<
        string,
        unknown
      >;

    /* =====================================================
       NETTOYAGE DES DONNÉES
    ===================================================== */

    const prenom =
      cleanString(data.prenom);

    const nom =
      cleanString(data.nom);

    const email =
      cleanString(
        data.email
      ).toLowerCase();

    const telephone =
      cleanString(
        data.telephone
      );

    const entreprise =
      cleanString(
        data.entreprise
      );

    const secteur =
      cleanString(
        data.secteur
      );

    const solution =
      cleanString(
        data.solution
      );

    const message =
      cleanString(
        data.message
      );

    const consent =
      data.consent === true;

    /* =====================================================
       HONEYPOT ANTI-SPAM
    ===================================================== */

    /*
     * Le champ "website" doit rester vide.
     *
     * Les robots remplissent souvent automatiquement
     * tous les champs d'un formulaire.
     *
     * Si ce champ est rempli, on simule une réussite,
     * mais aucune donnée n'est enregistrée.
     */

    const website =
      cleanString(
        data.website
      );

    if (website) {
      return NextResponse.json(
        {
          success: true,
        },
        {
          status: 201,
          headers: privateHeaders,
        }
      );
    }

    /* =====================================================
       VALIDATION DES CHAMPS OBLIGATOIRES
    ===================================================== */

    if (
      !prenom ||
      !nom ||
      !email ||
      !message ||
      !consent
    ) {
      return NextResponse.json(
        {
          error:
            "Veuillez remplir tous les champs obligatoires.",
        },
        {
          status: 400,
          headers: privateHeaders,
        }
      );
    }

    /* =====================================================
       VALIDATION EMAIL
    ===================================================== */

    if (
      !isValidEmail(email)
    ) {
      return NextResponse.json(
        {
          error:
            "L'adresse e-mail est invalide.",
        },
        {
          status: 400,
          headers: privateHeaders,
        }
      );
    }

    /* =====================================================
       VALIDATION DES LONGUEURS
    ===================================================== */

    if (
      prenom.length >
        MAX_NAME_LENGTH ||
      nom.length >
        MAX_NAME_LENGTH ||
      email.length >
        MAX_EMAIL_LENGTH ||
      telephone.length >
        MAX_PHONE_LENGTH ||
      entreprise.length >
        MAX_COMPANY_LENGTH ||
      secteur.length >
        MAX_SECTOR_LENGTH ||
      solution.length >
        MAX_SOLUTION_LENGTH ||
      message.length >
        MAX_MESSAGE_LENGTH
    ) {
      return NextResponse.json(
        {
          error:
            "Certaines données dépassent la longueur autorisée.",
        },
        {
          status: 400,
          headers: privateHeaders,
        }
      );
    }

    /* =====================================================
       RATE LIMITING
    ===================================================== */

    /*
     * Maximum :
     *
     * 5 requêtes valides
     * par période glissante de 10 minutes
     * pour une même adresse IP.
     */

    const rateLimitResult = await rateLimit(request, "contact").catch(() => {
      console.error("Limitation des demandes de contact indisponible.");
      return null;
    });

    if (!rateLimitResult) {
      return NextResponse.json(
        { error: "Envoi temporairement indisponible. Veuillez réessayer." },
        { status: 503, headers: privateHeaders }
      );
    }

    if (
      !rateLimitResult.success
    ) {
      return NextResponse.json(
        {
          error:
            "Trop de demandes ont été envoyées. Veuillez réessayer dans quelques minutes.",
        },
        {
          status: 429,

          headers: { ...privateHeaders, ...rateLimitHeaders(rateLimitResult) },
        }
      );
    }

    /* =====================================================
       ENREGISTREMENT MYSQL
    ===================================================== */

    /*
     * Le lead est enregistré AVANT l'envoi
     * de la notification email.
     *
     * Ainsi, une panne SMTP ne peut pas faire
     * perdre une demande commerciale.
     */

    const [result] = await withMysqlConnection((connection) =>
      connection.execute<ResultSetHeader>(
        `
        INSERT INTO hopla_leads
        (
          first_name,
          last_name,
          email,
          phone,
          company_name,
          sector,
          solution_slug,
          message,
          consent_at,
          created_at,
          updated_at
        )
        VALUES
        (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW(), NOW())
        `,
        [
          prenom,
          nom,
          email,
          telephone || null,
          entreprise || null,
          secteur || null,
          solution || null,
          message,
        ]
      )
    );

    /* =====================================================
       NOTIFICATION EMAIL
    ===================================================== */

    /*
     * Important :
     *
     * Si l'envoi de l'e-mail échoue,
     * le lead reste enregistré dans MySQL.
     *
     * On journalise simplement l'erreur SMTP.
     */

    let emailSent = false;
    let smtpStatus = "not_attempted";

    try {
      for (const variable of requiredSmtpVariables) {
        if (!process.env[variable]) {
          throw new Error(`Variable d'environnement manquante : ${variable}`);
        }
      }

      await transporter.verify();
      smtpStatus = "connected";

      /*
       * Valeurs sécurisées pour le contenu HTML.
       */

      const safePrenom =
        escapeHtml(prenom);

      const safeNom =
        escapeHtml(nom);

      const safeEmail =
        escapeHtml(email);

      const safeTelephone =
        escapeHtml(
          telephone ||
            "Non renseigné"
        );

      const safeEntreprise =
        escapeHtml(
          entreprise ||
            "Non renseignée"
        );

      const safeSecteur =
        escapeHtml(
          secteur ||
            "Non renseigné"
        );

      const safeSolution =
        escapeHtml(
          solution ||
            "Non renseignée"
        );

      const safeMessage =
        escapeHtml(message);

      await transporter.sendMail({
        /*
         * L'expéditeur doit correspondre
         * au compte SMTP Hostinger.
         */

        from:
          `"AlteractWeb — Nouveau lead" <${process.env.SMTP_USER}>`,

        /*
         * Destinataire de la notification.
         */

        to:
          process.env
            .CONTACT_NOTIFICATION_EMAIL,

        /*
         * Très pratique :
         *
         * lorsque Prosper clique sur "Répondre"
         * dans sa messagerie, la réponse part
         * directement vers le prospect.
         */

        replyTo: email,

        subject:
          `Nouveau lead AlteractWeb — ${prenom} ${nom}`,

        /* =================================================
           VERSION TEXTE
        ================================================= */

        text: `
NOUVEAU LEAD ALTERACTWEB

Une nouvelle demande a été envoyée depuis AlteractWeb.com.

----------------------------------------

Prénom : ${prenom}
Nom : ${nom}
E-mail : ${email}
Téléphone : ${telephone || "Non renseigné"}
Entreprise : ${entreprise || "Non renseignée"}
Secteur : ${secteur || "Non renseigné"}
Solution : ${solution || "Non renseignée"}

----------------------------------------

MESSAGE

${message}

----------------------------------------

Lead #${result.insertId}

Retrouvez également cette demande dans le back-office AlteractWeb.
        `.trim(),

        /* =================================================
           VERSION HTML
        ================================================= */

        html: `
          <div
            style="
              margin:0;
              padding:0;
              background:#f5f5f5;
              font-family:Arial,Helvetica,sans-serif;
              color:#1f2937;
            "
          >

            <div
              style="
                max-width:650px;
                margin:0 auto;
                padding:32px 20px;
              "
            >

              <div
                style="
                  background:#ffffff;
                  border-radius:12px;
                  overflow:hidden;
                  border:1px solid #e5e7eb;
                "
              >

                <!-- HEADER -->

                <div
                  style="
                    padding:28px 32px;
                    background:#111827;
                    color:#ffffff;
                  "
                >

                  <div
                    style="
                      font-size:13px;
                      text-transform:uppercase;
                      letter-spacing:1px;
                      opacity:0.75;
                      margin-bottom:8px;
                    "
                  >
                    AlteractWeb
                  </div>

                  <div
                    style="
                      font-size:24px;
                      font-weight:700;
                    "
                  >
                    Nouveau lead
                  </div>

                </div>

                <!-- CONTENU -->

                <div
                  style="
                    padding:32px;
                  "
                >

                  <p
                    style="
                      margin-top:0;
                      margin-bottom:28px;
                      color:#6b7280;
                      line-height:1.6;
                    "
                  >
                    Une nouvelle demande a été envoyée depuis
                    le formulaire de contact AlteractWeb.
                  </p>

                  <!-- INFORMATIONS -->

                  <table
                    width="100%"
                    cellpadding="0"
                    cellspacing="0"
                    style="
                      border-collapse:collapse;
                      font-size:15px;
                    "
                  >

                    <tr>
                      <td
                        style="
                          padding:10px 0;
                          width:145px;
                          color:#6b7280;
                        "
                      >
                        Contact
                      </td>

                      <td
                        style="
                          padding:10px 0;
                          font-weight:600;
                        "
                      >
                        ${safePrenom} ${safeNom}
                      </td>
                    </tr>

                    <tr>
                      <td
                        style="
                          padding:10px 0;
                          color:#6b7280;
                        "
                      >
                        E-mail
                      </td>

                      <td
                        style="
                          padding:10px 0;
                        "
                      >
                        <a
                          href="mailto:${safeEmail}"
                          style="
                            color:#111827;
                            text-decoration:none;
                          "
                        >
                          ${safeEmail}
                        </a>
                      </td>
                    </tr>

                    <tr>
                      <td
                        style="
                          padding:10px 0;
                          color:#6b7280;
                        "
                      >
                        Téléphone
                      </td>

                      <td
                        style="
                          padding:10px 0;
                        "
                      >
                        ${safeTelephone}
                      </td>
                    </tr>

                    <tr>
                      <td
                        style="
                          padding:10px 0;
                          color:#6b7280;
                        "
                      >
                        Entreprise
                      </td>

                      <td
                        style="
                          padding:10px 0;
                        "
                      >
                        ${safeEntreprise}
                      </td>
                    </tr>

                    <tr>
                      <td
                        style="
                          padding:10px 0;
                          color:#6b7280;
                        "
                      >
                        Secteur
                      </td>

                      <td
                        style="
                          padding:10px 0;
                        "
                      >
                        ${safeSecteur}
                      </td>
                    </tr>

                    <tr>
                      <td
                        style="
                          padding:10px 0;
                          color:#6b7280;
                        "
                      >
                        Solution
                      </td>

                      <td
                        style="
                          padding:10px 0;
                        "
                      >
                        ${safeSolution}
                      </td>
                    </tr>

                  </table>

                  <!-- MESSAGE -->

                  <div
                    style="
                      margin-top:30px;
                      padding-top:28px;
                      border-top:1px solid #e5e7eb;
                    "
                  >

                    <div
                      style="
                        font-size:13px;
                        font-weight:700;
                        text-transform:uppercase;
                        letter-spacing:0.7px;
                        color:#6b7280;
                        margin-bottom:14px;
                      "
                    >
                      Message
                    </div>

                    <div
                      style="
                        padding:20px;
                        background:#f9fafb;
                        border-radius:8px;
                        line-height:1.7;
                        white-space:pre-line;
                      "
                    >${safeMessage}</div>

                  </div>

                  <!-- LEAD ID -->

                  <div
                    style="
                      margin-top:28px;
                      font-size:13px;
                      color:#9ca3af;
                    "
                  >
                    Lead #${result.insertId}
                  </div>

                </div>

                <!-- FOOTER -->

                <div
                  style="
                    padding:20px 32px;
                    background:#f9fafb;
                    border-top:1px solid #e5e7eb;
                    font-size:12px;
                    color:#9ca3af;
                  "
                >
                  Cette demande est également enregistrée
                  dans le back-office AlteractWeb.
                </div>

              </div>

            </div>

          </div>
        `,
      });

      emailSent = true;
      smtpStatus = "sent";

    } catch {
      smtpStatus = "error";
      /*
       * L'enregistrement MySQL a déjà réussi.
       * On ne renvoie donc PAS une erreur au visiteur.
       */

      console.error(
        `Lead #${result.insertId} enregistré mais notification email non envoyée.`
      );
    }

    /* =====================================================
       RÉPONSE AU FRONT
    ===================================================== */

    return NextResponse.json(
      {
        success: true,
        email: {
          sent: emailSent,
          status: smtpStatus,
          error: smtpStatus === "error" ? "Notification indisponible." : null,
        },
      },
      {
        status: 201,

        headers: { ...privateHeaders, ...rateLimitHeaders(rateLimitResult) },
      }
    );
  } catch {
    /* =====================================================
       ERREUR GLOBALE
    ===================================================== */

    console.error("Erreur API contact.");

    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de l'envoi. Veuillez réessayer.",
      },
      {
        status: 500,
        headers: privateHeaders,
      }
    );
  }
}
