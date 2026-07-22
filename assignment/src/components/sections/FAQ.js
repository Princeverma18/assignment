"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { useEnquireModal } from "@/components/enquire/EnquireModal";
import { faqCategories, faqs } from "@/lib/content";

export default function FAQ() {
  const openEnquireModal = useEnquireModal();
  const [activeCategory, setActiveCategory] = useState(faqCategories[0]);
  const [openQuestion, setOpenQuestion] = useState(null);

  const visibleFaqs = faqs.filter((faq) => faq.category === activeCategory);

  function selectCategory(category) {
    setActiveCategory(category);
    setOpenQuestion(null);
  }

  return (
    <section id="faqs" className="bg-slate-50 py-20">
      <Container className="flex flex-col gap-8 md:gap-12">
        <h2 className="text-2xl font-bold leading-tight text-slate-900 md:text-4xl">
          Frequently Asked <span className="text-blue-600">Questions</span>
        </h2>

        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
          <div className="flex flex-row gap-3 lg:flex-col">
            {faqCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => selectCategory(category)}
                className={`flex-1 rounded-md px-4 py-4 text-center text-sm font-semibold transition-colors lg:flex-none lg:text-lg ${
                  activeCategory === category
                    ? "bg-white text-blue-600 shadow-lg"
                    : "border-2 border-slate-300 text-slate-500"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {visibleFaqs.map((faq, i) => {
              const isOpen = openQuestion === i;
              return (
                <div key={faq.question} className="rounded-md bg-white shadow-md">
                  <button
                    type="button"
                    onClick={() => setOpenQuestion(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold text-slate-900 sm:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`size-5 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-4 text-sm text-slate-600">{faq.answer}</p>
                  )}
                </div>
              );
            })}

            <div className="flex justify-center pt-4 lg:justify-start">
              <Button onClick={openEnquireModal}>Enquire Now</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
