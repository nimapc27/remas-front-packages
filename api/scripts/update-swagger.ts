import { writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import axios, { type AxiosError } from "axios";

const BASE_URL = "https://api.ws.dev.remasgallery.com/swagger";
const OPENAPI_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../openapi"
);

async function updateSwagger(v: string) {
  const url = `${BASE_URL.replace(/\/+$/, "")}/${v}/swagger.json`;
  console.log(`Fetching OpenAPI spec from ${url}...`);
  const targetFile = resolve(OPENAPI_DIR, `openapi-${v}.json`);

  const r = await axios.get(url, {
    auth: { username: "dotteam", password: "test" },
  });
  const content =
    typeof r.data === "string"
      ? r.data
      : `${JSON.stringify(r.data, null, 2)}\n`;
  await writeFile(targetFile, content, "utf-8");
  console.log(`Successfully saved OpenAPI spec to ${targetFile}`);
}

for (const v of ["v1", "v2", "v4"]) {
  await updateSwagger(v).catch((error) => {
    let msg = error;
    if ((error as AxiosError).isAxiosError) {
      msg = (error as AxiosError).message;
    }

    console.error(`Error updating ${v} swagger:`, msg);
    process.exit(1);
  });
}
