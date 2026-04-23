import { NextRequest } from "next/server";
import { handleApiError, jsonOk } from "@/lib/api";
import { requireAdmin } from "@/lib/auth";
import { readStore } from "@/lib/store";

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request);
    const data = await readStore();

    return jsonOk({
      creators: data.creators,
      products: data.products,
      orders: data.orders,
      adminEvents: data.adminEvents
    });
  } catch (error) {
    return handleApiError(error);
  }
}
