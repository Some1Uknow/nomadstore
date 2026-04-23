import { NextRequest } from "next/server";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { readStore } from "@/lib/store";

export async function GET(_request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await context.params;
    const data = await readStore();
    const creator = data.creators.find((item) => item.slug === slug && item.status !== "disabled");

    if (!creator) {
      return jsonError("Creator not found", 404);
    }

    const products = data.products.filter(
      (product) => product.creatorId === creator.id && product.status === "live"
    );

    return jsonOk({ creator, products });
  } catch (error) {
    return handleApiError(error);
  }
}
