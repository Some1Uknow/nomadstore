export type CreatorStatus = "active" | "review" | "disabled";
export type ProductStatus = "draft" | "review" | "live" | "paused" | "disabled";
export type OrderStatus = "pending" | "paid" | "expired" | "failed";

export type User = {
  id: string;
  privyUserId?: string;
  email: string;
  createdAt: string;
};

export type Creator = {
  id: string;
  userId: string;
  displayName: string;
  slug: string;
  bio: string;
  walletAddress: string;
  avatarUrl?: string;
  verificationStatus: "unverified" | "email" | "wallet";
  status: CreatorStatus;
  createdAt: string;
};

export type Product = {
  id: string;
  creatorId: string;
  title: string;
  slug: string;
  description: string;
  priceAudCents: number;
  coverImageKey?: string;
  fileKey?: string;
  fileName?: string;
  fileSize?: number;
  fileSha256?: string;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
};

export type Order = {
  id: string;
  productId: string;
  creatorId: string;
  buyerEmail: string;
  buyerWallet?: string;
  amountAudCents: number;
  amountAuddBaseUnits: string;
  referencePubkey: string;
  recipientWallet: string;
  txSignature?: string;
  checkoutUrl: string;
  qrDataUrl?: string;
  status: OrderStatus;
  paidAt?: string;
  expiresAt: string;
  createdAt: string;
};

export type Download = {
  id: string;
  orderId: string;
  tokenHash: string;
  downloadCount: number;
  maxDownloads: number;
  expiresAt: string;
  createdAt: string;
};

export type AdminEvent = {
  id: string;
  actorUserId: string;
  entityType: "creator" | "product" | "order";
  entityId: string;
  action: string;
  metadata: Record<string, unknown>;
  createdAt: string;
};

export type StoreData = {
  users: User[];
  creators: Creator[];
  products: Product[];
  orders: Order[];
  downloads: Download[];
  adminEvents: AdminEvent[];
};

export type PublicProduct = Product & {
  creator: Creator;
};
