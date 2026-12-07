import React from "react";
import aboutImg from "../../../assets/images/about.jpeg";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full py-12 pl-10 transition-colors duration-300 sm:py-20"
      style={{
        backgroundColor: "var(--background)",
      }}
    >
      <div className="mx-auto flex w-full max-w-7xl justify-center px-5 sm:px-8 lg:px-12">
        <div className="grid w-full max-w-6xl grid-cols-1 items-center justify-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left - Image */}
          <div className="relative mx-auto w-full max-w-[550px]">
            <div
              className="overflow-hidden rounded-[80px] shadow-lg"
              style={{
                backgroundColor: "var(--light-beige)",
                boxShadow: "var(--shadow)",
              }}
            >
              <img
                src={aboutImg}
                alt="Elegant bridal and evening dress collection"
                className="h-[200px] w-full object-cover sm:h-[260px]"
              />
            </div>

            {/* Decorative border */}
            <div
              className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-[80px] border sm:-bottom-4 sm:-right-4"
              style={{
                borderColor: "var(--champagne)",
              }}
            />
          </div>

          {/* Right - Content */}
          <div className="mx-auto flex w-full max-w-[550px] flex-col items-start">
            {/* Small heading */}
            <div className="mb-4 flex items-center gap-3">
              <span
                className="mb-2 text-xs font-medium uppercase tracking-[3px]"
                style={{ color: "var(--primary)" }}
              >
                About Our Boutique
              </span>

              <span
                className="h-[1px] w-9"
                style={{ backgroundColor: "var(--primary)" }}
              />
            </div>

            {/* Main heading */}
            <h2
              className="mb-5 text-3xl font-semibold leading-tight sm:text-4xl lg:text-[42px]"
              style={{ color: "var(--heading)" }}
            >
              Welcome to
              <span className="mt-1 block" style={{ color: "var(--primary)" }}>
                SmartStock AI
              </span>
            </h2>

            {/* Description */}
            <p
              className="mb-5 text-[15px] leading-7"
              style={{ color: "var(--text-secondary)" }}
            >
              We are a modern dress boutique offering elegant wedding and party
              dresses for sale and rental. Our goal is to make finding the
              perfect dress simple, convenient, and enjoyable while providing
              quality products and excellent customer service.
            </p>

            {/* Button */}
            <a
              href="#collection"
              className="mt-[10px] flex h-[30px] min-w-[30px] items-center gap-1 rounded-full border px-[22px] py-[5px] text-[14px] font-normal shadow-lg backdrop-blur-xl transition duration-300 hover:scale-105"
              style={{
                borderColor: "var(--primary)",
                backgroundColor: "var(--surface)",
                color: "var(--primary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--primary)";
                e.currentTarget.style.color = "#ffffff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--surface)";
                e.currentTarget.style.color = "var(--primary)";
              }}
            >
              Explore Our Collection
              <span className="text-lg">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
