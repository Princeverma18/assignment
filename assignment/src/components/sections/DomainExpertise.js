import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { programs } from "@/lib/content";

export default function DomainExpertise() {
  return (
    <section id="domains" className="py-20">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading
          title={
            <>
              Our <span className="text-blue-600">Domain Expertise</span>
            </>
          }
          subtitle={
            <>
              <span className="text-blue-600">Specialized Programs</span> Designed to Fuel
              Innovation
            </>
          }
        />

        <div className="flex w-full flex-wrap justify-center gap-4">
          {programs.map(({ icon: Icon, title }) => (
            <div
              key={title}
              className="flex w-[45%] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-lg sm:w-[30%] sm:flex-col sm:gap-2 sm:p-6"
            >
              <Icon
                className="size-6 shrink-0 text-blue-600 sm:size-14"
                strokeWidth={1.5}
              />
              <h3 className="text-center text-sm font-semibold text-slate-900 sm:text-lg">
                {title}
              </h3>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
