import { NextRequest } from "next/server";
import { appConfig } from "@/lib/config";
import { readStore } from "@/lib/store";
import type { User } from "@/lib/types";

export function getRequestUserId(request: NextRequest) {
  const headerUserId = request.headers.get("x-nomad-user-id")?.trim();

  if (headerUserId) {
    return headerUserId;
  }

  if (appConfig.allowDevAuth) {
    return "demo-user";
  }

  return null;
}

export async function requireUser(request: NextRequest): Promise<User> {
  const userId = getRequestUserId(request);

  if (!userId) {
    throw new Response("Authentication required", { status: 401 });
  }

  const data = await readStore();
  const user = data.users.find((item) => item.id === userId);

  if (!user) {
    throw new Response("User not found", { status: 401 });
  }

  return user;
}

export async function requireAdmin(request: NextRequest): Promise<User> {
  const user = await requireUser(request);

  if (!appConfig.adminUserIds.includes(user.id)) {
    throw new Response("Admin access required", { status: 403 });
  }

  return user;
}

export function toRouteError(error: unknown) {
  if (error instanceof Response) {
    return error;
  }

  const message = error instanceof Error ? error.message : "Unexpected server error";
  return Response.json({ error: message }, { status: 500 });
}
