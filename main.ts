const chatName = "Same Joke, Judged Twice";
const fs = await import("node:fs"); const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; fs.mkdirSync(folder, { recursive: true }); fs.writeFileSync(folder + "/entry.txt", chatName, "utf8");
