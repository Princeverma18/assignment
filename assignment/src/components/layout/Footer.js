"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import SocialIcon from "@/components/ui/SocialIcon";
import { useEnquireModal } from "@/components/enquire/EnquireModal";

const socials = [
  { name: "facebook", label: "Facebook", href: "https://facebook.com/accredianlearn" },
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/accredianedu/" },
  { name: "twitter", label: "Twitter", href: "https://twitter.com/accredianedu" },
  { name: "instagram", label: "Instagram", href: "https://www.instagram.com/accredian_edu" },
  {
    name: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCE0L_4ADPU2iyKnDJ0xRzyA",
  },
];

const companyLinks = [
  { label: "About", href: "https://accredian.com/About" },
  { label: "Blog", href: "https://blog.accredian.com/" },
  { label: "Why Accredian", href: "https://accredian.com/whyaccredian" },
];

export default function Footer() {
  const openEnquireModal = useEnquireModal();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="py-14">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <Image src="/images/logo.webp" alt="Accredian" width={358} height={105} className="h-8 w-auto" />
            <div className="mt-4 flex gap-4">
              {socials.map(({ name, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-slate-700 hover:text-blue-600"
                >
                  <SocialIcon name={name} className="size-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <button
              type="button"
              onClick={openEnquireModal}
              className="rounded-lg bg-blue-600 px-6 py-2 text-lg font-normal text-white"
            >
              Enquire Now
            </button>
            <span className="text-sm text-slate-500">Speak with our Advisor</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 border-t border-slate-200 pt-10 sm:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Accredian</h3>
            <ul className="mt-3 space-y-2">
              {companyLinks.map(({ label, href }) => (
                <li key={label} className="text-sm text-slate-600">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-900">Contact Us</h3>
            <p className="mt-3 text-sm text-slate-600">
              Email us:{" "}
              <a href="mailto:enterprise@accredian.com" className="text-blue-600">
                enterprise@accredian.com
              </a>
            </p>
            <p className="mt-2 max-w-lg text-sm text-slate-600">
              Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram,
              Haryana
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Accredian A Brand of FullStack Education Pvt Ltd. All
          Rights Reserved
        </div>
      </Container>
    </footer>
  );
}
