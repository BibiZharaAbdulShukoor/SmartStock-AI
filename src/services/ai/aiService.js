import { getDresses } from "../storage/dressStorage";

const API_URL = import.meta.env.VITE_AI_API_URL;

const normalize = (value) =>
  String(value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function getSearchableText(dress) {
  return normalize(
    [
      dress.name,
      dress.category,
      dress.size,
      ...(dress.sizes || []),
      dress.color,
      ...(dress.colors || []),
      dress.sku,
      dress.description,
    ].join(" "),
  );
}

export function findMatchingDresses(question, source = getDresses()) {
  const dresses = Array.isArray(source) ? source : [];
  const query = normalize(question);
  const words = query.split(" ").filter((word) => word.length > 1);

  if (!words.length) return [];

  return dresses
    .map((dress) => {
      const searchable = getSearchableText(dress);
      let score = 0;

      words.forEach((word) => {
        if (searchable.includes(word)) score += 2;
      });

      if (normalize(dress.name).includes(query)) score += 10;

      return { dress, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map(({ dress }) => ({
      id: dress.id,
      name: dress.name,
      image: dress.image || "",
      category: dress.category || "",
      size: dress.size || (dress.sizes || []).join(", "),
      color: dress.color || (dress.colors || []).join(", "),
      price: dress.price ?? null,
      quantity: Number(dress.quantity) || 0,
      sku: dress.sku || "",
      description: dress.description || "",
      availability:
        Number(dress.quantity) <= 0
          ? "Out of stock"
          : Number(dress.quantity) <= 5
            ? "Low stock"
            : "In stock",
    }));
}

async function postAI(path, body, token) {
  if (!API_URL) {
    throw new Error("VITE_AI_API_URL is missing from your .env file.");
  }

  let response;

  try {
    response = await fetch(`${API_URL.replace(/\/$/, "")}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(
      "Cannot connect to SmartStock AI. Check your internet connection.",
    );
  }

  const raw = await response.text();
  let data = {};

  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    throw new Error("The AI server returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(data.error || `AI request failed (${response.status}).`);
  }

  if (!data.answer || typeof data.answer !== "string") {
    throw new Error("The AI did not return an answer. Please try again.");
  }

  return data;
}

function cleanHistory(history = []) {
  return (Array.isArray(history) ? history : [])
    .filter(
      (message) =>
        ["user", "assistant"].includes(message.role) &&
        typeof message.content === "string" &&
        message.content.trim(),
    )
    .slice(-12)
    .map(({ role, content }) => ({
      role,
      content: content.slice(0, 5000),
    }));
}

export async function sendCustomerAIMessage(question, history = []) {
  const matches = findMatchingDresses(question);

  const result = await postAI("/customerChat", {
    question: question.trim(),
    history: cleanHistory(history),
    products: matches,
  });

  return {
    ...result,
    products: matches,
  };
}

export async function sendAdminAIMessage(question, firebaseUser, history = []) {
  if (!firebaseUser) {
    throw new Error("Please sign in again.");
  }

  const token = await firebaseUser.getIdToken();

  const dresses = getDresses().map((dress) => ({
    id: dress.id,
    name: dress.name,
    category: dress.category,
    size: dress.size || (dress.sizes || []).join(", "),
    color: dress.color || (dress.colors || []).join(", "),
    price: dress.price ?? null,
    quantity: Number(dress.quantity) || 0,
    sku: dress.sku || "",
  }));

  return postAI(
    "/adminAssistant",
    {
      question: question.trim(),
      history: cleanHistory(history),
      dresses,
    },
    token,
  );
}
