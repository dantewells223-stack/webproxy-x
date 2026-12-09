const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/search", async (req, res) => {
  const q = String(req.query.q || "").trim().slice(0, 200);
  if (!q) return res.status(400).json({ error: "Enter a search query." });

  try {
    const endpoint = "https://html.duckduckgo.com/html/?q=" + encodeURIComponent(q);
    const response = await fetch(endpoint, {
      headers: { "User-Agent": "WebProxyX/1.0 (search request)" },
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) throw new Error("Search provider returned an error.");

    const html = await response.text();
    const results = [];
    const pattern = /<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    let match;
    while ((match = pattern.exec(html)) && results.length < 10) {
      const clean = (value) => value
        .replace(/<[^>]*>/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#x27;|&#39;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .trim();
      let url = clean(match[1]);
      const title = clean(match[2]);
      if (url.startsWith("//")) url = "https:" + url;
      try {
        const parsed = new URL(url);
        if (parsed.protocol === "https:" || parsed.protocol === "http:") {
          results.push({ title, url: parsed.href });
        }
      } catch {}
    }
    res.json({ query: q, results });
  } catch (error) {
    res.status(502).json({
      error: "Search is temporarily unavailable. Try again in a moment."
    });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`WebProxy X listening on port ${PORT}`);
});
