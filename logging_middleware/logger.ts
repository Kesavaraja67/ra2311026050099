import axios from "axios";
import dotenv from "dotenv";
import path from "path";
import { getToken } from "./auth";

dotenv.config({ path: path.resolve(__dirname, ".env") });

const STACKS = ["backend", "frontend"];
const LEVELS = ["debug", "info", "warn", "error", "fatal"];
const PKGS = [
  "cache", "controller", "cron_job", "db", "domain", "handler",
  "repository", "route", "service", "auth", "config", "middleware", "utils",
];

export async function Log(stack: string, level: string, pkg: string, message: string) {
  if (!STACKS.includes(stack)) { console.error("invalid stack:", stack); return; }
  if (!LEVELS.includes(level)) { console.error("invalid level:", level); return; }
  if (!PKGS.includes(pkg)) { console.error("invalid pkg:", pkg); return; }

  try {
    const token = await getToken();
    await axios.post(
      process.env.LOG_URL!,
      { stack, level, package: pkg, message },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log("✓ Log sent successfully");
  } catch (err: any) {
    console.error("log failed:", err?.message);
  }
}
