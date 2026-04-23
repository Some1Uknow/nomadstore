import { NextRequest } from "next/server";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { readStore } from "@/lib/store";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ creatorSlug: string; productSlug: string }> }
) {
  try {
    const { creatorSlug, productSlug } = await context.params;
    const data = await readStore();
    const creator = data.creators.find((item) => item.slug === creatorSlug && item.status === "active");

    if (!creator) {
      return jsonError("Creator not found", 404);
    }

    const product = data.products.find(
      (item) =>
        item.creatorId === creator.id && item.slug === productSlug && item.status === "live"
    );

    if (!product) {
      return jsonError("Product not found", 404);
    }

    return jsonOk({ product, creator });
  } catch (error) {
    return handleApiError(error);
  }
}
