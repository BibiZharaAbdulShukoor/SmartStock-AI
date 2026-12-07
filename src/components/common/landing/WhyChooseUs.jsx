import React from "react";

const features = [
  {
    title: "Premium Quality",
    description:
      "Discover beautifully crafted dresses made with quality fabrics and attention to every detail.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10">
        <path
          d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Exclusive Collection",
    description:
      "Explore a carefully selected collection of bridal and evening dresses for every special occasion.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10">
        <path
          d="M5 8h14l-1 13H6L5 8Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M9 8a3 3 0 0 1 6 0" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="m12 11 1.5 2.5L16 14l-2 2 .5 3-2.5-1.5L9.5 19l.5-3-2-2 2.5-.5L12 11Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Sale & Rental",
    description:
      "Enjoy flexible options to purchase or rent your favorite dress according to your needs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M15 8.5c-.7-.6-1.5-1-2.5-1-1.4 0-2.5.8-2.5 2s1.1 1.8 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-1.8-.4-2.5-1M12 6v12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Customer Care",
    description:
      "Our friendly team is always ready to help you find the perfect dress for your memorable day.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10">
        <path
          d="M20 11.5a8 8 0 0 1-8 8H5l-1-4a8 8 0 1 1 16-4Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M8 10h.01M12 10h.01M16 10h.01M8 14c1 1 2.3 1.5 4 1.5s3-.5 4-1.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="w-full transition-colors duration-300"
      style={{
        backgroundColor: "var(--background)",
      }}
    >
      {/* Heading */}
      <div className="mb-8 px-5 text-center">
        <div className="flex items-center justify-center gap-3">
          <span
            className="h-px w-12 sm:w-16"
            style={{ backgroundColor: "var(--primary)" }}
          />

          <h2
            className="font-serif text-2xl font-bold"
            style={{ color: "var(--heading)" }}
          >
            Why Choose Us
          </h2>

          <span
            className="h-px w-12 sm:w-16"
            style={{ backgroundColor: "var(--primary)" }}
          />
        </div>

        <p className="mt-2 text-xs" style={{ color: "var(--text-secondary)" }}>
          Discover what makes our boutique special
        </p>
      </div>

      {/* Cards */}
      <div className="flex flex-wrap justify-center gap-4 px-5 sm:px-8 lg:px-16">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex h-[180px] w-full flex-none flex-col items-center justify-center rounded-2xl border px-3 text-center shadow-sm transition duration-300 hover:shadow-md sm:w-[340px] lg:w-[300px]"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--champagne)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
            }}
          >
            {/* Icon */}
            <div className="mb-1" style={{ color: "var(--primary)" }}>
              {feature.icon}
            </div>

            {/* Title */}
            <h3
              className="font-serif text-[15px] font-semibold"
              style={{ color: "var(--heading)" }}
            >
              {feature.title}
            </h3>

            {/* Description */}
            <p
              className="mt-1 max-w-[220px] text-xs leading-[18px]"
              style={{ color: "var(--text-secondary)" }}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
