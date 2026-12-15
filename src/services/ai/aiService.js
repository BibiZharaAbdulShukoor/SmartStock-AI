/**
 * AI Service
 *
 * Current version:
 * Demo responses only.
 *
 * Future version:
 * React -> Backend API -> Supabase -> OpenRouter -> AI Response
 *
 * Important:
 * Never put the OpenRouter API key in frontend code.
 */

function createDemoAnswer(question) {
  const normalized = question.toLowerCase();

  // Inventory Questions
  if (
    normalized.includes("stock") ||
    normalized.includes("restock") ||
    normalized.includes("inventory")
  ) {
    return {
      text: "Here are the dresses that need attention based on this sample inventory preview:",

      tableTitle: "Low Stock Dresses",

      rows: [
        {
          name: "Lavender Dream Dress",
          stock: 3,
        },
        {
          name: "Emerald Evening Gown",
          stock: 5,
        },
        {
          name: "Golden Party Dress",
          stock: 8,
        },
      ],

      insight:
        "Consider reviewing Lavender Dream Dress first. Confirm stock levels before placing any replenishment order.",

      sources: ["Inventory"],
    };
  }

  // Sales Questions
  if (normalized.includes("sales") || normalized.includes("selling")) {
    return {
      text: "Your sample sales overview is ready. Evening dresses are performing well in this period. To make a real decision, connect the assistant to verified sales records.",

      insight:
        "Compare revenue and units sold together before changing your buying plan.",

      sources: ["Sales", "Orders"],
    };
  }

  // Orders Questions
  if (normalized.includes("order") || normalized.includes("pending")) {
    return {
      text: "The design preview shows 8 orders awaiting confirmation. This is sample content only; the connected version will retrieve current order statuses from your database.",

      insight:
        "Review payment and customer details before confirming an order.",

      sources: ["Orders"],
    };
  }

  // Default Answer
  return {
    text: "I can help review sales, inventory, customers, orders and rentals. This page is currently a UI preview, so its sample figures are not connected to your boutique records.",

    insight:
      "Connect a secured backend and authorized data sources before relying on AI-generated business insights.",

    sources: ["Inventory", "Sales", "Customers", "Orders", "Rentals"],
  };
}

/**
 * Send user question to AI service.
 *
 * @param {string} question
 * @returns {Promise<object>}
 */
export async function sendAIMessage(question) {
  if (!question?.trim()) {
    throw new Error("Please enter a question.");
  }

  // Demo response.
  // Later replace this with a request to your protected backend.
  return createDemoAnswer(question.trim());
}
