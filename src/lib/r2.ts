import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const globalForR2 = globalThis as unknown as {
  __agatsR2Client?: S3Client;
};

export interface R2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
  publicUrl: string;
}

export function getR2Config(): R2Config | null {
  const accountId = process.env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const bucketName = process.env.R2_BUCKET_NAME?.trim();
  const publicUrl = process.env.R2_PUBLIC_URL?.trim().replace(/\/+$/, "");

  if (!accountId || !accessKeyId || !secretAccessKey || !bucketName || !publicUrl) {
    return null;
  }

  return {
    accountId,
    accessKeyId,
    secretAccessKey,
    bucketName,
    publicUrl,
  };
}

export function hasR2Config(): boolean {
  return getR2Config() !== null;
}

function getR2Client(cfg: R2Config): S3Client {
  if (!globalForR2.__agatsR2Client) {
    globalForR2.__agatsR2Client = new S3Client({
      region: "auto",
      endpoint: `https://${cfg.accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: cfg.accessKeyId,
        secretAccessKey: cfg.secretAccessKey,
      },
    });
  }
  return globalForR2.__agatsR2Client;
}

export function getR2PublicUrl(key: string): string {
  const cfg = getR2Config();
  if (!cfg) {
    throw new Error("Cloudflare R2 is not configured.");
  }
  const cleanKey = key.replace(/^\/+/, "");
  return `${cfg.publicUrl}/${cleanKey}`;
}

export async function uploadToR2(params: {
  key: string;
  body: Buffer | Uint8Array;
  contentType: string;
  cacheControl?: string;
}): Promise<string> {
  const cfg = getR2Config();
  if (!cfg) {
    throw new Error("Cloudflare R2 is not configured.");
  }

  const cleanKey = params.key.replace(/^\/+/, "");
  const client = getR2Client(cfg);

  await client.send(
    new PutObjectCommand({
      Bucket: cfg.bucketName,
      Key: cleanKey,
      Body: params.body,
      ContentType: params.contentType,
      CacheControl: params.cacheControl ?? "public, max-age=31536000, immutable",
    })
  );

  return `${cfg.publicUrl}/${cleanKey}`;
}
