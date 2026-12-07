import heroImage from "../../../assets/images/hero-section-bg.png";
import { UserRound } from "lucide-react";

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[480px] w-full overflow-hidden bg-[var(--background)] pb-10 pt-6 transition-colors duration-300"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Elegant Bridal Dress"
          className="h-full w-full object-cover object-[center_5%]"
        />
      </div>

      {/* Background Overlay */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{
          background:
            "linear-gradient(90deg, color-mix(in srgb, var(--background) 88%, transparent) 0%, color-mix(in srgb, var(--background) 70%, transparent) 25%, color-mix(in srgb, var(--background) 15%, transparent) 50%, transparent 70%)",
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-[480px] w-full max-w-[1440px] items-center px-[clamp(28px,5.7vw,92px)] py-[45px]">
        <div className="w-full max-w-[520px]">
          {/* Subtitle */}
          <p className="mb-5 flex items-center gap-2 pb-5 text-[14px] font-medium tracking-[0.3px] text-[var(--primary)]">
            Elegant Dresses • Unforgettable Moments
            <span className="text-[var(--champagne)]">⸻</span>
          </p>

          {/* Main Heading */}
          <h1 className="mb-3 font-serif text-[clamp(52px,4.2vw,58px)] font-semibold leading-[1.02] tracking-[-1.5px] text-[var(--heading)]">
            Find Your
            <br />
            <span className="whitespace-nowrap">
              Perfect <span className="text-[var(--primary)]">Dress</span>
              <span className="ml-2 text-[var(--champagne)]"> ✦ </span>
            </span>
          </h1>

          {/* Description */}
          <p className="mt-[10px] max-w-[390px] text-[15px] leading-[1.7] text-[var(--heading)]">
            Discover stunning wedding and party dresses
            <br />
            for sale and rental at SmartStock AI.
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            {/* Explore Dresses */}
            <a
              href="/admin/dashboard"
              className="primary-button inline-flex h-[42px] min-w-[200px] items-center justify-center gap-2 rounded-full px-[22px] text-[14px] font-semibold no-underline shadow-md transition-all duration-300"
            >
              Explore Dresses
              <span className="text-lg">→</span>
            </a>

            {/* Login */}
            <a
              href="/login"
              className="inline-flex h-[42px] min-w-[130px] items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-[22px] text-[14px] font-semibold text-[var(--heading)] no-underline transition-all duration-300 hover:bg-[var(--light-beige)]"
            >
              <UserRound size={17} strokeWidth={2} />
              Login
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
