import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

export async function renderCards(items, output, root) {
  const { capsules } = JSON.parse(readFileSync(join(root, "src/play/art/manifest.json"), "utf8"));
  mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    // Resolve art and fonts on disk. Never depend on a running server or third-party image host.
    await page.goto(pathToFileURL(join(root, "public") + "/").href);
    await page.setContent(`<!doctype html><html><head><base href="${pathToFileURL(join(root, "public") + "/")}">
      <meta charset="utf-8"><style>
      @font-face{font-family:Display;src:url(fonts/goozz-sans/GoozzSansDisplay-ExtraBold.woff2)}
      @font-face{font-family:Text;src:url(fonts/goozz-sans/GoozzSansText-SemiBold.woff2)}
      body{margin:0;background:#211a15;color:#fff6df;font:30px Text;overflow:hidden}
      #wash{position:absolute;inset:-90px;background:center/cover;filter:blur(68px);opacity:.32}
      #art{position:absolute;right:0;width:61%;height:auto;top:50%;transform:translateY(-50%);mask-image:linear-gradient(to right,transparent,black 18%,black 96%,transparent),linear-gradient(to bottom,transparent,black 13%,black 88%,transparent);mask-composite:intersect}
      #art.framed{width:510px;height:510px;right:65px;object-fit:cover;border-radius:44px;mask-image:none;box-shadow:0 24px 48px #130e0b50;outline:2px solid #fff5}
      main{position:relative;padding:58px 65px;display:flex;flex-direction:column;align-items:start;justify-content:space-between;height:514px;width:495px;text-shadow:0 2px 14px #140e082f}
      header{font:42px Display;letter-spacing:-1.5px;display:flex;gap:14px;align-items:center}
      header img{width:51px;height:51px}
      h1{font:94px/.98 Display;margin:0 0 22px;letter-spacing:-.052em;text-wrap:balance}
      p{margin:0;color:#f6e5c6;text-wrap:balance}
      footer{font-size:23px;letter-spacing:2px;color:#ffdb96}
      </style></head><body><div id="wash"></div><img id="art">
      <main><header><img src="logo.svg">Goozz Play</header><section><h1></h1><p></p></section><footer></footer></main></body></html>`);
    for (const item of items) {
      if (!/^[a-z0-9-]+$/.test(item.id)) throw Error("Invalid Play id: " + item.id);
      const gallery = "play/art/gallery/" + item.id + ".webp";
      const hasGallery = existsSync(join(root, "public", gallery));
      const framed = hasGallery || item.id === "mochi-moon";
      const file = hasGallery ? gallery : "play/art/" + capsules[item.id].file2x;
      await page.evaluate(async ({ item, file, framed }) => {
        const art = document.querySelector("#art");
        art.src = file;
        art.classList.toggle("framed", framed);
        art.style.height = item.id === "launch-film" ? "350px" : "";
        document.querySelector("#wash").style.backgroundImage = 'url("' + file + '")';
        const title = document.querySelector("h1");
        const [name, sub] = item.title.split(" · ");
        title.textContent = name;
        document.querySelector("p").textContent = sub || item.tagline;
        document.querySelector("footer").textContent = item.shelf.toUpperCase() + "   ·   GOOZZ.IO";
        await Promise.all([...document.images].map(i => i.decode()));
        await document.fonts.ready;
        if ([...document.fonts].some(f => f.status !== "loaded")) throw Error("Missing Goozz fonts");
        title.style.fontSize = "";
        for (let px = 94; title.scrollWidth > 495 || title.offsetHeight > 217; px -= 2) {
          if (px < 40) throw Error("Card title overflow: " + name);
          title.style.fontSize = px + "px";
        }
      }, { item: { id: item.id, title: item.title, tagline: item.tagline, shelf: item.shelf }, file, framed });
      const fileName = item.id + ".jpg";
      await page.screenshot({ type: "jpeg", quality: 94, path: join(output, fileName) });
    }
  } finally { await browser.close(); }
}
