import Image from "next/image";
import Container from "@/components/ui/Container";
import { audiences } from "@/lib/content";

export default function WhoShouldJoin() {
  return (
    <section className="py-20">
      <Container>
        <div className="flex flex-col gap-10 rounded-3xl bg-blue-600 px-6 py-12 sm:px-12 sm:py-16 md:flex-row md:justify-between">
          <div className="flex flex-col justify-between md:w-1/2">
            <div>
              <span className="text-lg font-medium text-white sm:text-xl">
                Who Should Join?
              </span>
              <h2 className="mt-2 max-w-md text-2xl font-semibold capitalize leading-tight text-white md:text-4xl">
                Strategic Skill Enhancement
              </h2>
            </div>
            <Image
              src="/images/who-should-join.png"
              alt="Two professionals reviewing enterprise training on a laptop and tablet"
              width={1241}
              height={1004}
              className="mt-8 hidden w-[300px] md:block"
            />
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:w-1/2">
            {audiences.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4 sm:flex-col sm:gap-2">
                <Icon className="size-10 shrink-0 text-white sm:size-12" strokeWidth={1.5} />
                <div>
                  <h3 className="text-base font-semibold text-white sm:text-xl">{title}</h3>
                  <p className="mt-1 text-sm text-blue-100">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
