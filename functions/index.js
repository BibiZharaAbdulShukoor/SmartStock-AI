const { onRequest } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore } = require("firebase-admin/firestore");

initializeApp();

const OPENROUTER_API_KEY = defineSecret("OPENROUTER_API_KEY");
const MODEL = process.env.OPENROUTER_MODEL || "openai/gpt-4.1-mini";
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

function applyCors(req, res) {
  const origin = req.headers.origin;
  if (!ALLOWED_ORIGINS.length || (origin && ALLOWED_ORIGINS.includes(origin))) {
    res.set("Access-Control-Allow-Origin", origin || "*");
  }
  res.set("Vary", "Origin");
  res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.set("Access-Control-Max-Age", "3600");
}

function sendError(res, status, message) {
  return res.status(status).json({ error: message });
}

function extractText(data) {
  const message = data?.choices?.[0]?.message;
  const content = message?.content;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => part.text || "")
      .join("\n")
      .trim();
  }
  return "";
}

function extractSources(data) {
  const message = data?.choices?.[0]?.message;
  const annotations = message?.annotations || [];
  return annotations
    .filter((item) => item.type === "url_citation" && item.url_citation?.url)
    .map((item) => ({
      title: item.url_citation.title || item.url_citation.url,
      url: item.url_citation.url,
    }));
}

async function callOpenRouter({ system, question, tools = [] }) {
  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY.value()}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://smartstock-ai.web.app",
        "X-Title": "SmartStock AI",
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.2,
        max_tokens: 1400,
        messages: [
          { role: "system", content: system },
          { role: "user", content: question },
        ],
        ...(tools.length ? { tools } : {}),
      }),
    },
  );

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error("OpenRouter error:", data);
    throw new Error(data?.error?.message || "The AI provider request failed.");
  }
  return data;
}

exports.customerChat = onRequest(
  {
    region: "us-central1",
    secrets: [OPENROUTER_API_KEY],
    timeoutSeconds: 60,
    memory: "256MiB",
  },
  async (req, res) => {
    applyCors(req, res);
    if (req.method === "OPTIONS") return res.status(204).send("");
    if (req.method !== "POST")
      return sendError(res, 405, "Method not allowed.");

    try {
      const question = String(req.body?.question || "")
        .trim()
        .slice(0, 500);
      const products = Array.isArray(req.body?.products)
        ? req.body.products.slice(0, 6)
        : [];
      if (!question) return sendError(res, 400, "Please enter a question.");

      const safeProducts = products.map((item) => ({
        id: String(item.id ?? ""),
        name: String(item.name ?? ""),
        category: String(item.category ?? ""),
        size: String(item.size ?? ""),
        color: String(item.color ?? ""),
        price: item.price,
        quantity: Number(item.quantity) || 0,
        availability: String(item.availability ?? ""),
        description: String(item.description ?? ""),
      }));

      const system = [
        "You are the customer-facing SmartStock boutique dress assistant.",
        "Answer warmly and concisely in the same language as the customer.",
        "Use ONLY the supplied product records for product facts.",
        "Never invent a product, price, image, colour, size, SKU, or stock amount.",
        "If the supplied records do not contain a suitable match, say so and ask what else they prefer.",
        "Do not claim to place orders, reserve items, or contact staff.",
        "Price values are raw store values; do not assume a currency symbol.",
        "The matching products are supplied as JSON in the user message.",
      ].join(" ");

      const result = await callOpenRouter({
        system,
        question: `Customer question: ${question}\n\nMatching SmartStock products (JSON):\n${JSON.stringify(safeProducts)}`,
      });

      return res.json({
        answer:
          extractText(result) ||
          "I could not prepare an answer. Please try again.",
        sources: [],
      });
    } catch (error) {
      console.error("Customer AI error:", error);
      return sendError(
        res,
        500,
        "Customer assistant is temporarily unavailable.",
      );
    }
  },
);

exports.adminAssistant = onRequest(
  {
    region: "us-central1",
    secrets: [OPENROUTER_API_KEY],
    timeoutSeconds: 120,
    memory: "512MiB",
  },
  async (req, res) => {
    applyCors(req, res);
    if (req.method === "OPTIONS") return res.status(204).send("");
    if (req.method !== "POST")
      return sendError(res, 405, "Method not allowed.");

    try {
      const authHeader = req.headers.authorization || "";
      const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
      if (!token) return sendError(res, 401, "Authentication is required.");

      const decoded = await getAuth().verifyIdToken(token);
      const userSnap = await getFirestore()
        .collection("users")
        .doc(decoded.uid)
        .get();
      if (!userSnap.exists)
        return sendError(res, 403, "Admin profile was not found.");

      const userData = userSnap.data() || {};
      if (
        !["admin", "manager"].includes(userData.role) ||
        userData.status !== "active"
      ) {
        return sendError(
          res,
          403,
          "You do not have permission to use the Admin AI Assistant.",
        );
      }

      const question = String(req.body?.question || "")
        .trim()
        .slice(0, 1200);
      const dresses = Array.isArray(req.body?.dresses)
        ? req.body.dresses.slice(0, 150)
        : [];
      if (!question) return sendError(res, 400, "Please enter a question.");

      const inventory = dresses.map((dress) => ({
        name: String(dress.name || ""),
        category: String(dress.category || ""),
        size: String(dress.size || ""),
        color: String(dress.color || ""),
        price: dress.price,
        quantity: Number(dress.quantity) || 0,
        sku: String(dress.sku || ""),
      }));

      const system = [
        "You are SmartStock AI, a fashion boutique market research analyst for an authenticated administrator.",
        "Answer in the same language as the user. Be structured, practical, and transparent.",
        "Use the supplied SmartStock inventory for the boutique's current prices and quantities.",
        "For current competitor or market prices, use the web search tool. Do not invent competitor prices or claim a search occurred if no web results were returned.",
        "Compare only reasonably similar products; explain that designer, fabric, workmanship, country, rental vs retail, and season affect prices.",
        "Clearly distinguish SmartStock store data from external market findings.",
        "Include source URLs in citations when web search results provide them.",
        "Give pricing recommendations as estimates, not guarantees. Do not alter inventory or prices.",
        "If the currency or market location is unknown, ask for it or state the limitation instead of assuming.",
      ].join(" ");

      const result = await callOpenRouter({
        system,
        question: `Admin request: ${question}\n\nCurrent SmartStock inventory (prices are raw store values; currency not specified):\n${JSON.stringify(inventory)}`,
        tools: [{ type: "openrouter:web_search" }],
      });

      return res.json({
        answer: extractText(result) || "No analysis was returned.",
        sources: extractSources(result),
      });
    } catch (error) {
      console.error("Admin AI error:", error);
      if (
        error.code === "auth/id-token-expired" ||
        error.code === "auth/argument-error"
      ) {
        return sendError(
          res,
          401,
          "Your session expired. Please sign in again.",
        );
      }
      return sendError(
        res,
        500,
        "Admin AI Assistant is temporarily unavailable.",
      );
    }
  },
);
