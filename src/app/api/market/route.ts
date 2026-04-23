import { handleApiError, jsonOk } from "@/lib/api";
import { readStore } from "@/lib/store";

export async function GET() {
  try {
    const data = await readStore();
    const products = data.products
      .filter((product) => product.status === "live")
      .map((product) => ({
        ...product,
        creator: data.creators.find((creator) => creator.id === product.creatorId)
      }))
      .filter((product) => product.creator?.status === "active");

    return jsonOk({ products });
  } catch (error) {
    return handleApiError(error);
  }
}
