import dotenv from "dotenv";

dotenv.config();

export const PORT: number = parseInt(process.env.PORT || "5000", 10);

export const SECRET_KEY: string = process.env.SECRET_KEY || "your_secret_key";

export const DATABASE_URL: string = process.env.DATABASE_URL || "";

export const DIRECT_URL: string = process.env.DIRECT_URL || "";

export const FE_URL: string = process.env.FE_URL || "http://localhost:3000";

export const CLOUDINARY = {
  name: process.env.CLOUDINARY_NAME || "",
  key: process.env.CLOUDINARY_KEY || "",
  secret: process.env.CLOUDINARY_SECRET || "",
};

export const NODEMAILER = {
  user: process.env.NODEMAILER_USER || "",
  pass: process.env.NODEMAILER_PASS || "",
};

export const GOOGLE = {
  clientId: process.env.GOOGLE_CLIENT_ID || "",
  clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
};

export const SUPABASE = {
  url: process.env.SUPABASE_URL || "",
  serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
};

export const MIDTRANS = {
  serverKey: process.env.MIDTRANS_SERVER_KEY || "",
  clientKey: process.env.MIDTRANS_CLIENT_KEY || "",
};
