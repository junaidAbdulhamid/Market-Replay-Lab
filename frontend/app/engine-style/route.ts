import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
export async function GET() {
  const css = await readFile(join(process.cwd(), "public/workbench.css"), "utf8");
  return new Response("@scope (.engine-surface) {" + css.replaceAll(":root", ":scope") + "}", {
    headers: { "Content-Type": "text/css" },
  });
}
