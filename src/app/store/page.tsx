import { redirect } from "next/navigation";
import { readStore } from "@/lib/store";

export default async function StoreRedirectPage() {
  const data = await readStore();
  const creator = data.creators.find((item) => item.status === "active");

  redirect(creator ? `/${creator.slug}` : "/");
}
