import { NextRequest, NextResponse } from "next/server";
import { getBetterAuthSessionToken } from "@/lib/session";

const baseUrl = process.env.BASE_URL;

export async function POST(request: NextRequest) {
  try {
    const sessionToken = await getBetterAuthSessionToken();

    if (!sessionToken) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const target = `${baseUrl}/api/comparative-analysis/`;
    

    const response = await fetch(target, {
      method: "POST",
      body: formData,
      headers: {
        "Cookie": `auth_session=${sessionToken}`,
      },
    });

    const json = await response.json();
    
    return NextResponse.json(json, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const sessionToken = await getBetterAuthSessionToken();

    if (!sessionToken) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const url = new URL(request.url);
    const query = url.search ?? "";
    const target = `${baseUrl}/api/comparative-analysis/${query}`;

    const response = await fetch(target, {
      method: "GET",
      headers: {
        "Cookie": `auth_session=${sessionToken}`,
      },
    });

    const json = await response.json();
    
    return NextResponse.json(json, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}

