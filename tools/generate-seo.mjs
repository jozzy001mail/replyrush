// Generates the ReplyRush SEO pages under replies/<slug>/index.html,
// plus sitemap.xml and robots.txt. Run: node tools/generate-seo.mjs
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const require = createRequire(import.meta.url);
const { SITUATIONS } = require("../data.js");
const ROOT = path.dirname(fileURLToPath(import.meta.url)) + "/..";
const BASE = "https://replyrush-seven.vercel.app";
const TODAY = "2026-11-29";

const PAGES = [
  { id: "miss-you", slug: "what-to-reply-when-someone-says-i-miss-you",
    title: "What to Reply When Someone Says \u201cI Miss You\u201d",
    desc: "Stuck on what to say back when someone says \u201cI miss you\u201d? Here are 18 natural, funny, confident and sweet replies \u2014 copy any of them in one tap.",
    intro: "Someone just told you they miss you \u2014 and now the pressure is on to say the right thing back. Whether you miss them too, want to keep it light, or want to be a little flirty, the replies below have you covered. Tap any reply to copy it." },
  { id: "how-are-you", slug: "funny-replies-to-how-are-you",
    title: "Funny Replies to \u201cHow Are You?\u201d",
    desc: "Tired of replying \u201cI'm fine\u201d? Here are funny, confident and natural replies to \u201cHow are you?\u201d that actually keep the conversation going.",
    intro: "\u201cHow are you?\u201d is the most common question in texting \u2014 and \u201cI'm fine\u201d is the most boring answer. These replies are funnier, warmer, and way more likely to get a real conversation going. Tap any reply to copy it." },
  { id: "left-on-read", slug: "best-replies-to-why-did-you-leave-me-on-read",
    title: "Best Replies to \u201cWhy Did You Leave Me on Read?\u201d",
    desc: "Someone called you out for leaving them on read? Here are the best replies \u2014 funny, honest and smooth \u2014 to get the chat back on track.",
    intro: "Being caught on read is awkward \u2014 but your reply doesn't have to be. Whether you want to apologise, joke your way out of it, or be smooth about it, these replies will get the conversation moving again. Tap any reply to copy it." },
  { id: "night", slug: "how-to-reply-to-how-was-your-night",
    title: "How to Reply to \u201cHow Was Your Night?\u201d",
    desc: "\u201cHow was your night?\u201d doesn't have to get a boring answer. Here are 18 replies \u2014 natural, funny, confident, mature, savage and friendly.",
    intro: "It's a simple question, but a good answer can turn a morning text into a real conversation. Pick the tone that fits you \u2014 natural, funny, confident, mature, savage or friendly \u2014 and tap any reply to copy it." },
  { id: "ignored", slug: "funny-replies-to-why-did-you-ignore-me",
    title: "Funny Replies to \u201cWhy Did You Ignore Me?\u201d",
    desc: "Accused of ignoring someone? These funny and smooth replies to \u201cWhy did you ignore me?\u201d turn an awkward moment into a laugh.",
    intro: "Nobody likes being accused of ignoring someone \u2014 but a funny reply can defuse the whole thing in seconds. These replies are light, charming, and honest enough to work. Tap any reply to copy it." },
  { id: "first-date-followup", slug: "what-to-reply-after-a-first-date",
    title: "What to Reply After a First Date",
    desc: "Had a great first date and don't know what to text next? Here are the best follow-up replies \u2014 sweet, confident and natural.",
    intro: "The date went well \u2014 now the follow-up text matters. These replies say you had a great time without sounding desperate, and they make a second date easy to say yes to. Tap any reply to copy it." },
  { id: "comeback", slug: "funny-comebacks-for-any-situation",
    title: "Funny Comebacks for Any Situation",
    desc: "Need a quick comeback? These funny comebacks work on almost anything \u2014 copy one in a tap and win the exchange.",
    intro: "A good comeback is fast, funny, and just sharp enough. These work on almost anything someone throws at you \u2014 teasing, roasts, or a plain \u201cwhatever\u201d. Tap any reply to copy it." },
  { id: "apology", slug: "best-apology-replies",
    title: "Best Apology Replies That Actually Work",
    desc: "\u201cI'm sorry\u201d is a start, not a finish. Here are sincere, funny and mature apology replies that actually help make things right.",
    intro: "A good apology is honest, takes responsibility, and doesn't make excuses. These replies cover sincere apologies, light ones, and the ones that help you make up properly. Tap any reply to copy it." },
  { id: "birthday", slug: "best-birthday-reply-messages",
    title: "Best Birthday Reply Messages",
    desc: "Birthday replies for friends, crushes and everyone in between \u2014 funny, sweet and classy wishes you can copy in one tap.",
    intro: "Whether it's a best friend, a crush, or someone you barely know, a good birthday message is short, warm, and memorable. Pick a tone and tap any reply to copy it." },
  { id: "flirty", slug: "flirty-replies-to-send-your-crush",
    title: "Flirty Replies to Send Your Crush",
    desc: "Flirty replies that are smooth without being cringe \u2014 cute, confident and playful lines to send your crush.",
    intro: "Flirting over text is a skill \u2014 and the best lines feel effortless. These replies are cute, confident and playful without trying too hard. Tap any reply to copy it." },
  { id: "wyd", slug: "best-replies-to-what-are-you-doing",
    title: "Best Replies to \u201cWhat Are You Doing?\u201d",
    desc: "\u201cWhat are you doing?\u201d deserves better than \u201cnothing much\u201d. Here are 18 fun replies in every tone.",
    intro: "\u201cNothing much\u201d kills a conversation. These replies are funnier, flirtier, and far more likely to keep someone talking. Tap any reply to copy it." },
  { id: "good-morning", slug: "good-morning-reply-ideas",
    title: "Good Morning Reply Ideas",
    desc: "Good morning texts that actually sound good \u2014 sweet, funny and confident replies to start the day right.",
    intro: "A good morning reply sets the tone for the whole day. Whether you want to be sweet, funny, or confident, these replies beat a plain \u201cmorning\u201d every time. Tap any reply to copy it." },
];

const TONE_ORDER = ["Natural", "Funny", "Confident", "Mature", "Savage", "Friendly"];
const TONE_KEY = { Natural: "N", Funny: "F", Confident: "C", Mature: "M", Savage: "S", Friendly: "Fr" };

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function pageHtml(p, sit, related) {
  const url = BASE + "/replies/" + p.slug + "/";
  const toneSections = TONE_ORDER.map((tone) => {
    const list = sit.r[TONE_KEY[tone]] || [];
    const cards = list.map((x) =>
      '      <div class="reply" onclick="copyReply(this)"><span class="rtext">' + esc(x) + '</span><small>Tap to copy</small></div>'
    ).join("\n");
    return '    <h2>' + tone + ' replies</h2>\n    <div class="results">\n' + cards + '\n    </div>';
  }).join("\n");
  const relatedLinks = related.map((r) =>
    '      <div class="category"><a href="/replies/' + r.slug + '/">' + esc(r.title) + '</a></div>'
  ).join("\n");
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "Is ReplyRush free?", acceptedAnswer: { "@type": "Answer", text: "Yes. ReplyRush is free and needs no sign-up. You can copy any reply in one tap." } },
      { "@type": "Question", name: "Can I copy these replies?", acceptedAnswer: { "@type": "Answer", text: "Yes. Tap any reply on this page to copy it, then paste it into your chat." } },
      { "@type": "Question", name: "How do I get more reply ideas?", acceptedAnswer: { "@type": "Answer", text: "Use the free ReplyRush generator — paste any message, pick a tone, and get replies for 100+ situations." } },
    ],
  };
  return '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>' + esc(p.title) + ' — ReplyRush</title>\n<meta name="description" content="' + esc(p.desc) + '">\n<link rel="canonical" href="' + url + '">\n<meta property="og:title" content="' + esc(p.title) + ' — ReplyRush">\n<meta property="og:description" content="' + esc(p.desc) + '">\n<meta property="og:type" content="website">\n<meta property="og:url" content="' + url + '">\n<script type="application/ld+json">' + JSON.stringify(faq) + '</script>\n<style>\n:root{--bg:#070b16;--card:#10182b;--line:#273554;--muted:#9aa8c8;--text:#f8faff}\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,sans-serif;background:radial-gradient(circle at 50% -10%,#1b2450 0,#070b16 40%);color:var(--text)}\n.wrap{max-width:860px;margin:auto;padding:20px}\nnav{display:flex;align-items:center;justify-content:space-between;padding:8px 0 40px}.logo{font-size:24px;font-weight:950;letter-spacing:-1px;color:#f8faff;text-decoration:none}.logo span{color:#8e79ff}.navbtn{color:#dbe1f5;text-decoration:none;border:1px solid #273554;padding:9px 14px;border-radius:999px;font-size:13px}\nh1{font-size:clamp(32px,6vw,52px);line-height:1.05;letter-spacing:-2px;margin:0 0 16px}\n.lead{color:#9aa8c8;font-size:18px;line-height:1.6;margin:0 0 20px}\nh2{font-size:22px;margin:34px 0 12px}\n.results{display:grid;gap:12px}.reply{background:#0a1122;border:1px solid #2d3a5a;border-radius:16px;padding:16px;line-height:1.5;cursor:pointer}.reply:hover{border-color:#6f5cf1}.reply small{display:block;color:#7f8eaf;margin-top:8px}\n.cta{margin:34px 0;padding:22px;background:rgba(16,24,43,.94);border:1px solid #273554;border-radius:24px;text-align:center}\n.cta p{color:#9aa8c8;line-height:1.6}.main{display:inline-block;border:0;border-radius:15px;background:linear-gradient(135deg,#806aff,#5e47e8);color:#fff;font-size:17px;font-weight:850;padding:15px 26px;cursor:pointer;text-decoration:none}\n.sharebtn{background:#1a2440;border:1px solid #33415f;color:#dce4ff;border-radius:999px;padding:10px 18px;cursor:pointer;font-size:14px;margin-top:14px}.sharebtn:hover{border-color:#6f5cf1}\n.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}.category{background:#10182b;border:1px solid #273554;border-radius:18px;padding:18px}.category a{color:#f8faff;text-decoration:none;line-height:1.5}\nfooter{text-align:center;color:#667391;font-size:13px;padding:35px 0}\nfooter a{color:#9aa8c8}\n@media(max-width:700px){.grid{grid-template-columns:1fr}.wrap{padding:16px}}\n</style>\n<script type="module">\nimport { inject, track } from "/vendor/analytics/index.mjs";\ninject();\nwindow.__rrTrack = track;\n</script>\n</head>\n<body>\n<div class="wrap">\n<nav><a class="logo" href="/">Reply<span>Rush</span></a><a class="navbtn" href="/">Open the free generator →</a></nav>\n<h1>' + esc(p.title) + '</h1>\n<p class="lead">' + esc(p.intro) + '</p>\n<button class="sharebtn" onclick="sharePage()">↗ Share this page</button>\n' + toneSections + '\n<div class="cta">\n<p>Want replies for any message, not just this one? Paste it into the free generator and pick a tone — 100+ situations, no sign-up.</p>\n<a class="main" href="/">Try the free reply generator →</a><br>\n<button class="sharebtn" onclick="sharePage()">↗ Share this page</button>\n</div>\n<h2>More reply ideas</h2>\n<div class="grid">\n' + relatedLinks + '\n</div>\n<footer>ReplyRush © 2026 • Built by Jozzy • <a href="/">Free reply ideas for everyday conversations</a></footer>\n</div>\n<script>\nfunction esc(s){return s;}\nasync function copyReply(el){\n const t=el.querySelector(".rtext");\n const txt=t?t.textContent.trim():el.textContent.trim();\n const s=el.querySelector("small");\n try{ await navigator.clipboard.writeText(txt); if(s) s.textContent="Copied ✓"; }\n catch(e){ if(s) s.textContent="Select and copy"; }\n}\nasync function sharePage(){\n const title=document.title;\n const url=location.href;\n if(navigator.share){\n   try{ await navigator.share({title:title,text:title,url:url}); return; }\n   catch(e){ if(e&&e.name==="AbortError") return; }\n }\n try{ await navigator.clipboard.writeText(title+" — "+url); alert("Link copied!"); }\n catch(e){}\n}\n</script>\n</body>\n</html>\n';
}

const byId = Object.fromEntries(SITUATIONS.map((s) => [s.id, s]));
let written = [];
for (let i = 0; i < PAGES.length; i++) {
  const p = PAGES[i];
  const sit = byId[p.id];
  if (!sit) throw new Error("missing situation: " + p.id);
  const related = [PAGES[(i + 1) % PAGES.length], PAGES[(i + 4) % PAGES.length], PAGES[(i + 7) % PAGES.length]];
  const dir = path.join(ROOT, "replies", p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), pageHtml(p, sit, related));
  written.push("/replies/" + p.slug + "/");
}

const urls = ["", ...written];
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u, i) =>
    "  <url><loc>" + BASE + (u || "/") + "</loc><lastmod>" + TODAY + "</lastmod><changefreq>weekly</changefreq><priority>" + (i === 0 ? "1.0" : "0.8") + "</priority></url>"
  ).join("\n") + "\n</urlset>\n";
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(ROOT, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: " + BASE + "/sitemap.xml\n");
console.log("wrote " + written.length + " SEO pages + sitemap.xml + robots.txt");
written.forEach((u) => console.log("  " + BASE + u));
