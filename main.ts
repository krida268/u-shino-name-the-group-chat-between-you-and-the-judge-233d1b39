import { mkdirSync as mkGc, writeFileSync as wrGc } from "node:fs";
const outGc = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkGc(outGc, { recursive: true });
wrGc(`${outGc}/entry.txt`, "Me, You & Your 2,403 Other Chats");
