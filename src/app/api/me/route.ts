import { NextRequest } from "next/server";
import { getRequestUserId } from "@/lib/auth";
import { handleApiError, jsonOk } from "@/lib/api";
import { readStore } from "@/lib/store";

export async function GET(request: NextRequest) {
  try {
    const userId = getRequestUserId(request) ?? "demo-user";
    const data = await readStore();
    const user = data.users.find((item) => item.id === userId) ?? data.users[0];
    const creator = data.creators.find((item) => item.userId === user.id);

    return jsonOk({ user, creator });
  } catch (error) {
    return handleApiError(error);
  }
}
