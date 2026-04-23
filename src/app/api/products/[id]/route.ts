import { NextRequest } from "next/server";
import { z } from "zod";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { slugify, isValidSlug } from "@/lib/slug";
import { mutateStore } from "@/lib/store";

const updateProductSchema = z.object({
  title: z.string().min(3).max(96).optional(),
  slug: z.string().min(3).max(72).optional(),
  description: z.string().min(20).max(2000).optional(),
  priceAudCents: z.number().int().min(100).max(500_000).optional(),
  coverImageKey: z.string().optional(),
  fileKey: z.string().optional(),
  fileName: z.string().optional(),
  fileSize: z.number().int().optional(),
  fileSha256: z.string().optional(),
  status: z.enum(["draft", "review", "live", "paused", "disabled"]).optional()
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireUser(request);
    const { id } = await context.params;
    const body = updateProductSchema.parse(await request.json());

    const product = await mutateStore((data) => {
      const creator = data.creators.find((item) => item.userId === user.id);

      if (!creator) {
        throw new Error("Creator profile not found.");
      }

      const existing = data.products.find(
        (item) => item.id === id && item.creatorId === creator.id
      );

      if (!existing) {
        throw new Error("Product not found.");
      }

      if (body.slug) {
        const slug = slugify(body.slug);

        if (!isValidSlug(slug)) {
          throw new Error("Use a URL slug with lowercase letters, numbers, and hyphens.");
        }

        const collision = data.products.some(
          (item) => item.creatorId === creator.id && item.id !== id && item.slug === slug
        );

        if (collision) {
          throw new Error("A product with this slug already exists.");
        }

        existing.slug = slug;
      }

      if (body.title !== undefined) existing.title = body.title;
      if (body.description !== undefined) existing.description = body.description;
      if (body.priceAudCents !== undefined) existing.priceAudCents = body.priceAudCents;
      if (body.coverImageKey !== undefined) existing.coverImageKey = body.coverImageKey;
      if (body.fileKey !== undefined) existing.fileKey = body.fileKey;
      if (body.fileName !== undefined) existing.fileName = body.fileName;
      if (body.fileSize !== undefined) existing.fileSize = body.fileSize;
      if (body.fileSha256 !== undefined) existing.fileSha256 = body.fileSha256;

      if (body.status) {
        if (body.status === "live" && !existing.fileKey) {
          throw new Error("Upload a product file before publishing.");
        }

        existing.status = body.status;
      }

      existing.updatedAt = new Date().toISOString();
      return existing;
    });

    return jsonOk({ product });
  } catch (error) {
    return error instanceof Error ? jsonError(error.message, 422) : handleApiError(error);
  }
}
