import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { stats } from "@/lib/content";

export default function Stats() {
  return (
    <section id="stats" className="py-20">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading
          title={
            <>
              Our <span className="text-blue-600">Track Record</span>
            </>
          }
          subtitle={
            <>
              The Numbers Behind <span className="text-blue-600">Our Success</span>
            </>
          }
        />

        <div className="grid w-full grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-4 px-6 py-6 text-center first:pt-0 sm:py-0"
            >
              <span className="inline-flex items-center justify-center rounded-full bg-blue-100 px-6 py-3 text-2xl font-semibold text-blue-600">
                {stat.value}
              </span>
              <p className="max-w-[220px] text-sm font-medium text-slate-700">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
