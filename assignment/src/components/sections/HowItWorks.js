import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/content";

export default function HowItWorks() {
  return (
    <section id="howItWorks" className="py-20">
      <Container className="flex flex-col items-center gap-10">
        <SectionHeading
          title={
            <>
              How We <span className="text-blue-600">Deliver Results</span> That Matter?
            </>
          }
          subtitle={
            <>
              A Structured Three-Step Approach to{" "}
              <span className="text-blue-600">Skill Development</span>
            </>
          }
        />

        <div className="flex flex-wrap justify-center gap-8 px-4">
          {processSteps.map(({ icon: Icon, title, description }, i) => (
            <div
              key={title}
              className="relative flex w-full max-w-[18rem] flex-col items-center rounded-xl border border-blue-300 bg-blue-50 p-6 text-center shadow-lg"
            >
              <div className="absolute left-[-8px] top-1/2 h-24 w-2 -translate-y-1/2 rounded-lg bg-blue-600 sm:h-36" />
              <div className="absolute right-[-8px] top-1/2 h-24 w-2 -translate-y-1/2 rounded-lg bg-blue-600 sm:h-36" />
              <span className="absolute left-[10px] top-6 flex size-6 items-center justify-center rounded-full border-2 border-blue-300 bg-white text-xs font-bold text-slate-700">
                {i + 1}
              </span>
              <span className="flex size-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-md">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 max-w-[18rem] text-sm text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
