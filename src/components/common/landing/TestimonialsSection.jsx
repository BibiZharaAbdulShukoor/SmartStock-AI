import React, { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Happy Customer",
    text: "I found the most beautiful dress for my special occasion. The quality was amazing!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Emily Carter",
    role: "Happy Customer",
    text: "The collection is absolutely stunning! I loved how easy it was to find my perfect dress.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Sophia Williams",
    role: "Happy Customer",
    text: "Excellent customer service and beautiful dresses. Everything was perfect!",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

function StarRating() {
  return (
    <div
      className="flex items-center gap-1"
      style={{ color: "var(--primary)" }}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-4 w-4"
        >
          <path d="M12 2.8 14.8 8.5l6.3.9-4.5 4.4 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.5-4.4 6.3-.9L12 2.8Z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const previousSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  const displayedTestimonials = [
    ...testimonials.slice(currentIndex),
    ...testimonials.slice(0, currentIndex),
  ];

  const arrowStyle = {
    borderColor: "var(--border)",
    backgroundColor: "var(--surface)",
    color: "var(--heading)",
  };

  return (
    <section
      id="testimonials"
      className="w-full py-14 transition-colors duration-300 sm:py-16"
      style={{
        backgroundColor: "var(--background)",
      }}
    >
      <style>
        {`
          .testimonials-container {
            width: 100%;
            max-width: 1400px;
            margin: 0 auto;
            padding: 0 clamp(20px, 5vw, 65px);
            box-sizing: border-box;
            margin-bottom: 0.5rem;
          }

          .testimonials-heading {
            padding-top: 3rem;
            margin-bottom: 1rem;
          }

          .testimonials-wrapper {
            position: relative;
            width: 100%;
            padding: 0 45px;
            box-sizing: border-box;
          }

          .testimonials-cards {
            width: 100%;
          }

          .testimonial-card {
            flex-basis: 280px;
            max-width: 420px;
            min-width: 0;
            padding: 18px 22px;
            gap: 16px;
            box-sizing: border-box;
          }

          .testimonials-dots {
            margin-top: 1.75rem;
          }
        `}
      </style>

      {/* Main Container */}
      <div className="testimonials-container">
        {/* Heading */}
        <div className="testimonials-heading px-5 text-center">
          <div className="flex items-center justify-center gap-3">
            <span
              className="h-px w-12 sm:w-16"
              style={{ backgroundColor: "var(--primary)" }}
            />

            <h2
              className="font-serif text-2xl font-bold"
              style={{ color: "var(--heading)" }}
            >
              Our Happy Customers
            </h2>

            <span
              className="h-px w-12 sm:w-16"
              style={{ backgroundColor: "var(--primary)" }}
            />
          </div>

          <p
            className="mt-2 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            Hear what our customers say about their experience with our
            boutique.
          </p>
        </div>

        {/* Cards Wrapper */}
        <div className="testimonials-wrapper">
          {/* Previous Button */}
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous testimonials"
            className="absolute left-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border shadow-sm transition duration-300 hover:scale-105"
            style={arrowStyle}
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
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Testimonial Cards */}
          <div
            key={currentIndex}
            className="testimonials-cards mt-8 flex animate-fade-in flex-wrap justify-center gap-4"
          >
            {displayedTestimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="testimonial-card flex min-h-[125px] flex-1 items-center rounded-[20px] border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--champagne)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
              >
                {/* Customer Image */}
                <div
                  className="h-[70px] w-[70px] flex-none overflow-hidden rounded-full border"
                  style={{ borderColor: "var(--border)" }}
                >
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Customer Content */}
                <div className="min-w-0 flex-1">
                  <p
                    className="mb-2 text-[13px] leading-[1.7]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    "{testimonial.text}"
                  </p>

                  <h3
                    className="mb-1 text-sm font-semibold"
                    style={{ color: "var(--heading)" }}
                  >
                    {testimonial.name}
                  </h3>

                  <StarRating />
                </div>
              </div>
            ))}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next testimonials"
            className="absolute right-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border shadow-sm transition duration-300 hover:scale-105"
            style={arrowStyle}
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
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Slider Dots */}
        <div className="testimonials-dots flex items-center justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: currentIndex === index ? "28px" : "8px",
                backgroundColor:
                  currentIndex === index
                    ? "var(--primary)"
                    : "var(--soft-gold)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
