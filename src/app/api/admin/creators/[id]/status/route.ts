import { NextRequest } from "next/server";
import { nanoid } from "nanoid";
import { z } from "zod";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { requireAdmin } from "@/lib/auth";
import { mutateStore } from "@/lib/store";

const schema = z.object({
  status: z.enum(["active", "review", "disabled"])
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin(request);
    const { id } = await context.params;
    const body = schema.parse(await request.json());

    const creator = await mutateStore((data) => {
      const creator = data.creators.find((item) => item.id === id);
      if (!creator) throw new Error("Creator not found.");

      creator.status = body.status;
      data.adminEvents.push({
        id: nanoid(12),
        actorUserId: admin.id,
        entityType: "creator",
        entityId: creator.id,
        action: "status_changed",
        metadata: { status: body.status },
        createdAt: new Date().toISOString()
      });

      return creator;
    });

    return jsonOk({ creator });
  } catch (error) {
    return error instanceof Error ? jsonError(error.message, 422) : handleApiError(error);
  }
}
