import { NextRequest } from "next/server";
import { nanoid } from "nanoid";
import { z } from "zod";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { requireAdmin } from "@/lib/auth";
import { mutateStore } from "@/lib/store";

const schema = z.object({
  status: z.enum(["draft", "review", "live", "paused", "disabled"])
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin(request);
    const { id } = await context.params;
    const body = schema.parse(await request.json());

    const product = await mutateStore((data) => {
      const product = data.products.find((item) => item.id === id);
      if (!product) throw new Error("Product not found.");

      product.status = body.status;
      product.updatedAt = new Date().toISOString();
      data.adminEvents.push({
        id: nanoid(12),
        actorUserId: admin.id,
        entityType: "product",
        entityId: product.id,
        action: "status_changed",
        metadata: { status: body.status },
        createdAt: new Date().toISOString()
      });

      return product;
    });

    return jsonOk({ product });
  } catch (error) {
    return error instanceof Error ? jsonError(error.message, 422) : handleApiError(error);
  }
}
