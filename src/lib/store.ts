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

const demoShowcase = [
  {
    title: "Finance PDF Pack",
    description:
      "A client-ready finance PDF for monthly reporting, lender updates, and clean operator summaries.",
    priceAudCents: 3900,
    coverImageKey: "seed-cover-green"
  },
  {
    title: "Cashflow Forecast Sheet",
    description:
      "A 12-month cashflow model with runway, scenario planning, GST assumptions, and margin tracking.",
    priceAudCents: 4900,
    coverImageKey: "seed-cover-cyan"
  },
  {
    title: "Pricing Calculator Kit",
    description:
      "Freelancer-friendly pricing sheets for retainers, project scopes, hourly work, and margin protection.",
    priceAudCents: 2900,
    coverImageKey: "seed-cover-red"
  },
  {
    title: "Quarterly Budget Workbook",
    description:
      "A board-ready budget pack with reforecast tabs, variance notes, and operating spend controls.",
    priceAudCents: 4400,
    coverImageKey: "seed-cover-cyan"
  },
  {
    title: "Invoice Follow-up Templates",
    description:
      "Polished reminder emails and payment follow-up scripts for overdue invoices, renewals, and collections.",
    priceAudCents: 1900,
    coverImageKey: "seed-cover-green"
  },
  {
    title: "Founder Metrics Snapshot",
    description:
      "A concise KPI download for revenue, burn, CAC, pipeline health, and weekly operating cadence.",
    priceAudCents: 3200,
    coverImageKey: "seed-cover-red"
  }
] as const;

function normalizeDemoData(data: StoreData) {
  const demoCreator = data.creators.find((creator) => creator.id === "creator-demo");

  if (demoCreator) {
    demoCreator.bio =
      "Minimal finance templates, PDFs, calculators, and operator docs for Australian independents and small teams.";
  }

  const demoProducts = data.products
    .filter((product) => product.creatorId === "creator-demo" && product.status === "live")
    .sort((left, right) => left.createdAt.localeCompare(right.createdAt));

  demoProducts.forEach((product, index) => {
    const preset = demoShowcase[index % demoShowcase.length];
    const edition = Math.floor(index / demoShowcase.length) + 1;

    product.title = edition === 1 ? preset.title : `${preset.title} Vol. ${edition}`;
    product.description = preset.description;
    product.priceAudCents = preset.priceAudCents;
    product.coverImageKey = preset.coverImageKey;
  });

  return data;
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
      title: "Finance PDF Pack",
      slug: "melbourne-creator-kit",
      description:
        "A client-ready finance PDF for monthly reporting, lender updates, and clean operator summaries.",
      priceAudCents: 3900,
      coverImageKey: "seed-cover-green",
      fileKey: demoFileKey("melbourne-creator-kit.txt"),
      fileName: "melbourne-creator-kit.txt",
      fileSize: 734,
      fileSha256: sha256("Finance PDF Pack"),
      status: "live",
      createdAt,
      updatedAt: createdAt
    },
    {
      id: "product-sydney-presets",
      creatorId: creator.id,
      title: "Cashflow Forecast Sheet",
      slug: "sydney-product-presets",
      description:
        "A 12-month cashflow model with runway, scenario planning, GST assumptions, and margin tracking.",
      priceAudCents: 4900,
      coverImageKey: "seed-cover-cyan",
      fileKey: demoFileKey("sydney-product-presets.txt"),
      fileName: "sydney-product-presets.txt",
      fileSize: 512,
      fileSha256: sha256("Cashflow Forecast Sheet"),
      status: "live",
      createdAt,
      updatedAt: createdAt
    },
    {
      id: "product-audd-playbook",
      creatorId: creator.id,
      title: "Pricing Calculator Kit",
      slug: "audd-checkout-playbook",
      description:
        "Freelancer-friendly pricing sheets for retainers, project scopes, hourly work, and margin protection.",
      priceAudCents: 2900,
      coverImageKey: "seed-cover-red",
      fileKey: demoFileKey("audd-checkout-playbook.txt"),
      fileName: "audd-checkout-playbook.txt",
      fileSize: 986,
      fileSha256: sha256("Pricing Calculator Kit"),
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
  return normalizeDemoData(JSON.parse(await fs.readFile(storePath, "utf8")) as StoreData);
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
