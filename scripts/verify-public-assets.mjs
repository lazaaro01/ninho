import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const publicDirectory = fileURLToPath(new URL("../public/", import.meta.url));

async function verify(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await verify(filename);
    } else if (entry.isFile()) {
      const data = await readFile(filename);
      if (
        data
          .subarray(0, 128)
          .toString("utf8")
          .startsWith("version https://git-lfs.github.com/spec/v1")
      ) {
        throw new Error(
          `O arquivo public/${path.relative(publicDirectory, filename)} é um ponteiro Git LFS, não o recurso original. Recupere o arquivo original antes de publicar.`,
        );
      }
    }
  }
}

await verify(publicDirectory);
console.log("Recursos públicos verificados: nenhum ponteiro Git LFS encontrado.");
