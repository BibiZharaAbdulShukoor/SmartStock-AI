import React from "react";
import aboutImg from "../../../assets/images/about.jpeg";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full bg-[#FAF8F3] py-16 sm:py-20"
      style={{ paddingTop: "3rem", paddingBottom: "3rem", paddingLeft: "6rem" }}
    >
      <div className="mx-auto flex w-full max-w-7xl justify-center px-5 sm:px-8 lg:px-12">
        <div className="grid w-full max-w-6xl grid-cols-1 items-center justify-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left - Image */}
          <div className="relative mx-auto w-full max-w-[550px]">
            <div className="overflow-hidden rounded-[80px] shadow-lg">
              <img
                src={aboutImg}
                alt="Elegant bridal and evening dress collection"
                className="h-[200px] w-full object-cover sm:h-[260px]"
              />
            </div>

            {/* Decorative border */}
            <div className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-[80px] border border-[#D6B36A] sm:-bottom-4 sm:-right-4" />
          </div>

          {/* Right - Content */}
          <div className="mx-auto flex w-full max-w-[550px] flex-col items-start">
            {/* Small heading */}
            <div className="mb-4 flex items-center gap-3">
              <span
                className="text-xs font-medium uppercase tracking-[3px]  text-[#C5963D]"
                style={{ marginBottom: "1rem" }}
              >
                About Our Boutique
              </span>
              <span className="h-[1px] w-9 bg-[#C5963D]"></span>
            </div>

            {/* Main heading */}
            <h2 className="mb-5 text-3xl font-semibold leading-tight text-[#292521] sm:text-4xl lg:text-[42px]">
              Welcome to
              <span className="mt-1 block text-[#C5963D]">SmartStock AI</span>
            </h2>

            {/* Description */}
            <p className="mb-5 text-[15px] leading-7 text-[#8C8983]">
              We are a modern dress boutique offering elegant wedding and party
              dresses for sale and rental. Our goal is to make finding the
              perfect dress simple, convenient, and enjoyable while providing
              quality products and excellent customer service.
            </p>

            {/* Button */}
            <a
              href="#collection"
              className="flex items-center gap-1 rounded-full border border-[#B88A3B] bg-white/5 px-3 py-2 text-[10px] font-medium text-[#B88A3B] shadow-lg backdrop-blur-xl transition hover:bg-[#C5963D] hover:text-white"
              style={{
                minWidth: "30px",
                height: "30px",
                padding: "5px 22px",
                fontSize: "14px",
                fontWeight: 400,
                marginTop: "10px",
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
