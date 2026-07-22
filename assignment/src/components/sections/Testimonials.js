"use client";

import { useRef, useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/content";

const DOT_COUNT = testimonials.length - 1;

export default function Testimonials() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  function goTo(index) {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    track.scrollTo({ left: (index / (DOT_COUNT - 1)) * max, behavior: "smooth" });
    setActive(index);
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const ratio = max === 0 ? 0 : track.scrollLeft / max;
    setActive(Math.round(ratio * (DOT_COUNT - 1)));
  }

  return (
    <section id="testimonials" className="py-20">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading
          title={
            <>
              Testimonials from <span className="text-blue-600">Our Partners</span>
            </>
          }
          subtitle={
            <>
              What <span className="text-blue-600">Our Clients</span> Are Saying
            </>
          }
        />

        <div className="w-full">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex w-full snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.company}
                className="flex min-h-[250px] w-full shrink-0 snap-start flex-col gap-4 rounded-xl border border-slate-300 bg-white p-6 sm:w-[calc(50%-12px)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={testimonial.logo}
                  alt={testimonial.company}
                  className="h-14 w-14 object-contain"
                />
                <p className="text-base font-light leading-relaxed text-slate-600">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: DOT_COUNT }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => goTo(i)}
                className={`size-2.5 rounded-full transition-colors ${
                  active === i ? "bg-blue-600" : "bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
