import { errorResponse, successResponse } from "@/lib/api/response";
import { sql } from "@/lib/db";
import { busesSchema, busType } from "@/schemas/buses.schema";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const res = await sql.query(`SELECT * FROM buses`);

    const check = busesSchema.safeParse(res);

    if (!check.success) {
      return errorResponse("INVALID_TYPE", "required", 400);
    }

    const data = check.data;

    return successResponse<busType[]>(data, 200);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
