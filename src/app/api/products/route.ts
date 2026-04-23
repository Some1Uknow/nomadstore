import { NextRequest } from "next/server";
import { nanoid } from "nanoid";
import { z } from "zod";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { slugify, isValidSlug } from "@/lib/slug";
import { mutateStore, readStore } from "@/lib/store";

const productSchema = z.object({
  title: z.string().min(3).max(96),
  slug: z.string().min(3).max(72).optional(),
  description: z.string().min(20).max(2000),
  priceAudCents: z.number().int().min(100).max(500_000),
  coverImageKey: z.string().optional(),
  fileKey: z.string().optional(),
  fileName: z.string().optional(),
  fileSize: z.number().int().optional(),
  fileSha256: z.string().optional(),
  publish: z.boolean().optional()
});

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const data = await readStore();
    const creator = data.creators.find((item) => item.userId === user.id);

    if (!creator) {
      return jsonOk({ products: [], creator: null });
    }

    const products = data.products
      .filter((product) => product.creatorId === creator.id)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

    return jsonOk({ products, creator });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const body = productSchema.parse(await request.json());

    const product = await mutateStore((data) => {
      const creator = data.creators.find((item) => item.userId === user.id);

      if (!creator) {
        throw new Error("Create a creator profile before publishing products.");
      }

      const slug = body.slug ? slugify(body.slug) : slugify(body.title);

      if (!isValidSlug(slug)) {
        throw new Error("Use a URL slug with lowercase letters, numbers, and hyphens.");
      }

      const collision = data.products.some(
        (item) => item.creatorId === creator.id && item.slug === slug
      );

      if (collision) {
        throw new Error("A product with this slug already exists.");
      }

      const createdAt = new Date().toISOString();
      const nextProduct = {
        id: nanoid(12),
        creatorId: creator.id,
        title: body.title,
        slug,
        description: body.description,
        priceAudCents: body.priceAudCents,
        coverImageKey: body.coverImageKey,
        fileKey: body.fileKey,
        fileName: body.fileName,
        fileSize: body.fileSize,
        fileSha256: body.fileSha256,
        status: body.publish ? "live" : "draft",
        createdAt,
        updatedAt: createdAt
      } as const;

      data.products.push(nextProduct);
      return nextProduct;
    });

    return jsonOk({ product }, { status: 201 });
  } catch (error) {
    return error instanceof Error ? jsonError(error.message, 422) : handleApiError(error);
  }
}
