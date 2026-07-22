"use client";

import { Headset, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { useEnquireModal } from "@/components/enquire/EnquireModal";

export default function CTABanner() {
  const openEnquireModal = useEnquireModal();

  return (
    <section className="pb-20">
      <Container>
        <div className="flex flex-col items-center gap-6 rounded-xl border border-blue-600 bg-blue-600 px-6 py-8 md:flex-row md:items-start md:justify-between md:px-12 md:py-16">
          <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:text-left">
            <span className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-slate-200/35 p-1">
              <span className="flex size-full items-center justify-center rounded-xl bg-white p-2">
                <Headset className="size-full text-blue-600" strokeWidth={1.5} />
              </span>
            </span>
            <div>
              <h3 className="text-xl font-semibold text-white md:text-3xl">
                Want to Learn More About Our Training Solutions?
              </h3>
              <p className="mt-2 hidden max-w-xl text-base font-medium text-neutral-100 sm:block md:text-lg">
                Get Expert Guidance for Your Team&apos;s Success!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={openEnquireModal}
            className="mt-4 flex w-full max-w-[200px] items-center justify-center gap-1 rounded-lg bg-white py-2 text-xl font-semibold text-blue-500 sm:px-4 sm:py-3"
          >
            Contact Us
            <ArrowRight className="size-5" />
          </button>
        </div>
      </Container>
    </section>
  );
}
