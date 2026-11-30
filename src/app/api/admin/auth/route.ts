// src/app/api/admin/auth/route.ts

import { NextRequest, NextResponse } from "next/server";

import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_DURATION,
  createAdminSessionToken,
  isValidAdminPassword,
  isValidAdminSession,
} from "@/lib/admin-session";
import { hasAllowedMutationOrigin, privateNoStore } from "@/lib/http-security";
import { rateLimit, rateLimitHeaders } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const privateHeaders = { "Cache-Control": privateNoStore };

const requiredEnvVariables = [
  "ADMIN_PASSWORD",
  "ADMIN_SESSION_SECRET",
] as const;

for (const variable of requiredEnvVariables) {
  if (!process.env[variable]) {
    throw new Error(`Variable d'environnement manquante : ${variable}`);
  }
}

/**
 * Connexion admin
 */
export async function POST(request: NextRequest) {
  if (!hasAllowedMutationOrigin(request)) {
    return NextResponse.json(
      { error: "Origine de la requête refusée." },
      { status: 403, headers: privateHeaders }
    );
  }

  try {
    const rateLimitResult = await rateLimit(request, "admin").catch(() => {
      console.error("Limitation des connexions administrateur indisponible.");
      return null;
    });

    if (!rateLimitResult) {
      return NextResponse.json(
        { error: "Connexion temporairement indisponible. Veuillez réessayer." },
        { status: 503, headers: privateHeaders }
      );
    }

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error:
            "Trop de tentatives de connexion. Veuillez réessayer dans quelques minutes.",
        },
        {
          status: 429,
          headers: {
            ...privateHeaders,
            ...rateLimitHeaders(rateLimitResult),
          },
        }
      );
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Requête invalide." },
        {
          status: 400,
          headers: privateHeaders,
        }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Données invalides." },
        {
          status: 400,
          headers: privateHeaders,
        }
      );
    }

    const password =
      typeof (body as Record<string, unknown>).password === "string"
        ? ((body as Record<string, unknown>).password as string)
        : "";

    if (!password) {
      return NextResponse.json(
        { error: "Mot de passe requis." },
        {
          status: 400,
          headers: privateHeaders,
        }
      );
    }

    if (!isValidAdminPassword(password)) {
      return NextResponse.json(
        { error: "Identifiants incorrects." },
        {
          status: 401,
          headers: {
            ...privateHeaders,
            ...rateLimitHeaders(rateLimitResult),
          },
        }
      );
    }

    const token = createAdminSessionToken();

    const response = NextResponse.json(
      {
        success: true,
      },
      {
        headers: {
          ...privateHeaders,
          ...rateLimitHeaders(rateLimitResult),
        },
      }
    );

    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: ADMIN_SESSION_DURATION,
    });

    return response;
  } catch {
    console.error("Erreur authentification admin.");

    return NextResponse.json(
      { error: "Une erreur est survenue." },
      {
        status: 500,
        headers: privateHeaders,
      }
    );
  }
}

/**
 * Vérification de la session
 */
export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;

    if (!token || !isValidAdminSession(token)) {
      return NextResponse.json(
        {
          authenticated: false,
        },
        {
          status: 401,
          headers: privateHeaders,
        }
      );
    }

    return NextResponse.json(
      {
        authenticated: true,
      },
      {
        headers: privateHeaders,
      }
    );
  } catch {
    console.error("Erreur vérification session admin.");

    return NextResponse.json(
      {
        authenticated: false,
      },
      {
        status: 500,
        headers: privateHeaders,
      }
    );
  }
}

/**
 * Déconnexion
 */
export async function DELETE(request: NextRequest) {
  if (!hasAllowedMutationOrigin(request)) {
    return NextResponse.json(
      { error: "Origine de la requête refusée." },
      { status: 403, headers: privateHeaders }
    );
  }

  const response = NextResponse.json(
    {
      success: true,
    },
    {
      headers: privateHeaders,
    }
  );

  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });

  return response;
}
