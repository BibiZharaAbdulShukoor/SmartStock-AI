import heroImage from "../../../assets/images/hero-section-bg.png";
import { UserRound } from "lucide-react";
function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#FAF5EE] pt-6 pb-10"
      style={{ minHeight: "480px" }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Elegant Bridal Dress"
          className="h-full w-full object-cover"
          style={{
            objectPosition: "center 5%",
          }}
        />
      </div>

      {/* Background Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(50 rgba(250,245,238,0.78) 0%, rgba(250,245,238,0.55) 25%, rgba(250,245,238,0.12) 50%, transparent 70%)",
        }}
      />

      {/* Hero Content */}
      <div
        className="relative z-10 flex min-h-[480px] items-center"
        style={{
          width: "100%",
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "45px clamp(28px, 5.7vw, 92px)",
        }}
      >
        <div style={{ width: "100%", maxWidth: "520px" }}>
          {/* Subtitle */}
          <p
            className="mb-3 pb-5 flex items-center gap-2 text-[#A97928]"
            style={{
              fontSize: "14px",
              fontWeight: 500,
              letterSpacing: "0.3px",
              marginBottom: "20px",
            }}
          >
            Elegant Dresses • Unforgettable Moments
            <span className="text-[#B98935]">⸻</span>
          </p>

          {/* Main Heading */}
          <h1
            className="font-serif font-semibold text-[#292019]"
            style={{
              fontSize: "clamp(52px, 4.2vw, 58px)",
              lineHeight: 1.02,
              letterSpacing: "-1.5px",
              marginBottom: "12px",
            }}
          >
            Find Your
            <br />
            <span style={{ whiteSpace: "nowrap" }}>
              Perfect <span className="text-[#B98935]">Dress</span>
              <span className="ml-2 text-[#D5AF61]"> ✦ </span>
            </span>
          </h1>

          {/* Description */}
          <p
            className="mt-4 text-[#352E28]"
            style={{
              fontSize: "15px",
              lineHeight: 1.7,
              maxWidth: "390px",
              marginTop: "10px",
            }}
          >
            Discover stunning wedding and party dresses
            <br />
            for sale and rental at SmartStock AI.
          </p>

          {/* Buttons */}
          <div
            className="mt-5 flex flex-wrap items-center gap-4"
            style={{ marginTop: "28px" }}
          >
            {/* Explore Dresses */}
            <a
              href="/admin/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B98935] text-white shadow-md transition-all duration-300 hover:bg-[#98702A]"
              style={{
                minWidth: "200px",
                height: "42px",
                padding: "0 22px",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Explore Dresses
              <span className="text-lg">→</span>
            </a>

            {/* Login */}
            <a
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#BDA27A] bg-white/85 text-[#292019] transition-all duration-300 hover:bg-[#F0E5D2]"
              style={{
                minWidth: "130px",
                height: "42px",
                padding: "0 22px",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
              }}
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
