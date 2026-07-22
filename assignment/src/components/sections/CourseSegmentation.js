import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { courseSegments } from "@/lib/content";

const images = [
  { src: "/images/course-program.webp", width: 1000, height: 667 },
  { src: "/images/course-industry.webp", width: 1000, height: 667 },
  { src: "/images/course-topic.webp", width: 1000, height: 750 },
  { src: "/images/course-level.webp", width: 2000, height: 1334 },
];

export default function CourseSegmentation() {
  return (
    <section className="bg-slate-50 py-20">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading
          title={
            <>
              Tailored <span className="text-blue-600">Course Segmentation</span>
            </>
          }
          subtitle={
            <>
              Explore <span className="text-blue-600">Custom-Fit Courses</span> Designed to
              Address Every Professional Focus
            </>
          }
        />

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courseSegments.map((segment, i) => (
            <div
              key={segment.title}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <Image
                src={images[i].src}
                alt={segment.title}
                width={images[i].width}
                height={images[i].height}
                className="h-40 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-base font-semibold text-blue-600">{segment.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{segment.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
