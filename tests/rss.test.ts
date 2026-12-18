import { test } from "node:test";
import assert from "node:assert/strict";
import { parseFeed } from "../src/lib/rss.ts";

test("analyse un flux RSS", () => {
  const xml = `<rss><channel><item><title><![CDATA[Faille &amp; correctif]]></title><link>https://ex.fr/a</link><pubDate>Fri, 18 Dec 2026 10:00:00 GMT</pubDate></item></channel></rss>`;
  const items = parseFeed(xml, "Ex", "Tech");
  assert.equal(items.length, 1);
  assert.equal(items[0].title, "Faille & correctif");
  assert.equal(items[0].link, "https://ex.fr/a");
  assert.ok(items[0].date?.startsWith("2026-12-18"));
});

test("analyse un flux Atom et ignore les liens non http", () => {
  const xml = `<feed><entry><title>A</title><link href="https://ex.fr/b"/><updated>2026-12-01T00:00:00Z</updated></entry><entry><title>B</title><link href="javascript:alert(1)"/></entry></feed>`;
  const items = parseFeed(xml, "Ex", "Tech");
  assert.equal(items.length, 1);
  assert.equal(items[0].link, "https://ex.fr/b");
});
