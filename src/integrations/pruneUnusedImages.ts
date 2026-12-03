import type { AstroIntegration } from "astro";
import { readdir, readFile, unlink } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const SOURCE_IMAGE = /\.jpe?g$/i;
const TEXT_FILE = /\.(html|css|js|xml|json)$/i;

export const pruneUnusedImages = (): AstroIntegration => ({
  name: "prune-unused-images",
  hooks: {
    "astro:build:done": async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      const files = await readdir(root, { recursive: true });
      const contents = await Promise.all(
        files.filter((file) => TEXT_FILE.test(file)).map((file) => readFile(`${root}/${file}`, "utf-8")),
      );
      const references = contents.join("\n");
      const unused = files.filter(
        (file) =>
          file.startsWith("_astro") && SOURCE_IMAGE.test(file) && !references.includes(file.split(/[\\/]/).pop()!),
      );
      await Promise.all(unused.map((file) => unlink(`${root}/${file}`)));
      logger.info(`Usunięto z builda nieużywane obrazy: ${unused.length}`);
    },
  },
});
