import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const partners = [
  { name: "Reliance Industries", src: "/images/rel.png" },
  { name: "HCLTech", src: "/images/hcl.png" },
  { name: "IBM", src: "/images/ibm.png" },
  { name: "CRIF", src: "/images/crif.png" },
  { name: "ADP", src: "/images/adp.svg" },
  { name: "Bayer", src: "/images/bayer.svg" },
];

export default function Partners() {
  return (
    <section id="clients" className="py-20">
      <Container className="flex flex-col items-center gap-10">
        <SectionHeading
          title={
            <>
              Our Proven <span className="text-blue-600">Partnerships</span>
            </>
          }
          subtitle={
            <>
              Successful Collaborations With the{" "}
              <span className="text-blue-600">Industry&apos;s Best</span>
            </>
          }
        />

        <div className="grid w-full grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex h-20 items-center justify-center rounded-xl border border-slate-200 bg-white px-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={partner.src}
                alt={partner.name}
                className="max-h-10 w-auto max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
