import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();
    console.log("Фидбек получен", { name, email, message });
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return NextResponse.json({
      success: true,
      message: "Спасибо за обратную связь!",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Ошибка сервера" },
      { status: 500 },
    );
  }
}
