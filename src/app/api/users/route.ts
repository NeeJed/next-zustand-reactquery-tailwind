import { NextRequest, NextResponse } from "next/server";

const NEXT_PUBLIC_API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const queryString = searchParams.toString();
  const url = `${NEXT_PUBLIC_API_BASE_URL}/users${
    queryString ? `?${queryString}` : ""
  }`;

  const response = await fetch(url);
  const users = await response.json();
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
}
