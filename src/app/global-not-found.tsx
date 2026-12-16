import { connection } from "next/server";
import { MissingPage } from "@/components/layout/missing-page";
import "./globals.css";

export default async function GlobalNotFound() {
  // Use the requested path to render even the first 404 response in the right language.
  await connection();
  return <MissingPage />;
}
