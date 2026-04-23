import { NextRequest } from "next/server";
import { handleApiError, jsonError, jsonOk } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { saveUpload } from "@/lib/store";

const maxUploadBytes = 8 * 1024 * 1024;

export async function POST(request: NextRequest) {
  try {
    await requireUser(request);
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return jsonError("Upload a file field named file.", 422);
    }

    if (file.size > maxUploadBytes) {
      return jsonError("Files over 8 MB need production storage. Use a smaller file for MVP testing.", 413);
    }

    const upload = await saveUpload(file);
    return jsonOk(upload);
  } catch (error) {
    return handleApiError(error);
  }
}
