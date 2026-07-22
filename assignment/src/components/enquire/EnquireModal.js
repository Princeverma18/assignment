"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronDown, Loader2, CheckCircle2 } from "lucide-react";
import { programs } from "@/lib/content";

const EnquireModalContext = createContext(() => {});

export function useEnquireModal() {
  return useContext(EnquireModalContext);
}

const deliveryModes = ["Online", "Offline", "Blended"];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  domain: "",
  candidates: "",
  deliveryMode: "",
  location: "",
};

export function EnquireModalProvider({ children }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <EnquireModalContext.Provider value={() => setOpen(true)}>
      {children}
      {open && <EnquireModal onClose={() => setOpen(false)} />}
    </EnquireModalContext.Provider>
  );
}

function EnquireModal({ onClose }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [error, setError] = useState("");

  function updateField(field) {
    return (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-2xl sm:grid-cols-2"
      >
        <div className="relative hidden sm:block">
          <Image
            src="/images/enquire-modal.webp"
            alt="Enterprise learning consultation"
            fill
            sizes="(min-width: 640px) 50vw, 0px"
            className="object-cover"
          />
        </div>

        <div className="relative flex max-h-[90vh] flex-col overflow-y-auto p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-6 top-6 text-slate-500 hover:text-slate-900"
          >
            <X className="size-6" />
          </button>

          {status === "success" ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 py-10 text-center">
              <CheckCircle2 className="size-12 text-green-600" />
              <h3 className="text-xl font-bold text-slate-900">Enquiry received!</h3>
              <p className="text-sm text-slate-600">
                Thanks for reaching out — our team will get back to you within two
                business days.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 text-sm font-semibold text-blue-600 hover:underline"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-slate-900">Enquire Now</h2>

              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={updateField("name")}
                  placeholder="Enter Name"
                  className="field-input"
                />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={updateField("email")}
                  placeholder="Enter Email"
                  className="field-input"
                />

                <div className="flex items-center border-b border-slate-300 focus-within:border-blue-600">
                  <span className="flex shrink-0 items-center gap-1 py-2 pr-3 text-sm text-slate-700">
                    <span aria-hidden>🇮🇳</span>
                    <ChevronDown className="size-3.5 text-slate-500" />
                    <span>+91</span>
                  </span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={updateField("phone")}
                    placeholder="98765 43210"
                    className="w-full border-l border-slate-300 bg-transparent py-2 pl-3 text-sm placeholder:text-slate-400 focus:outline-none"
                  />
                </div>

                <input
                  required
                  type="text"
                  value={form.company}
                  onChange={updateField("company")}
                  placeholder="Enter company name"
                  className="field-input"
                />

                <div className="relative border-b border-slate-300 focus-within:border-blue-600">
                  <select
                    value={form.domain}
                    onChange={updateField("domain")}
                    className="w-full appearance-none bg-transparent py-2 pr-8 text-sm text-slate-700 focus:outline-none"
                  >
                    <option value="">Select Domain</option>
                    {programs.map((program) => (
                      <option key={program.title} value={program.title}>
                        {program.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                </div>

                <input
                  type="number"
                  min="1"
                  value={form.candidates}
                  onChange={updateField("candidates")}
                  placeholder="Enter No. of candidates"
                  className="field-input"
                />

                <div className="relative border-b border-slate-300 focus-within:border-blue-600">
                  <select
                    required
                    value={form.deliveryMode}
                    onChange={updateField("deliveryMode")}
                    className="w-full appearance-none bg-transparent py-2 pr-8 text-sm text-slate-700 focus:outline-none"
                  >
                    <option value="">Select Mode of Delivery *</option>
                    {deliveryModes.map((mode) => (
                      <option key={mode} value={mode}>
                        {mode}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                </div>

                <input
                  type="text"
                  value={form.location}
                  onChange={updateField("location")}
                  placeholder="Eg: Gurgoan, Delhi, India"
                  className="field-input"
                />

                {status === "error" && (
                  <p className="text-sm font-medium text-red-600">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" && <Loader2 className="size-4 animate-spin" />}
                  {status === "submitting" ? "Submitting..." : "Submit"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
