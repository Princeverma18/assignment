import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function AccredianEdge() {
  return (
    <section id="accredianEdge" className="bg-slate-50 py-20">
      <Container className="flex flex-col items-center gap-10">
        <SectionHeading
          title={
            <>
              The <span className="text-blue-600">Accredian Edge</span>
            </>
          }
          subtitle={
            <>
              Key Aspects of <span className="text-blue-600">Our Strategic Training</span>
            </>
          }
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/edge-usp.svg"
          alt="The Accredian Edge: tailored solutions, expert guidance, innovative framework, advanced technology, diverse offerings, proven impact, flexible delivery"
          className="hidden w-full sm:block"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/edge-usp-mobile.svg"
          alt="The Accredian Edge: tailored solutions, expert guidance, innovative framework, advanced technology, diverse offerings, proven impact, flexible delivery"
          className="block w-full sm:hidden"
        />
      </Container>
    </section>
  );
}
