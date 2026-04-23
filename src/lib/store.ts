import fs from "node:fs/promises";
import path from "node:path";
import { nanoid } from "nanoid";
import type { Creator, Product, StoreData } from "@/lib/types";
import { sha256 } from "@/lib/hash";

const dataDir = path.join(process.cwd(), "data");
const uploadsDir = path.join(dataDir, "uploads");
const storePath = path.join(dataDir, "store.json");

let storeLock = Promise.resolve();

const now = () => new Date().toISOString();

function demoFileKey(name: string) {
  return `demo/${name}`;
}

function seedData(): StoreData {
  const createdAt = now();
  const creator: Creator = {
    id: "creator-demo",
    userId: "demo-user",
    displayName: "Aussie Template Club",
    slug: "aussie-template-club",
    bio: "Practical digital kits for independent Australian creators, operators, and small teams.",
    walletAddress: "GCv6yxgSwbxQAgMFaA1tykndaEC1ghaRjW3BLrfpmu6L",
    verificationStatus: "wallet",
    status: "active",
    createdAt
  };

  const products: Product[] = [
    {
      id: "product-template-kit",
      creatorId: creator.id,
      title: "Melbourne Creator Kit",
      slug: "melbourne-creator-kit",
      description:
        "A compact Notion workspace for launch checklists, sponsorship outreach, paid downloads, and post-sale support.",
      priceAudCents: 900,
      coverImageKey: "seed-cover-red",
      fileKey: demoFileKey("melbourne-creator-kit.txt"),
      fileName: "melbourne-creator-kit.txt",
      fileSize: 734,
      fileSha256: sha256("Melbourne Creator Kit"),
      status: "live",
      createdAt,
      updatedAt: createdAt
    },
    {
      id: "product-sydney-presets",
      creatorId: creator.id,
      title: "Sydney Product Presets",
      slug: "sydney-product-presets",
      description:
        "Ten punchy product-photo grading presets for launch pages, digital goods, and social storefronts.",
      priceAudCents: 1400,
      coverImageKey: "seed-cover-green",
      fileKey: demoFileKey("sydney-product-presets.txt"),
      fileName: "sydney-product-presets.txt",
      fileSize: 512,
      fileSha256: sha256("Sydney Product Presets"),
      status: "live",
      createdAt,
      updatedAt: createdAt
    },
    {
      id: "product-audd-playbook",
      creatorId: creator.id,
      title: "AUDD Checkout Playbook",
      slug: "audd-checkout-playbook",
      description:
        "A plain-English guide for explaining stablecoin checkout to creator audiences without losing non-crypto buyers.",
      priceAudCents: 1900,
      coverImageKey: "seed-cover-cyan",
      fileKey: demoFileKey("audd-checkout-playbook.txt"),
      fileName: "audd-checkout-playbook.txt",
      fileSize: 986,
      fileSha256: sha256("AUDD Checkout Playbook"),
      status: "live",
      createdAt,
      updatedAt: createdAt
    }
  ];

  return {
    users: [
      {
        id: "demo-user",
        email: "creator@nomadstore.local",
        createdAt
      }
    ],
    creators: [creator],
    products,
    orders: [],
    downloads: [],
    adminEvents: []
  };
}

async function ensureStore() {
  await fs.mkdir(uploadsDir, { recursive: true });

  try {
    await fs.access(storePath);
  } catch {
    await fs.writeFile(storePath, JSON.stringify(seedData(), null, 2));
  }

  await Promise.all([
    fs.writeFile(
      path.join(uploadsDir, demoFileKey("melbourne-creator-kit.txt")),
      "Melbourne Creator Kit\n\nThanks for buying this demo product from NomadStore.\n"
    ).catch(async (error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") {
        await fs.mkdir(path.join(uploadsDir, "demo"), { recursive: true });
        await fs.writeFile(
          path.join(uploadsDir, demoFileKey("melbourne-creator-kit.txt")),
          "Melbourne Creator Kit\n\nThanks for buying this demo product from NomadStore.\n"
        );
      }
    }),
    fs.writeFile(
      path.join(uploadsDir, demoFileKey("sydney-product-presets.txt")),
      "Sydney Product Presets\n\nDemo preset package contents.\n"
    ).catch(async (error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") {
        await fs.mkdir(path.join(uploadsDir, "demo"), { recursive: true });
        await fs.writeFile(
          path.join(uploadsDir, demoFileKey("sydney-product-presets.txt")),
          "Sydney Product Presets\n\nDemo preset package contents.\n"
        );
      }
    }),
    fs.writeFile(
      path.join(uploadsDir, demoFileKey("audd-checkout-playbook.txt")),
      "AUDD Checkout Playbook\n\nDemo stablecoin checkout guide.\n"
    ).catch(async (error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") {
        await fs.mkdir(path.join(uploadsDir, "demo"), { recursive: true });
        await fs.writeFile(
          path.join(uploadsDir, demoFileKey("audd-checkout-playbook.txt")),
          "AUDD Checkout Playbook\n\nDemo stablecoin checkout guide.\n"
        );
      }
    })
  ]);
}

export async function readStore(): Promise<StoreData> {
  await ensureStore();
  return JSON.parse(await fs.readFile(storePath, "utf8")) as StoreData;
}

export async function writeStore(data: StoreData) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(storePath, JSON.stringify(data, null, 2));
}

export async function mutateStore<T>(mutator: (data: StoreData) => T | Promise<T>) {
  const run = async () => {
    const data = await readStore();
    const result = await mutator(data);
    await writeStore(data);
    return result;
  };

  const result = storeLock.then(run, run);
  storeLock = result.then(
    () => undefined,
    () => undefined
  );
  return result;
}

export async function saveUpload(file: File) {
  await fs.mkdir(uploadsDir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 96);
  const key = `${nanoid(12)}-${safeName}`;
  await fs.writeFile(path.join(uploadsDir, key), buffer);

  return {
    key,
    fileName: file.name,
    fileSize: buffer.byteLength,
    fileSha256: sha256(buffer)
  };
}

export function resolveUploadPath(fileKey: string) {
  return path.join(uploadsDir, fileKey);
}
