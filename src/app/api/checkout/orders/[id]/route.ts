import { NextRequest } from "next/server";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { readStore } from "@/lib/store";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const data = await readStore();
    const order = data.orders.find((item) => item.id === id);

    if (!order) {
      return jsonError("Order not found", 404);
    }

    const product = data.products.find((item) => item.id === order.productId);
    const creator = data.creators.find((item) => item.id === order.creatorId);
    const download = data.downloads.find((item) => item.orderId === order.id);

    return jsonOk({ order, product, creator, downloadId: download?.id });
  } catch (error) {
    return handleApiError(error);
  }
}
