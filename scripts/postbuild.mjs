import { mkdir, readFile, writeFile } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const html = await readFile(new URL("index.html", dist), "utf8");

await writeFile(new URL("404.html", dist), html);

const title = "About Hercules Suite | Security Products and Expertise";
const description =
  "Learn about Hercules Suite Limited and meet founder Odunayo Alo, an offensive security practitioner building customer-deployed phishing simulation and security awareness capability.";
const canonical = "https://app.herculessuite.io/about";

const aboutHtml = html
  .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
  .replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
    `<meta\n      name="description"\n      content="${description}"\n    />`,
  )
  .replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${canonical}" />`,
  )
  .replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${title}" />`,
  )
  .replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/s,
    `<meta\n      property="og:description"\n      content="${description}"\n    />`,
  )
  .replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${canonical}" />`,
  )
  .replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${title}" />`,
  )
  .replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/s,
    `<meta\n      name="twitter:description"\n      content="${description}"\n    />`,
  );

await mkdir(new URL("about/", dist), { recursive: true });
await writeFile(new URL("about/index.html", dist), aboutHtml);
