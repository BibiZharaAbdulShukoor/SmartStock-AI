export const CATEGORIES = [
  "Evening Dress",
  "Party Dress",
  "Bridal Dress",
  "Engagement Dress",
  "Prom Dress",
  "Casual Dress",
];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];

export const COLORS = [
  "Beige", "Red", "Green", "Purple", "Gold", "White",
  "Black", "Blue", "Pink", "Brown", "Silver",
];

export const COLOR_HEX = {
  Beige: "#D8C1A3",
  Red: "#B91C1C",
  Green: "#27632A",
  Purple: "#A78AB8",
  Gold: "#C99A3D",
  White: "#F2F2F0",
  Black: "#252525",
  Blue: "#315C91",
  Pink: "#E9A7B7",
  Brown: "#80543A",
  Silver: "#A8A8A8",
};

export function getStockStatus(quantity) {
  const amount = Number(quantity) || 0;
  if (amount <= 0) return "Out of Stock";
  if (amount <= 5) return "Low Stock";
  return "In Stock";
}

export function formatPrice(price) {
  return `$${Number(price || 0).toFixed(2)}`;
}
