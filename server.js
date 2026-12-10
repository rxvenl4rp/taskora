import http from "node:http";
import { randomUUID, timingSafeEqual } from "node:crypto";
import { chromium } from "playwright";

const PORT = Number(process.env.PORT || 10000);
const SERVICE_TOKEN = process.env.TASKORA_SERVICE_TOKEN;

function send(res, status, body) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  res.end(JSON.stringify(body));
}

function authorized(req) {
  if (!SERVICE_TOKEN) return false;
  const supplied = req.headers.authorization || "";
  const expected = `Bearer ${SERVICE_TOKEN}`;
  const a = Buffer.from(supplied);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function readJson(req) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 16_000) throw new Error("Request body too large");
  }
  return raw ? JSON.parse(raw) : {};
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  if (req.method === "GET" && url.pathname === "/health") {
    return send(res, 200, { ok: true, service: "taskora-automation", status: "ready" });
  }

  if (!authorized(req)) {
    return send(res, 401, { error: "Unauthorized" });
  }

  if (req.method === "POST" && url.pathname === "/api/browser/check") {
    let browser;
    try {
      // A safe infrastructure check only: launches a temporary browser and
      // verifies that Playwright works. It does not sign in to third-party sites.
      browser = await chromium.launch({ headless: true });
      const page = await browser.newPage();
      await page.goto("about:blank");
      const result = {
        ok: true,
        checkId: randomUUID(),
        browser: "chromium",
        pageReady: page.url() === "about:blank",
      };
      await browser.close();
      return send(res, 200, result);
    } catch (error) {
      if (browser) await browser.close().catch(() => {});
      return send(res, 500, {
        error: "Browser check failed",
        detail: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }

  if (req.method === "POST" && url.pathname === "/api/jobs") {
    try {
      const body = await readJson(req);
      if (typeof body.question !== "string" || !body.question.trim()) {
        return send(res, 400, { error: "question is required" });
      }
      // This first milestone accepts a question payload only. Durable job
      // storage and authorised user-session workflows are added in the next stage.
      return send(res, 202, {
        accepted: true,
        jobId: randomUUID(),
        status: "received",
        message: "Question received. Processing pipeline is not configured yet.",
      });
    } catch (error) {
      return send(res, 400, {
        error: error instanceof Error ? error.message : "Invalid request",
      });
    }
  }

  return send(res, 404, { error: "Not found" });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Taskora automation service listening on ${PORT}`);
});
