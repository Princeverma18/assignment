"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { useEnquireModal } from "@/components/enquire/EnquireModal";

const checks = ["Tailored Solutions", "Industry Insights", "Expert Guidance"];

export default function Hero() {
  const openEnquireModal = useEnquireModal();

  return (
    <section id="home" className="pt-10 sm:pt-14">
      <Container>
        <div className="grid items-center gap-10 rounded-3xl bg-blue-50 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Next-Gen <span className="text-blue-600">Expertise</span> For Your{" "}
              <span className="text-blue-600">Enterprise</span>
            </h1>
            <p className="max-w-md text-lg text-slate-600">
              Cultivate high-performance teams through expert-led corporate learning
              programs.
            </p>

            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {checks.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="size-4 text-green-600" />
                  {item}
                </li>
              ))}
            </ul>

            <div>
              <Button onClick={openEnquireModal} withIcon>
                Enquire Now
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <Image
              src="/images/hero.webp"
              alt="Two enterprise learning professionals reviewing a course on a laptop"
              width={2387}
              height={1931}
              priority
              className="h-auto w-full max-w-md lg:max-w-lg"
            />

            <div className="absolute bottom-2 left-0 rounded-2xl bg-white p-4 shadow-lg shadow-blue-900/10 sm:bottom-6">
              <p className="text-xs text-slate-500">Trusted by</p>
              <p className="text-sm font-bold text-slate-900">200+ enterprise teams</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
