import { cp, mkdir, readFile, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const extensionDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const artifactsDir = resolve(extensionDir, "chrome-artifacts");
const stagingDir = resolve(artifactsDir, "overleaf-comment-exporter-chrome");
const zipPath = resolve(artifactsDir, "overleaf-comment-exporter-chrome-0.1.0.zip");

const manifest = JSON.parse(await readFile(resolve(extensionDir, "manifest.json"), "utf8"));
if (manifest.manifest_version !== 3) {
  throw new Error("Chrome package must use Manifest V3");
}
if (manifest.browser_specific_settings) {
  throw new Error("Chrome package contains Firefox-only browser_specific_settings");
}

await rm(stagingDir, { recursive: true, force: true });
await rm(zipPath, { force: true });
await mkdir(stagingDir, { recursive: true });

for (const relativePath of ["manifest.json", "popup.html", "icons", "dist"]) {
  await cp(resolve(extensionDir, relativePath), resolve(stagingDir, relativePath), {
    recursive: true,
  });
}

execFileSync("zip", ["-qr", zipPath, "."], {
  cwd: stagingDir,
  env: { ...process.env, COPYFILE_DISABLE: "1" },
  stdio: "inherit",
});

console.log(`Created ${zipPath}`);
