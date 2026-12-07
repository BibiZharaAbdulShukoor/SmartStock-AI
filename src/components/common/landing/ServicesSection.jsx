import React from "react";

const services = [
  {
    title: "Dress Sales",
    description: "Buy elegant wedding and party dresses.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-10 w-10">
        <path
          d="M25 14C25 10.5 28 8 32 8C36 8 39 10.5 39 14"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M32 14L15 27H49L32 14Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M15 27L8 36H56L49 27"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M32 14V27"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Dress Rentals",
    description: "Rent premium dresses for special occasions.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-10 w-10">
        <path
          d="M32 8L39 21L54 23L43 34L46 49L32 42L18 49L21 34L10 23L25 21L32 8Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M25 21L32 42L39 21M10 23H54"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    title: "Premium Quality",
    description: "High-quality dresses with exquisite design.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-10 w-10">
        <path
          d="M32 7L52 15V29C52 42 43 52 32 58C21 52 12 42 12 29V15L32 7Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M22 32L29 39L43 24"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Customer Support",
    description: "We're here to help you anytime.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-10 w-10">
        <path
          d="M12 34V27C12 16 21 8 32 8C43 8 52 16 52 27V34"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect
          x="8"
          y="26"
          width="12"
          height="20"
          rx="5"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <rect
          x="44"
          y="26"
          width="12"
          height="20"
          rx="5"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M50 46C50 51 45 55 39 55H32"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect
          x="25"
          y="51"
          width="10"
          height="6"
          rx="3"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
  },
];

function ServicesSection() {
  return (
    <section
      id="services"
      style={{
        paddingTop: "3rem",
        backgroundColor: "var(--background)",
        transition: "background-color 0.35s ease",
      }}
      className="w-full"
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
            Our Services
          </h2>

          <span
            className="h-px w-12 sm:w-16"
            style={{ backgroundColor: "var(--primary)" }}
          />
        </div>

        <p className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
          Premium services for your perfect look
        </p>
      </div>

      {/* Cards */}
      <div className="flex flex-wrap justify-center gap-4 px-5 sm:px-8 lg:px-16">
        {services.map((service, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              transition:
                "background-color 0.35s ease, border-color 0.35s ease, box-shadow 0.3s ease",
            }}
            className="flex h-[180px] w-full flex-none flex-col items-center justify-center rounded-2xl border px-3 text-center shadow-sm hover:shadow-lg sm:w-[340px] lg:w-[300px]"
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
            }}
          >
            {/* Icon */}
            <div className="mb-1" style={{ color: "var(--primary)" }}>
              {service.icon}
            </div>

            {/* Title */}
            <h3
              className="font-serif text-[15px] font-semibold"
              style={{ color: "var(--heading)" }}
            >
              {service.title}
            </h3>

            {/* Description */}
            <p
              className="mt-1 max-w-[190px] text-xs leading-[18px]"
              style={{ color: "var(--text-secondary)" }}
            >
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesSection;
