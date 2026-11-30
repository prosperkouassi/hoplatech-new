// src/app/api/admin/leads/route.ts

import { NextRequest, NextResponse } from "next/server";

import {
  ADMIN_COOKIE_NAME,
  isValidAdminSession,
} from "@/lib/admin-session";
import { privateNoStore } from "@/lib/http-security";
import { withMysqlConnection } from "@/lib/mysql";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const privateHeaders = { "Cache-Control": privateNoStore };

export async function GET(request: NextRequest) {
  try {
    const sessionCookie =
      request.cookies.get(ADMIN_COOKIE_NAME)?.value;

    if (
      !sessionCookie ||
      !isValidAdminSession(sessionCookie)
    ) {
      return NextResponse.json(
        {
          error: "Authentification requise.",
        },
        {
          status: 401,
          headers: privateHeaders,
        }
      );
    }

    const [rows] = await withMysqlConnection((connection) =>
      connection.execute(`SELECT
        id,
        first_name,
        last_name,
        email,
        phone,
        company_name,
        sector,
        solution_slug,
        message,
        consent_at,
        created_at
       FROM hopla_leads
       ORDER BY created_at DESC
       LIMIT 100`)
    );

    return NextResponse.json(
      {
        leads: rows,
      },
      {
        headers: privateHeaders,
      }
    );
  } catch {
    console.error("Erreur chargement leads.");

    return NextResponse.json(
      {
        error: "Impossible de charger les leads.",
      },
      {
        status: 500,
        headers: privateHeaders,
      }
    );
  }
}
