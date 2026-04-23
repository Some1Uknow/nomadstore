import { NextRequest } from "next/server";
import { nanoid } from "nanoid";
import { z } from "zod";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { isValidSlug, slugify } from "@/lib/slug";
import { mutateStore } from "@/lib/store";

const profileSchema = z.object({
  displayName: z.string().min(2).max(80),
  slug: z.string().min(3).max(48),
  bio: z.string().max(400),
  walletAddress: z.string().min(32).max(64)
});

export async function PUT(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const body = profileSchema.parse(await request.json());

    const creator = await mutateStore((data) => {
      const slug = slugify(body.slug);

      if (!isValidSlug(slug)) {
        throw new Error("Use lowercase letters, numbers, and hyphens for the store URL.");
      }

      const collision = data.creators.some(
        (item) => item.userId !== user.id && item.slug === slug
      );

      if (collision) {
        throw new Error("That store URL is already taken.");
      }

      const existing = data.creators.find((item) => item.userId === user.id);

      if (existing) {
        existing.displayName = body.displayName;
        existing.slug = slug;
        existing.bio = body.bio;
        existing.walletAddress = body.walletAddress;
        existing.verificationStatus = "wallet";
        return existing;
      }

      const createdAt = new Date().toISOString();
      const nextCreator = {
        id: nanoid(12),
        userId: user.id,
        displayName: body.displayName,
        slug,
        bio: body.bio,
        walletAddress: body.walletAddress,
        verificationStatus: "wallet",
        status: "review",
        createdAt
      } as const;

      data.creators.push(nextCreator);
      return nextCreator;
    });

    return jsonOk({ creator });
  } catch (error) {
    return error instanceof Error ? jsonError(error.message, 422) : handleApiError(error);
  }
}
