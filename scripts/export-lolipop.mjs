import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const sourceDir = path.join(projectRoot, "out");
const outputDir = path.join(projectRoot, "lolipop-public");
const templateDir = path.join(projectRoot, "scripts", "lolipop");

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp(sourceDir, outputDir, { recursive: true });
await rm(path.join(outputDir, "_headers"), { force: true });
await rm(path.join(outputDir, ".assetsignore"), { force: true });

const contactPath = path.join(outputDir, "contact", "index.html");
let contactHtml = await readFile(contactPath, "utf8");
contactHtml = contactHtml.replace(
  /<form class="contact-form"[^>]*>/,
  '<form class="contact-form" name="contact" method="POST" action="../send.php">',
);
await writeFile(contactPath, contactHtml, "utf8");

await cp(path.join(templateDir, "send.php"), path.join(outputDir, "send.php"));
await cp(path.join(templateDir, ".htaccess"), path.join(outputDir, ".htaccess"));

console.log(`Lolipop upload files created: ${outputDir}`);
