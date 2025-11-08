
import crypto from "crypto";

const ALGO = "aes-256-gcm";
const KEY = crypto.createHash("sha256").update(String(process.env['ENCRYPTION_KEY'] || "local_dev_key")).digest();

export const encryptJson = (obj: any) => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(ALGO, KEY, iv);
  const data = Buffer.concat([cipher.update(JSON.stringify(obj), "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, data]).toString("base64");
};

export const decryptJson = (encoded: string) => {
  const raw = Buffer.from(encoded, "base64");
  const iv = raw.slice(0, 12);
  const tag = raw.slice(12, 28);
  const data = raw.slice(28);
  const decipher = crypto.createDecipheriv(ALGO, KEY, iv);
  decipher.setAuthTag(tag);
  const decrypted = Buffer.concat([decipher.update(data), decipher.final()]);
  return JSON.parse(decrypted.toString("utf8"));
};
