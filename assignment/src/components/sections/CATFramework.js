import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function CATFramework() {
  return (
    <section
      id="cat"
      className="py-20"
      style={{
        background:
          "radial-gradient(ellipse 60% 100% at 50% 50%, var(--color-blue-50) 0%, #ffffff 100%)",
      }}
    >
      <Container className="flex flex-col items-center gap-10">
        <SectionHeading
          title={
            <>
              The <span className="text-blue-600">CAT Framework</span>
            </>
          }
          subtitle={
            <>
              Our Proven Approach to <span className="text-blue-600">Learning Excellence</span>
            </>
          }
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/cat-framework.svg"
          alt="The CAT Framework: Concept, Application, Tools"
          className="w-full max-w-4xl"
        />
      </Container>
    </section>
  );
}
