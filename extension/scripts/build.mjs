// Genera el paquete para la Chrome Web Store: dist/jellylang-importer-<versión>.zip
//
//   node extension/scripts/build.mjs                       # servidor https://jellylang.com
//   JELLYLANG_URL=https://otro.dominio node extension/scripts/build.mjs
//
// La carpeta extension/ sigue siendo la versión de desarrollo (localhost y ajustes de servidor). El paquete:
//   - apunta solo al servidor de producción (la API va en el mismo dominio, bajo /api),
//   - no pide permisos sobre localhost ni permisos opcionales sobre cualquier web,
//   - oculta los ajustes de servidor,
//   - lleva solo los archivos que usa la extensión (sin README, scripts ni material de la tienda).
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const server = new URL(process.env.JELLYLANG_URL ?? "https://jellylang.com");
if (server.protocol !== "https:") throw new Error(`El servidor de producción debe ser https: ${server.href}`);
const origin = server.origin;

const FILES = ["_locales", "icons", "lib", "youtube", "popup.html", "popup.css", "popup.js"];

const manifest = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));
const out = join(root, "dist", "package");
const zipPath = join(root, "dist", `jellylang-importer-${manifest.version}.zip`);

rmSync(out, { recursive: true, force: true });
rmSync(zipPath, { force: true });
mkdirSync(out, { recursive: true });
for (const file of FILES) cpSync(join(root, file), join(out, file), { recursive: true });

// Manifest de producción
manifest.host_permissions = [`${origin}/*`];
delete manifest.optional_host_permissions;
writeFileSync(join(out, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

// Configuración de producción
writeFileSync(
    join(out, "lib", "config.js"),
    `// Generado por scripts/build.mjs para la Chrome Web Store.
export const DEFAULTS = { apiUrl: ${JSON.stringify(origin)}, appUrl: ${JSON.stringify(origin)} };

export const CUSTOM_SERVER = false;
`,
);

// Comprobaciones: nada de localhost, sin archivos ocultos y todo lo que cita el manifest existe
const files = [];
const walk = (dir) =>
    readdirSync(dir).forEach((name) => {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path);
        else files.push(relative(out, path));
    });
walk(out);

const problems = [];
for (const file of files) {
    if (file.split("/").some((part) => part.startsWith("."))) problems.push(`archivo oculto: ${file}`);
    if (/\.(js|json|html|css)$/.test(file) && /localhost|127\.0\.0\.1/.test(readFileSync(join(out, file), "utf8"))) problems.push(`menciona localhost: ${file}`);
}
const referenced = [
    ...Object.values(manifest.icons),
    ...Object.values(manifest.action.default_icon),
    manifest.action.default_popup,
    ...manifest.content_scripts.flatMap((script) => script.js),
    ...manifest.web_accessible_resources.flatMap((entry) => entry.resources),
];
for (const file of referenced) if (!existsSync(join(out, file))) problems.push(`falta: ${file}`);
if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
}

execFileSync("zip", ["-q", "-r", "-X", zipPath, "."], { cwd: out });
console.log(`Servidor: ${origin}`);
console.log(`Versión:  ${manifest.version}`);
console.log(`Paquete:  ${relative(process.cwd(), zipPath)} (${files.length} archivos)`);
