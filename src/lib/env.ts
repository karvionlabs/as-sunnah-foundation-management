import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().default("postgresql://postgres:postgres@localhost:5432/as_sunnah_db"),
  DIRECT_URL: z.string().optional(),
  NEXT_PUBLIC_APP_URL: z.string().default("http://localhost:3000"),
  SSL_WIRELESS_API_KEY: z.string().default("mock_ssl_wireless_key"),
  SSL_WIRELESS_SID: z.string().default("ASSUNNAH"),
  RESEND_API_KEY: z.string().default("mock_resend_key"),
  CRON_SECRET: z.string().default("as_sunnah_cron_secret_2026"),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
});

export const env = envSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  DIRECT_URL: process.env.DIRECT_URL,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  SSL_WIRELESS_API_KEY: process.env.SSL_WIRELESS_API_KEY,
  SSL_WIRELESS_SID: process.env.SSL_WIRELESS_SID,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  CRON_SECRET: process.env.CRON_SECRET,
  NODE_ENV: process.env.NODE_ENV,
});
