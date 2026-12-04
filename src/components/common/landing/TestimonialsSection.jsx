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
    <div className="flex items-center gap-1 text-[#C5963D]">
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

  return (
    <section id="testimonials" className="w-full bg-[#FAF8F3] py-14 sm:py-16">
      {/* Main Container */}
      <div
        style={{
          width: "100%",
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 65px)",
          boxSizing: "border-box",
          marginBottom: "3rem",
        }}
      >
        {/* Heading */}
        <div
          className=" px-5 text-center"
          style={{ paddingTop: "3rem", marginBottom: "1rem" }}
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#C5963D] sm:w-16" />

            <h2 className="font-serif text-2xl font-bold text-[#292521]">
              Our Happy Customers
            </h2>

            <span className="h-px w-12 bg-[#C5963D] sm:w-16" />
          </div>

          <p className="mt-2 text-xs text-[#8C8983]">
            Hear what our customers say about their experience with our
            boutique.
          </p>
        </div>
        {/* Cards Wrapper */}
        <div
          style={{
            position: "relative",
            width: "100%",
            padding: "0 45px",
            boxSizing: "border-box",
          }}
        >
          {/* Previous Button */}
          <button
            onClick={previousSlide}
            aria-label="Previous testimonials"
            className="absolute left-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8DFD2] bg-white text-[#6D6255] shadow-sm transition duration-300 hover:border-[#C5963D] hover:bg-[#C5963D] hover:text-white"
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
            className="flex flex-wrap justify-center gap-4 animate-fade-in"
            style={{
              width: "100%",
            }}
          >
            {displayedTestimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="flex min-h-[125px] flex-1 items-center rounded-[20px] border border-[#EDE3D7] bg-[#FDF9F5] shadow-[0_3px_12px_rgba(90,70,45,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B36A] hover:bg-white hover:shadow-[0_8px_22px_rgba(90,70,45,0.09)]"
                style={{
                  flexBasis: "280px",
                  maxWidth: "420px",
                  minWidth: "0",
                  padding: "18px 22px",
                  gap: "16px",
                  boxSizing: "border-box",
                }}
              >
                {/* Customer Image */}
                <div className="h-[70px] w-[70px] flex-none overflow-hidden rounded-full border border-[#E8DCCB]">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Customer Content */}
                <div className="min-w-0 flex-1">
                  {/* Review */}
                  <p className="mb-2 text-[13px] leading-[1.7] text-[#45413C]">
                    "{testimonial.text}"
                  </p>

                  {/* Customer Name */}
                  <h3 className="mb-1 text-sm font-semibold text-[#292521]">
                    {testimonial.name}
                  </h3>

                  {/* Rating */}
                  <StarRating />
                </div>
              </div>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            aria-label="Next testimonials"
            className="absolute right-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8DFD2] bg-white text-[#6D6255] shadow-sm transition duration-300 hover:border-[#C5963D] hover:bg-[#C5963D] hover:text-white"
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
        <div
          className="mt-7 flex items-center justify-center gap-2"
          style={{ marginTop: "1.75rem" }}
        >
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "w-7 bg-[#C5963D]"
                  : "w-2 bg-[#D8CBB5] hover:bg-[#B88A3B]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
