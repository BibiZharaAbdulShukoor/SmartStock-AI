import { Link } from "react-router-dom";
import {
  ArrowRight,
  UserRound,
  Gem,
  BrainCircuit,
  ChartNoAxesCombined,
} from "lucide-react";

import logo from "../../assets/images/SmartStock-AI-Logo.png";
import bridalImage from "../../assets/images/welcome-bridal.png";
import ThemeSwitcher from "../../components/ThemeSwitcher";

export default function WelcomePage() {
  return (
    <main className="relative isolate h-dvh w-full overflow-hidden bg-[var(--background)] text-[var(--heading)]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-[var(--light-beige)] opacity-60 blur-3xl animate-[soft-glow_8s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute -bottom-48 left-[25%] h-[400px] w-[400px] rounded-full bg-[var(--sidebar-bg)] opacity-60 blur-3xl animate-[soft-glow_10s_ease-in-out_infinite_reverse]" />
      {/* Right image section */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[54%] lg:block">
        <svg
          className="h-full w-full"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
        >
          <defs>
            <clipPath id="welcome-bridal-clip">
              <path d="M 140 -20 C -60 170 -5 370 205 515 C 415 660 300 850 30 1020 L 1020 1020 L 1020 -20 Z" />
            </clipPath>
          </defs>

          <image
            href={bridalImage}
            x="0"
            y="0"
            width="1000"
            height="1000"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#welcome-bridal-clip)"
          />

          <path
            d="M 140 -20 C -60 170 -5 370 205 515 C 415 660 300 850 30 1020"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3"
            opacity="0.45"
          />

          <path
            d="M 157 -20 C -43 170 12 370 222 515 C 432 660 317 850 47 1020"
            fill="none"
            stroke="var(--champagne)"
            strokeWidth="2"
            opacity="0.7"
          />
        </svg>
      </div>

      {/* Theme switcher */}
      <div className="absolute right-6 top-5 z-50 animate-[fade-in_0.8s_ease-out_both] sm:right-10 sm:top-7 lg:right-10 lg:top-8">
        <ThemeSwitcher />
      </div>

      {/* Main content - separated from image */}
      <div className="relative z-10 flex h-full w-full flex-col items-center px-6 sm:px-10 lg:w-[46%] lg:px-[4%] xl:px-[5%]">
        {/* Brand */}
        <header className="flex w-full shrink-0 flex-col items-center gap-1 pt-4 sm:pt-5 lg:pt-5">
          <img
            src={logo}
            alt="SmartStock AI Logo"
            className="h-[76px] w-[84px] shrink-0 object-contain animate-[logo-entrance_0.9s_ease-out_both] sm:h-[86px] sm:w-[94px]"
          />

          <h2 className="animate-[text-entrance_0.8s_ease-out_0.15s_both] font-serif text-xl font-bold tracking-tight sm:text-2xl">
            SmartStock AI
          </h2>
        </header>

        {/* Welcome content */}
        <section className="flex min-h-0 w-full flex-1 flex-col items-center justify-center py-3 text-center">
          <div className="flex w-full max-w-[440px] flex-col items-center text-center">
            {/* Heading */}
            <h1 className="animate-[text-entrance_0.8s_ease-out_0.25s_both] font-serif text-[clamp(30px,3.1vw,49px)] font-semibold leading-[1.08] tracking-tight">
              Luxury Bridal &
              <span className="mt-1 block text-[var(--primary)]">
                Evening Wear
              </span>
            </h1>

            {/* Tagline */}
            <p className="mt-3 animate-[text-entrance_0.8s_ease-out_0.4s_both] font-serif text-sm italic sm:text-base xl:text-lg">
              Smarter Inventory. Smarter Business.
            </p>

            {/* Decorative line */}
            <div className="mx-auto mt-3 h-[3px] w-24 origin-center animate-[line-grow_0.9s_ease-out_0.5s_both] rounded-full bg-[var(--champagne)] sm:w-28" />

            {/* Description */}
            <p className="mx-auto mt-3 max-w-[390px] text-center animate-[text-entrance_0.8s_ease-out_0.55s_both] text-xs leading-5 text-[var(--text-secondary)] sm:text-sm sm:leading-6">
              Track inventory, monitor sales, and manage your boutique with AI.
            </p>

            {/* Login button */}
            <div className="mt-5 animate-[button-entrance_0.8s_ease-out_0.65s_both] sm:mt-6">
              <Link
                to="/login"
                className="group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[var(--primary)] px-5 py-3 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--primary-hover)] hover:shadow-xl active:scale-[0.98] sm:min-h-[54px] sm:px-7 sm:text-sm"
              >
                <UserRound size={19} />
                Login to Your Account
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Features */}
            <div className="mt-6 grid w-full grid-cols-3 divide-x divide-[var(--border)] border-t border-[var(--border)] pt-4 sm:mt-7">
              <div className="flex min-w-0 flex-col items-center justify-center gap-1 px-1 text-center animate-[feature-entrance_0.7s_ease-out_0.8s_both] sm:gap-2 sm:pr-2">
                <Gem
                  size={21}
                  className="shrink-0 text-[var(--primary)] sm:h-6 sm:w-6"
                />
                <span className="text-[9px] leading-4 sm:text-[11px] xl:text-xs">
                  Premium
                  <br />
                  Fashion
                </span>
              </div>

              <div className="flex min-w-0 flex-col items-center justify-center gap-1 px-1 text-center animate-[feature-entrance_0.7s_ease-out_0.95s_both] sm:gap-2 sm:px-3">
                <BrainCircuit
                  size={21}
                  className="shrink-0 text-[var(--primary)] sm:h-6 sm:w-6"
                />
                <span className="text-[9px] leading-4 sm:text-[11px] xl:text-xs">
                  AI-Powered
                  <br />
                  Insights
                </span>
              </div>

              <div className="flex min-w-0 flex-col items-center justify-center gap-1 px-1 text-center animate-[feature-entrance_0.7s_ease-out_1.1s_both] sm:gap-2 sm:pl-3">
                <ChartNoAxesCombined
                  size={21}
                  className="shrink-0 text-[var(--primary)] sm:h-6 sm:w-6"
                />
                <span className="text-[9px] leading-4 sm:text-[11px] xl:text-xs">
                  Smart
                  <br />
                  Management
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="z-10 w-full shrink-0 animate-[fade-in_0.8s_ease-out_1.2s_both] pb-3 pt-2 text-center text-[10px] text-[var(--text-secondary)] sm:pb-4 sm:text-xs">
          © {new Date().getFullYear()} SmartStock AI. All rights reserved.
        </footer>
      </div>

      {/* Mobile image - unchanged */}
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 -z-0 w-[34%] opacity-20 lg:hidden">
        <img
          src={bridalImage}
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Animations */}
      <style>{`
        @keyframes logo-entrance {
          from {
            opacity: 0;
            transform: translateY(14px) scale(0.92);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes text-entrance {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes button-entrance {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes feature-entrance {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes line-grow {
          from {
            opacity: 0;
            transform: scaleX(0);
          }
          to {
            opacity: 1;
            transform: scaleX(1);
          }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes soft-glow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.45;
          }
          50% {
            transform: scale(1.12);
            opacity: 0.7;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </main>
  );
}
