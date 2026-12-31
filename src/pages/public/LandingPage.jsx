import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import CustomerChatWidget from "../../components/ai/CustomerChatWidget";

import {
  ArrowRight,
  Sparkles,
  Shirt,
  CalendarDays,
  Boxes,
  ChartNoAxesCombined,
  ShieldCheck,
  Heart,
  Star,
  BrainCircuit,
  Check,
  MoveUpRight,
  Bot,
  TrendingUp,
  MessageCircle,
  Zap,
  PackageCheck,
} from "lucide-react";

import { Link } from "react-router-dom";

function LandingPage() {
  const services = [
    {
      icon: Shirt,
      title: "Dress Collection",
      description:
        "Organize your entire dress collection with elegant and effortless management.",
      number: "01",
      label: "Collection",
    },
    {
      icon: CalendarDays,
      title: "Smart Reservations",
      description:
        "Manage customer bookings, rental dates, and reservations in one place.",
      number: "02",
      label: "Reservations",
    },
    {
      icon: Boxes,
      title: "Inventory Control",
      description:
        "Monitor stock levels, track availability, and keep everything organized.",
      number: "03",
      label: "Inventory",
    },
  ];

  const features = [
    "Intelligent inventory management",
    "AI-powered business insights",
    "Seamless reservation management",
    "Smart stock monitoring",
  ];

  const advantages = [
    {
      icon: ShieldCheck,
      title: "Organized Management",
      description:
        "Keep your dresses, customers, reservations, and inventory organized.",
      number: "01",
    },
    {
      icon: BrainCircuit,
      title: "AI Intelligence",
      description:
        "Make smarter business decisions with intelligent insights and assistance.",
      number: "02",
    },
    {
      icon: Heart,
      title: "Elegant Experience",
      description:
        "Enjoy a clean, modern, and easy-to-use business management experience.",
      number: "03",
    },
    {
      icon: Star,
      title: "Reliable Platform",
      description:
        "Manage your daily operations through one connected platform.",
      number: "04",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--background)] text-[var(--heading)] transition-colors duration-300">
      {/* ================= ANIMATION STYLES ================= */}
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(3deg); }
        }

        @keyframes pulseSoft {
          0%, 100% {
            opacity: 0.35;
            transform: scale(1);
          }
          50% {
            opacity: 0.65;
            transform: scale(1.08);
          }
        }

        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-25px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.92);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 15px rgba(165,182,157,0.05);
          }
          50% {
            box-shadow: 0 0 35px rgba(165,182,157,0.22);
          }
        }

        .animate-fade-up {
          animation: fadeUp 0.9s ease-out both;
        }

        .animate-fade-in {
          animation: fadeIn 1.2s ease-out both;
        }

        .animate-float {
          animation: float 5s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: floatSlow 7s ease-in-out infinite;
        }

        .animate-pulse-soft {
          animation: pulseSoft 5s ease-in-out infinite;
        }

        .animate-slide-in {
          animation: slideIn 0.8s ease-out both;
        }

        .animate-scale-in {
          animation: scaleIn 0.8s ease-out both;
        }

        .animate-rotate-slow {
          animation: rotateSlow 25s linear infinite;
        }

        .animate-glow {
          animation: glow 4s ease-in-out infinite;
        }

        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-400 { animation-delay: 400ms; }
        .delay-500 { animation-delay: 500ms; }
        .delay-600 { animation-delay: 600ms; }
        .delay-700 { animation-delay: 700ms; }
        .delay-800 { animation-delay: 800ms; }

        .luxury-card {
          position: relative;
          isolation: isolate;
        }

        .luxury-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: linear-gradient(
            120deg,
            transparent 20%,
            rgba(165,182,157,0.12) 50%,
            transparent 80%
          );
          background-size: 200% 100%;
          opacity: 0;
          transition: opacity 0.5s ease;
          z-index: -1;
        }

        .luxury-card:hover::before {
          opacity: 1;
          animation: shimmer 2s linear infinite;
        }

        .luxury-line {
          width: 35px;
          height: 1px;
          background: var(--champagne);
          transition: width 0.4s ease;
        }

        .group:hover .luxury-line {
          width: 65px;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <Navbar />

      <main>
        {/* ================= HERO SECTION ================= */}
        {/* HERO SECTION PRESERVED EXACTLY AS PROVIDED */}

        <section className="relative overflow-hidden px-6 pb-24 pt-20 lg:px-16 lg:pb-32 lg:pt-28">
          {/* Background Decorations */}
          <div className="animate-pulse-soft pointer-events-none absolute right-[-100px] top-[-100px] h-[420px] w-[420px] rounded-full bg-[var(--light-beige)] opacity-60 blur-3xl" />

          <div className="animate-float-slow pointer-events-none absolute bottom-0 left-[-100px] h-[300px] w-[300px] rounded-full bg-[var(--soft-gold)] opacity-30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
              {/* Hero Content */}
              <div className="animate-fade-up">
                <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
                  <Sparkles size={15} className="text-[var(--champagne)]" />

                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
                    Smart Fashion Management
                  </span>
                </div>

                <h1 className="max-w-3xl text-5xl font-light leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl">
                  Elegance in
                  <span className="block font-serif italic text-[var(--primary)]">
                    Every Detail.
                  </span>
                </h1>

                <p className="mt-8 max-w-xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
                  Manage your fashion rental business with elegance, simplicity,
                  and intelligent technology.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    to="/login"
                    className="group inline-flex items-center gap-3 rounded-full bg-[var(--primary)] px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--primary-hover)] hover:shadow-lg"
                  >
                    Explore SmartStock
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  <a
                    href="#about"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-7 py-4 text-sm font-medium text-[var(--primary)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--surface)]"
                  >
                    Discover More
                  </a>
                </div>

                {/* Mini Stats */}
                <div className="mt-16 grid max-w-lg grid-cols-3 border-t border-[var(--border)] pt-8">
                  <div>
                    <p className="text-2xl font-light text-[var(--primary)]">
                      Smart
                    </p>
                    <p className="mt-2 text-xs text-[var(--text-secondary)]">
                      Management
                    </p>
                  </div>

                  <div className="border-l border-[var(--border)] pl-6">
                    <p className="text-2xl font-light text-[var(--primary)]">
                      AI
                    </p>
                    <p className="mt-2 text-xs text-[var(--text-secondary)]">
                      Intelligence
                    </p>
                  </div>

                  <div className="border-l border-[var(--border)] pl-6">
                    <p className="text-2xl font-light text-[var(--primary)]">
                      360°
                    </p>
                    <p className="mt-2 text-xs text-[var(--text-secondary)]">
                      Business View
                    </p>
                  </div>
                </div>
              </div>

              {/* Luxury Visual */}
              <div className="animate-fade-in relative mx-auto w-full max-w-md delay-300">
                <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-t-[220px] rounded-b-[24px] border border-[var(--border)] bg-[var(--light-beige)]">
                  <div className="animate-float-slow absolute inset-5 rounded-t-[200px] rounded-b-[18px] border border-[var(--champagne)]" />

                  <div className="relative flex flex-col items-center justify-center px-8 text-center">
                    <div className="animate-float mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[var(--champagne)] bg-[var(--background)]">
                      <BrainCircuit
                        size={34}
                        strokeWidth={1.2}
                        className="text-[var(--primary)]"
                      />
                    </div>

                    <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[var(--primary)]">
                      SmartStock AI
                    </p>

                    <h2 className="mt-5 font-serif text-4xl italic leading-tight text-[var(--primary)]">
                      Where Fashion
                      <br />
                      Meets Intelligence
                    </h2>

                    <div className="my-8 h-px w-16 bg-[var(--champagne)]" />

                    <p className="max-w-xs text-sm leading-7 text-[var(--text-secondary)]">
                      Elegant tools for smarter business management.
                    </p>
                  </div>

                  <div className="animate-float absolute bottom-8 right-8 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary)] text-white">
                    <Sparkles size={19} />
                  </div>
                </div>

                {/* Floating AI Card */}
                <div className="animate-float absolute -left-8 bottom-16 hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)] sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--light-beige)]">
                      <ChartNoAxesCombined
                        size={20}
                        className="text-[var(--primary)]"
                      />
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[var(--primary)]">
                        AI Business Insights
                      </p>
                      <p className="mt-1 text-[10px] text-[var(--text-secondary)]">
                        Smarter decisions
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Label */}
                <div className="animate-float-slow absolute -right-5 top-14 hidden rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 shadow-[var(--shadow)] sm:block">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-[var(--champagne)]" />

                    <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--primary)]">
                      Designed for Excellence
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SERVICES SECTION ================= */}

        <section
          id="services"
          className="relative overflow-hidden px-6 py-24 lg:px-16 lg:py-32"
        >
          <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[var(--light-beige)] opacity-30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div className="animate-fade-up">
                <div className="mb-5 flex items-center gap-3">
                  <div className="luxury-line" />

                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--champagne)]">
                    What We Offer
                  </p>
                </div>

                <h2 className="max-w-xl text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
                  Everything your business needs,
                  <span className="block font-serif italic text-[var(--primary)]">
                    beautifully connected.
                  </span>
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-8 text-[var(--text-secondary)]">
                From dress collections to inventory and reservations, manage
                your fashion rental business with one elegant platform.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.number}
                    className="luxury-card animate-fade-up group relative overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-8 transition-all duration-500 hover:-translate-y-3 hover:border-[var(--champagne)] hover:shadow-xl lg:p-9"
                    style={{ animationDelay: `${index * 180}ms` }}
                  >
                    <div className="absolute right-7 top-7 font-serif text-5xl text-[var(--light-beige)] transition-all duration-500 group-hover:scale-110 group-hover:text-[var(--soft-gold)]">
                      {service.number}
                    </div>

                    <div className="relative mb-12 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--light-beige)] text-[var(--primary)] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[var(--primary)] group-hover:text-white">
                      <Icon size={27} strokeWidth={1.4} />
                    </div>

                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--champagne)]">
                      {service.label}
                    </p>

                    <h3 className="text-2xl font-light text-[var(--heading)] transition-colors duration-300 group-hover:text-[var(--primary)]">
                      {service.title}
                    </h3>

                    <p className="mt-5 min-h-[72px] text-sm leading-7 text-[var(--text-secondary)]">
                      {service.description}
                    </p>

                    <div className="mt-8 flex items-center justify-between border-t border-[var(--border)] pt-6">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
                        Explore Solution
                      </span>

                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--primary)] transition-all duration-300 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white">
                        <MoveUpRight size={18} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="animate-fade-up mt-12 flex flex-wrap items-center justify-center gap-3 text-center">
              <Sparkles size={16} className="text-[var(--champagne)]" />

              <p className="text-xs tracking-wide text-[var(--text-secondary)]">
                One platform. Multiple solutions. Smarter management.
              </p>
            </div>
          </div>
        </section>

        {/* ================= AI ASSISTANT SECTION ================= */}

        <section
          id="ai"
          className="relative overflow-hidden px-6 pb-28 pt-12 lg:px-16 lg:pb-36"
        >
          <div className="mx-auto max-w-7xl">
            <div className="animate-fade-up mb-12 text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2">
                <Sparkles size={14} className="text-[var(--champagne)]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
                  Meet Your Smart Assistant
                </span>
              </div>

              <h2 className="text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
                Meet your new
                <span className="block font-serif italic text-[var(--primary)]">
                  AI Assistant.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[var(--text-secondary)]">
                More than a management tool. Your intelligent assistant helps
                you understand your business and make better decisions.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[32px] bg-[#3F5345] px-8 py-14 shadow-2xl sm:px-14 lg:px-20 lg:py-20">
              {/* Decorative Circles */}
              <div className="animate-rotate-slow pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-white/10" />

              <div className="pointer-events-none absolute -right-16 -top-16 h-[290px] w-[290px] rounded-full border border-white/10" />

              <div className="animate-pulse-soft pointer-events-none absolute bottom-[-150px] left-[-100px] h-[350px] w-[350px] rounded-full bg-white/10 blur-3xl" />

              <div className="relative grid items-center gap-16 lg:grid-cols-2">
                {/* AI Content */}

                <div className="animate-slide-in">
                  <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[var(--soft-gold)] shadow-lg">
                    <Bot size={32} strokeWidth={1.3} />
                  </div>

                  <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--soft-gold)]">
                    SmartStock AI Assistant
                  </p>

                  <h2 className="max-w-xl text-4xl font-light leading-tight text-white sm:text-5xl">
                    Intelligence that
                    <span className="block font-serif italic text-[var(--soft-gold)]">
                      elevates your business.
                    </span>
                  </h2>

                  <p className="mt-7 max-w-lg text-sm leading-8 text-white/65">
                    Your AI Assistant brings business intelligence closer to
                    you. Explore insights, understand inventory activity, and
                    discover smarter ways to manage your operations.
                  </p>

                  <Link
                    to="/login"
                    className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[var(--background)] px-7 py-4 text-sm font-medium text-[var(--primary)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    Explore AI Assistant
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>

                {/* AI Assistant Preview */}

                <div className="animate-scale-in relative delay-300">
                  <div className="animate-glow relative overflow-hidden rounded-[26px] border border-white/15 bg-[#f8f8f3] p-6 shadow-2xl sm:p-8">
                    {/* Preview Header */}

                    <div className="flex items-center justify-between border-b border-[#e3e6df] pb-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#3F5345] text-white">
                          <BrainCircuit size={24} />
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold text-[#252d27]">
                            AI Assistant
                          </h3>

                          <div className="mt-1 flex items-center gap-2">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-[#7b9a70]" />

                            <span className="text-[10px] text-[#849083]">
                              Intelligent Assistance
                            </span>
                          </div>
                        </div>
                      </div>

                      <Sparkles size={20} className="text-[#a5b69d]" />
                    </div>

                    {/* Assistant Message */}

                    <div className="mt-7 rounded-2xl rounded-tl-none bg-[#edf0e9] p-5">
                      <div className="mb-3 flex items-center gap-2">
                        <Bot size={16} className="text-[#526a55]" />

                        <span className="text-[10px] font-semibold text-[#526a55]">
                          SmartStock Assistant
                        </span>
                      </div>

                      <p className="text-sm leading-7 text-[#536052]">
                        Welcome to SmartStock! I'm here to help you understand
                        your business activities and explore intelligent
                        insights.
                      </p>
                    </div>

                    {/* Feature Cards */}

                    <div className="mt-6 space-y-3">
                      {[
                        {
                          icon: PackageCheck,
                          title: "Inventory Insights",
                          text: "Understand your stock activity.",
                        },
                        {
                          icon: TrendingUp,
                          title: "Business Analytics",
                          text: "Explore business performance.",
                        },
                        {
                          icon: MessageCircle,
                          title: "Smart Assistance",
                          text: "Get help with business information.",
                        },
                      ].map((item, index) => {
                        const Icon = item.icon;

                        return (
                          <div
                            key={item.title}
                            className="animate-fade-up group flex items-center gap-4 rounded-xl border border-[#e3e6df] bg-white p-4 transition-all duration-300 hover:-translate-x-1 hover:border-[#a5b69d] hover:shadow-md"
                            style={{ animationDelay: `${index * 180}ms` }}
                          >
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf0e9] text-[#526a55] transition-all duration-300 group-hover:bg-[#3F5345] group-hover:text-white">
                              <Icon size={20} />
                            </div>

                            <div>
                              <h4 className="text-xs font-semibold text-[#303b32]">
                                {item.title}
                              </h4>

                              <p className="mt-1 text-[10px] text-[#899287]">
                                {item.text}
                              </p>
                            </div>

                            <ArrowRight
                              size={15}
                              className="ml-auto text-[#a5b69d] transition-transform duration-300 group-hover:translate-x-1"
                            />
                          </div>
                        );
                      })}
                    </div>

                    {/* Preview Footer */}

                    <div className="mt-6 flex items-center gap-2 border-t border-[#e3e6df] pt-5">
                      <Zap size={14} className="text-[#9ba98f]" />

                      <span className="text-[10px] text-[#899287]">
                        Powered by SmartStock Intelligence
                      </span>
                    </div>
                  </div>

                  {/* Floating Decoration */}

                  <div className="animate-float absolute -right-5 -top-7 hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-[#526a55] text-white shadow-xl sm:flex">
                    <Sparkles size={23} />
                  </div>

                  <div className="animate-float-slow absolute -bottom-6 -left-5 hidden h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-[#71836d] text-white shadow-xl sm:flex">
                    <BrainCircuit size={21} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT SECTION ================= */}

        <section
          id="about"
          className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] px-6 py-24 lg:px-16 lg:py-32"
        >
          <div className="pointer-events-none absolute right-[-100px] top-[-100px] h-[350px] w-[350px] rounded-full bg-[var(--light-beige)] opacity-30 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
            {/* About Content */}

            <div className="animate-slide-in">
              <div className="mb-5 flex items-center gap-3">
                <div className="luxury-line" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--champagne)]">
                  Our Philosophy
                </p>
              </div>

              <h2 className="text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
                Beautifully simple.
                <span className="block font-serif italic text-[var(--primary)]">
                  Thoughtfully smart.
                </span>
              </h2>

              <p className="mt-8 max-w-lg text-sm leading-8 text-[var(--text-secondary)]">
                SmartStock AI brings elegance and intelligent technology
                together to simplify fashion rental management. From managing
                dresses and inventory to understanding your business through
                AI-powered assistance, everything comes together in one place.
              </p>

              <div className="mt-10 flex items-center gap-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--champagne)] text-[var(--primary)]">
                  <Sparkles size={21} />
                </div>

                <div>
                  <p className="text-sm font-medium text-[var(--heading)]">
                    Designed with purpose.
                  </p>

                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Built for smarter fashion management.
                  </p>
                </div>
              </div>
            </div>

            {/* About Cards */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {advantages.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className="luxury-card animate-fade-up group rounded-[22px] border border-[var(--border)] bg-[var(--background)] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--champagne)] hover:shadow-xl"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="mb-7 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[var(--primary)] group-hover:text-white">
                        <Icon size={23} strokeWidth={1.4} />
                      </div>

                      <span className="font-serif text-xl text-[var(--champagne)]">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="text-base font-medium text-[var(--heading)] transition-colors duration-300 group-hover:text-[var(--primary)]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-7 text-[var(--text-secondary)]">
                      {item.description}
                    </p>

                    <div className="mt-6 luxury-line" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= WHY CHOOSE US ================= */}

        <section className="relative overflow-hidden px-6 py-24 lg:px-16 lg:py-32">
          <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[var(--light-beige)] opacity-30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="animate-fade-up text-center">
              <div className="mb-5 flex items-center justify-center gap-3">
                <div className="luxury-line" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--champagne)]">
                  The SmartStock Difference
                </p>

                <div className="luxury-line" />
              </div>

              <h2 className="text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
                Everything in
                <span className="block font-serif italic text-[var(--primary)]">
                  perfect harmony.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[var(--text-secondary)]">
                A complete business management experience, thoughtfully designed
                to bring simplicity, organization, and intelligence into your
                daily work.
              </p>
            </div>

            {/* Feature List */}

            <div className="animate-scale-in mx-auto mt-16 max-w-3xl rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-7 shadow-sm transition-all duration-500 hover:shadow-xl sm:p-12">
              <div className="mb-9 flex items-center gap-4 border-b border-[var(--border)] pb-7">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--light-beige)] text-[var(--primary)]">
                  <ChartNoAxesCombined size={26} strokeWidth={1.4} />
                </div>

                <div>
                  <h3 className="text-lg font-medium text-[var(--heading)]">
                    A smarter way to manage
                  </h3>

                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Everything connected in one platform.
                  </p>
                </div>

                <Sparkles
                  className="ml-auto text-[var(--champagne)]"
                  size={22}
                />
              </div>

              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div
                    key={feature}
                    className="group flex items-center gap-4 transition-all duration-300 hover:translate-x-2"
                    style={{
                      animation: "fadeUp 0.8s ease-out both",
                      animationDelay: `${index * 150}ms`,
                    }}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)] transition-all duration-300 group-hover:bg-[var(--primary)] group-hover:text-white">
                      <span className="text-xs font-semibold">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-[var(--heading)]">
                      {feature}
                    </p>

                    <Check
                      size={18}
                      className="ml-auto text-[var(--champagne)] transition-transform duration-300 group-hover:scale-125"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Highlight */}

            <div className="animate-fade-up mt-12 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--light-beige)] text-[var(--primary)]">
                <Zap size={19} />
              </div>

              <p className="text-xs leading-6 text-[var(--text-secondary)]">
                Simplicity in management. Intelligence in every decision.
              </p>
            </div>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}

        <section className="px-6 pb-24 lg:px-16 lg:pb-32">
          <div className="mx-auto max-w-7xl">
            <div className="animate-glow relative overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--light-beige)] px-8 py-20 text-center sm:px-16 lg:py-28">
              {/* Decorative Circles */}

              <div className="animate-rotate-slow pointer-events-none absolute -left-32 -top-32 h-[350px] w-[350px] rounded-full border border-[var(--champagne)] opacity-50" />

              <div className="animate-float-slow pointer-events-none absolute bottom-[-120px] right-[-100px] h-[350px] w-[350px] rounded-full border border-[var(--champagne)] opacity-50" />

              <div className="animate-pulse-soft pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-3xl" />

              <div className="animate-fade-up relative">
                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--champagne)] bg-[var(--surface)] px-5 py-2">
                  <Sparkles size={14} className="text-[var(--primary)]" />

                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
                    Your Business, Refined
                  </span>
                </div>

                <h2 className="mx-auto max-w-3xl text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
                  Ready for
                  <span className="block font-serif italic text-[var(--primary)]">
                    a smarter way?
                  </span>
                </h2>

                <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-[var(--text-secondary)]">
                  Bring elegance, organization, and intelligent technology into
                  your fashion rental business with SmartStock AI.
                </p>

                <Link
                  to="/login"
                  className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[var(--primary)] px-9 py-4 text-sm font-medium text-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:bg-[var(--primary-hover)] hover:shadow-2xl"
                >
                  Get Started
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-2"
                  />
                </Link>

                <div className="mt-8 flex items-center justify-center gap-3">
                  <div className="h-px w-10 bg-[var(--champagne)]" />

                  <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[var(--primary)]">
                    SmartStock AI
                  </p>

                  <div className="h-px w-10 bg-[var(--champagne)]" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <CustomerChatWidget />
    </div>
  );
}

export default LandingPage;
