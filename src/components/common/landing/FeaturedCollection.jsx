import React, { useState } from "react";
import { Heart, Shirt } from "lucide-react";

import card1 from "../../../assets/images/Card-1.jpeg";
import card2 from "../../../assets/images/Card-2.jpeg";
import card3 from "../../../assets/images/Card-3.jpeg";
import card4 from "../../../assets/images/Card-4.jpeg";
import card5 from "../../../assets/images/Card-5.jpeg";
import card6 from "../../../assets/images/Card-6.jpeg";
import card7 from "../../../assets/images/Card-7.jpeg";

const dresses = [
  {
    id: 1,
    name: "Elegant Bridal Gown",
    category: "Wedding",
    price: "$450",
    image: card1,
  },
  {
    id: 2,
    name: "Royal Red Evening",
    category: "Party",
    price: "$180",
    image: card2,
  },
  {
    id: 3,
    name: "Princess Wedding Dress",
    category: "Wedding",
    price: "$520",
    image: card3,
  },
  {
    id: 4,
    name: "Golden Glamour",
    category: "Party",
    price: "$220",
    image: card4,
  },
  {
    id: 5,
    name: "Elegant Dress",
    category: "Party",
    price: "$250",
    image: card5,
  },
  {
    id: 6,
    name: "Luxury Dress",
    category: "Wedding",
    price: "$350",
    image: card6,
  },
  {
    id: 7,
    name: "Classic Dress",
    category: "Party",
    price: "$200",
    image: card7,
  },
];

function FeaturedCollection() {
  const [favorites, setFavorites] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextDresses = () => {
    setCurrentIndex((prev) => (prev + 4 >= dresses.length ? 0 : prev + 1));
  };

  const previousDresses = () => {
    setCurrentIndex((prev) => (prev - 1 + dresses.length) % dresses.length);
  };

  const displayedDresses = dresses.slice(currentIndex, currentIndex + 4);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const arrowButtonStyle = {
    borderColor: "var(--border)",
    backgroundColor: "var(--surface)",
    color: "var(--heading)",
  };

  return (
    <section
      id="dresses"
      className="w-full pb-10 pt-8 transition-colors duration-300"
      style={{
        backgroundColor: "var(--background)",
      }}
    >
      {/* Main Container */}
      <div
        style={{
          width: "100%",
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 65px)",
          boxSizing: "border-box",
        }}
      >
        {/* Section Heading */}
        <div className="mb-6 text-center">
          <div className="flex items-center justify-center gap-3">
            <span
              className="h-px w-12 sm:w-16"
              style={{ backgroundColor: "var(--primary)" }}
            />

            <h2
              className="font-serif text-2xl font-bold sm:text-3xl"
              style={{ color: "var(--heading)" }}
            >
              Featured Collection
            </h2>

            <span
              className="h-px w-12 sm:w-16"
              style={{ backgroundColor: "var(--primary)" }}
            />
          </div>

          <p
            className="mt-1 text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            Explore our most popular dresses
          </p>
        </div>

        {/* Collection Row */}
        <div className="flex items-center justify-center gap-3">
          {/* Previous Button */}
          <button
            type="button"
            onClick={previousDresses}
            aria-label="Previous dresses"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-sm transition duration-300 hover:scale-105"
            style={arrowButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--primary)";
              e.currentTarget.style.borderColor = "var(--primary)";
              e.currentTarget.style.color = "#ffffff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--surface)";
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--heading)";
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M15 18L9 12L15 6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Dress Cards */}
          <div
            className="flex flex-1 flex-nowrap justify-center gap-4 overflow-hidden"
            style={{
              padding: "5px 0",
              minWidth: 0,
            }}
          >
            {displayedDresses.map((dress) => (
              <article
                key={dress.id}
                className="flex-none overflow-hidden rounded-xl border shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                style={{
                  flex: "1 1 0",
                  width: "25%",
                  minWidth: "0",
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                {/* Image Container */}
                <div
                  className="relative w-full"
                  style={{
                    height: "300px",
                    overflow: "hidden",
                    backgroundColor: "var(--light-beige)",
                  }}
                >
                  <img
                    src={dress.image}
                    alt={dress.name}
                    className="block h-full w-full object-cover object-top transition duration-300 hover:scale-105"
                  />

                  {/* Stock Badge */}
                  <span
                    className="absolute left-2 top-2 rounded-full border px-2.5 py-1 text-white shadow-lg backdrop-blur-xl transition duration-300"
                    style={{
                      minWidth: "30px",
                      height: "30px",
                      padding: "5px 10px",
                      fontSize: "14px",
                      fontWeight: 500,
                      borderColor: "var(--primary)",
                      backgroundColor: "rgba(255,255,255,0.20)",
                    }}
                  >
                    In Stock
                  </span>

                  {/* Favorite Button */}
                  <button
                    type="button"
                    onClick={() => toggleFavorite(dress.id)}
                    aria-label="Toggle favorite"
                    className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full border shadow-md backdrop-blur-md transition hover:scale-110"
                    style={{
                      borderColor: "var(--primary)",
                      backgroundColor: "rgba(255,255,255,0.30)",
                    }}
                  >
                    <Heart
                      size={22}
                      strokeWidth={2}
                      fill={
                        favorites.includes(dress.id) ? "var(--primary)" : "none"
                      }
                      color="#ffffff"
                    />
                  </button>
                </div>

                {/* Card Details */}
                <div style={{ padding: "14px 18px" }}>
                  <h3
                    className="truncate font-serif text-[13px] font-semibold"
                    style={{ color: "var(--heading)" }}
                  >
                    {dress.name}
                  </h3>

                  <p
                    className="mt-1 flex items-center gap-1 text-[11px]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <Shirt
                      size={15}
                      strokeWidth={1.8}
                      style={{ color: "var(--primary)" }}
                    />
                    {dress.category}
                  </p>

                  {/* Price and Details Button */}
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span
                      className="text-sm font-bold"
                      style={{ color: "var(--heading)" }}
                    >
                      {dress.price}
                    </span>

                    <button
                      type="button"
                      className="flex items-center gap-1 rounded-full border px-3 py-2 text-[10px] font-medium shadow-lg backdrop-blur-xl transition duration-300 hover:scale-105"
                      style={{
                        minWidth: "30px",
                        height: "30px",
                        padding: "5px 22px",
                        fontSize: "14px",
                        fontWeight: 400,
                        color: "var(--primary)",
                        borderColor: "var(--primary)",
                        backgroundColor: "var(--surface)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          "var(--primary)";
                        e.currentTarget.style.color = "#ffffff";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor =
                          "var(--surface)";
                        e.currentTarget.style.color = "var(--primary)";
                      }}
                    >
                      View Details
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={nextDresses}
            aria-label="Next dresses"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-sm transition duration-300 hover:scale-105"
            style={arrowButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--primary)";
              e.currentTarget.style.borderColor = "var(--primary)";
              e.currentTarget.style.color = "#ffffff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--surface)";
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--heading)";
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M9 18L15 12L9 6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default FeaturedCollection;
