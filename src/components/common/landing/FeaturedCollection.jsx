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

  return (
    <section id="dresses" className="w-full bg-[#FAF8F3] pb-10 pt-8">
      {/* Main Container - Same spacing as Testimonials */}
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
          <div
            className="flex items-center justify-center gap-3"
            style={{ paddingTop: "3rem" }}
          >
            <span className="h-px w-12 bg-[#C5963D] sm:w-16" />

            <h2 className="font-serif text-2xl font-bold text-[#292521] sm:text-3xl">
              Featured Collection
            </h2>

            <span className="h-px w-12 bg-[#C5963D] sm:w-16" />
          </div>

          <p className="mt-1 text-sm text-[#8C8983]">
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
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EDE3D0] bg-white text-[#292521] shadow-sm transition hover:border-[#C5963D] hover:bg-[#C5963D] hover:text-white"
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
              padding: "16px 0",
              minWidth: 0,
            }}
          >
            {displayedDresses.map((dress) => (
              <article
                key={dress.id}
                className="flex-none overflow-hidden rounded-xl border border-[#EDE3D0] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                style={{
                  flex: "1 1 0",
                  width: "25%",
                  minWidth: "0",
                }}
              >
                {/* Image Container */}
                <div
                  className="relative w-full bg-[#F3EEE5]"
                  style={{
                    height: "300px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={dress.image}
                    alt={dress.name}
                    className="block h-full w-full object-cover object-top transition duration-300 hover:scale-105"
                  />

                  {/* Stock Badge */}
                  <span
                    className="absolute left-2 top-2 rounded-full border border-[#B88A3B] px-2.5 py-1 text-white shadow-sm bg-white/20 p-6 shadow-lg backdrop-blur-xl hover:bg-[#B98735] hover:text-white"
                    style={{
                      minWidth: "30px",
                      height: "30px",
                      padding: "5px 10px",
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    In Stock
                  </span>

                  {/* Favorite Button */}
                  <button
                    type="button"
                    onClick={() => toggleFavorite(dress.id)}
                    aria-label="Toggle favorite"
                    className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#B88A3B] bg-white/5 p-6 shadow-lg backdrop-blur-xl shadow-sm transition hover:scale-110"
                  >
                    <Heart
                      size={22}
                      strokeWidth={1.8}
                      fill={favorites.includes(dress.id) ? "#C5963D" : "none"}
                      color="#C5963D"
                    />
                  </button>
                </div>

                {/* Card Details */}
                <div style={{ padding: "14px 18px" }}>
                  <h3 className="truncate font-serif text-[13px] font-semibold text-[#292521]">
                    {dress.name}
                  </h3>

                  <p className="mt-1 flex items-center gap-1 text-[11px] text-[#8C8983]">
                    <Shirt
                      size={15}
                      strokeWidth={1.8}
                      className="text-[#B88A3B]"
                    />
                    {dress.category}
                  </p>

                  {/* Price and Details Button */}
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#292521]">
                      {dress.price}
                    </span>

                    <button
                      type="button"
                      className="flex items-center gap-1 rounded-full border border-[#B88A3B] bg-white/5 px-3 py-2 text-[10px] font-medium text-[#B88A3B] shadow-lg backdrop-blur-xl transition hover:bg-[#C5963D] hover:text-white"
                      style={{
                        minWidth: "30px",
                        height: "30px",
                        padding: "5px 22px",
                        fontSize: "14px",
                        fontWeight: 400,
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
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EDE3D0] bg-white text-[#292521] shadow-sm transition hover:border-[#C5963D] hover:bg-[#C5963D] hover:text-white"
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
