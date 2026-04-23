import fs from "node:fs/promises";
import { NextRequest } from "next/server";
import { handleApiError, jsonError } from "@/lib/api";
import { sha256 } from "@/lib/hash";
import { mutateStore, resolveUploadPath } from "@/lib/store";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await context.params;
    const tokenHash = sha256(token);

    const result = await mutateStore((data) => {
      const download = data.downloads.find((item) => item.tokenHash === tokenHash);

      if (!download) {
        throw new Error("Download link not found.");
      }

      if (new Date(download.expiresAt).getTime() < Date.now()) {
        throw new Error("Download link expired.");
      }

      if (download.downloadCount >= download.maxDownloads) {
        throw new Error("Download limit reached.");
      }

      const order = data.orders.find((item) => item.id === download.orderId);
      if (!order || order.status !== "paid") {
        throw new Error("Order is not paid.");
      }

      const product = data.products.find((item) => item.id === order.productId);
      if (!product?.fileKey) {
        throw new Error("Product file not found.");
      }

      download.downloadCount += 1;

      return {
        product,
        filePath: resolveUploadPath(product.fileKey),
        download
      };
    });

    const file = await fs.readFile(result.filePath);

    return new Response(file, {
      headers: {
        "content-type": "application/octet-stream",
        "content-disposition": `attachment; filename="${result.product.fileName ?? "nomadstore-download"}"`,
        "x-nomad-download-count": String(result.download.downloadCount)
      }
    });
  } catch (error) {
    return error instanceof Error ? jsonError(error.message, 404) : handleApiError(error);
  }
}
