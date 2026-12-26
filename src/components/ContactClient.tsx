"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Upload,
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  X,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { SectionFadeIn } from "@/components/MotionPrimitives";
import { allServices, contactPlaceholders } from "@/data/siteContent";

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  projectLocation: string;
  projectDescription: string;
}

const MAX_ATTACHMENT_MB = 25;

function ContactFormInner() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") ?? "";

  const [form, setForm] = useState<Omit<FormState, "serviceRequired"> & { serviceRequired: string | null }>({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    serviceRequired: null,
    projectLocation: "",
    projectDescription: "",
  });

  const activeService =
    form.serviceRequired ?? (preselectedService || "Mechanical Engineering");

  const [attachment, setAttachment] = useState<File | null>(null);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState | "attachment", string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "delivered" | "unconfigured" | "error";
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next: Partial<Record<keyof FormState | "attachment", string>> = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!form.companyName.trim())
      next.companyName = "Company name is required.";
    if (!form.email.trim()) {
      next.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) next.phone = "Phone number is required.";
    if (!activeService.trim())
      next.serviceRequired = "Please select a service.";
    if (!form.projectLocation.trim())
      next.projectLocation = "Project location is required.";
    if (form.projectDescription.trim().length < 15)
      next.projectDescription =
        "Please provide a brief project description (at least 15 characters).";

    if (attachment && attachment.size > MAX_ATTACHMENT_MB * 1024 * 1024) {
      next.attachment = `Attachment must be ${MAX_ATTACHMENT_MB} MB or smaller.`;
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildSummaryText = () => {
    return [
      `Mechron Engineers — Project Enquiry`,
      `Full Name: ${form.fullName}`,
      `Company Name: ${form.companyName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Service Required: ${activeService}`,
      `Project Location: ${form.projectLocation}`,
      attachment
        ? `Attached File (attach manually if using email): ${attachment.name}`
        : "",
      ``,
      `Project Description:`,
      form.projectDescription,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          serviceRequired: activeService,
          attachmentName: attachment?.name,
          attachmentSizeBytes: attachment?.size,
        }),
      });
      const data = await res.json();

      if (res.ok && data.delivered) {
        setStatus({
          type: "delivered",
          message: data.message || "Enquiry submitted successfully.",
        });
      } else if (res.status === 503 && data.backendConfigured === false) {
        setStatus({
          type: "unconfigured",
          message:
            "Your enquiry details have been validated. Automated server email delivery is not yet connected to a backend mail service—please send your structured enquiry using the email client or copy button below.",
        });
      } else {
        setStatus({
          type: "error",
          message: data.error || "Unable to submit enquiry right now.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error while checking submission service.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${contactPlaceholders.email}?subject=${encodeURIComponent(
    `Project Enquiry: ${activeService} — ${
      form.companyName || "New Client"
    }`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Form */}
          <SectionFadeIn className="lg:col-span-8">
            <div className="bg-surface-alt border border-border rounded-3xl p-8 md:p-12">
              <div className="mb-10 pb-6 border-b border-border">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-electric block mb-3">
                  Project Enquiry
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-light text-navy mb-2">
                  Discuss Your Engineering Requirements
                </h2>
                <p className="text-sm text-body font-light">
                  Complete the enquiry fields below. Automated backend mail
                  dispatch is ready for configuration; until connected,
                  validated enquiries provide a direct email handoff.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-body mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="e.g. Tariq Al-Mansoor"
                      className="w-full bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-navy placeholder:text-body/45 focus:outline-none focus:border-electric transition-colors"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-700 mt-1.5">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-body mb-2"
                    >
                      Company Name *
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      required
                      value={form.companyName}
                      onChange={(e) =>
                        setForm({ ...form, companyName: e.target.value })
                      }
                      placeholder="Organization or EPC Contractor"
                      className="w-full bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-navy placeholder:text-body/45 focus:outline-none focus:border-electric transition-colors"
                    />
                    {errors.companyName && (
                      <p className="text-xs text-red-700 mt-1.5">
                        {errors.companyName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-body mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="name@company.com"
                      className="w-full bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-navy placeholder:text-body/45 focus:outline-none focus:border-electric transition-colors"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700 mt-1.5">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-body mb-2"
                    >
                      Phone *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+00 000 000 0000"
                      className="w-full bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-navy placeholder:text-body/45 focus:outline-none focus:border-electric transition-colors"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700 mt-1.5">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-body mb-2"
                    >
                      Service Required *
                    </label>
                    <select
                      id="serviceRequired"
                      name="serviceRequired"
                      value={activeService}
                      onChange={(e) =>
                        setForm({ ...form, serviceRequired: e.target.value })
                      }
                      className="w-full bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-navy focus:outline-none focus:border-electric transition-colors"
                    >
                      {allServices.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Multidisciplinary / Multiple Services">
                        Multidisciplinary / Multiple Services
                      </option>
                    </select>
                    {errors.serviceRequired && (
                      <p className="text-xs text-red-700 mt-1.5">
                        {errors.serviceRequired}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="projectLocation"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-body mb-2"
                    >
                      Project Location *
                    </label>
                    <input
                      id="projectLocation"
                      name="projectLocation"
                      type="text"
                      required
                      value={form.projectLocation}
                      onChange={(e) =>
                        setForm({ ...form, projectLocation: e.target.value })
                      }
                      placeholder="City, Country / Facility Site"
                      className="w-full bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-navy placeholder:text-body/45 focus:outline-none focus:border-electric transition-colors"
                    />
                    {errors.projectLocation && (
                      <p className="text-xs text-red-700 mt-1.5">
                        {errors.projectLocation}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="projectDescription"
                    className="block text-[10px] font-bold uppercase tracking-[0.16em] text-body mb-2"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="projectDescription"
                    name="projectDescription"
                    rows={5}
                    required
                    value={form.projectDescription}
                    onChange={(e) =>
                      setForm({ ...form, projectDescription: e.target.value })
                    }
                    placeholder="Outline your technical scope, deliverables required (e.g. BIM model, 2D shop drawings, piping layouts, HVAC load study), and target schedule..."
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-navy placeholder:text-body/45 focus:outline-none focus:border-electric transition-colors resize-y"
                  />
                  {errors.projectDescription && (
                    <p className="text-xs text-red-700 mt-1.5">
                      {errors.projectDescription}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="attachment"
                    className="block text-[10px] font-bold uppercase tracking-[0.16em] text-body mb-2"
                  >
                    Optional Attachment (Drawings or BOQ)
                  </label>
                  <div className="bg-surface border border-dashed border-navy/20 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <label
                      htmlFor="attachment"
                      className="inline-flex items-center gap-2.5 text-xs font-semibold text-navy cursor-pointer hover:text-electric transition-colors"
                    >
                      <Upload size={16} className="text-electric" />
                      <span>
                        {attachment
                          ? `${attachment.name} (${(
                              attachment.size /
                              (1024 * 1024)
                            ).toFixed(2)} MB)`
                          : "Select PDF, DWG, DXF, XLSX, or ZIP (max 25 MB)"}
                      </span>
                      <input
                        id="attachment"
                        type="file"
                        accept=".pdf,.dwg,.dxf,.xls,.xlsx,.csv,.zip"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0] ?? null;
                          setAttachment(file);
                        }}
                      />
                    </label>
                    {attachment && (
                      <button
                        type="button"
                        onClick={() => setAttachment(null)}
                        className="inline-flex items-center gap-1 text-xs text-body hover:text-red-700 cursor-pointer"
                      >
                        <X size={14} />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                  {errors.attachment && (
                    <p className="text-xs text-red-700 mt-1.5">
                      {errors.attachment}
                    </p>
                  )}
                </div>

                {status && (
                  <div
                    role="status"
                    className={`p-5 rounded-2xl border text-sm leading-relaxed ${
                      status.type === "delivered"
                        ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                        : status.type === "unconfigured"
                          ? "bg-surface border-electric/40 text-navy"
                          : "bg-red-50 border-red-300 text-red-900"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {status.type === "delivered" ? (
                        <CheckCircle2
                          size={18}
                          className="text-emerald-700 shrink-0 mt-0.5"
                        />
                      ) : (
                        <AlertCircle
                          size={18}
                          className="text-electric shrink-0 mt-0.5"
                        />
                      )}
                      <div className="space-y-3 flex-1">
                        <p>{status.message}</p>

                        {status.type === "unconfigured" && (
                          <div className="flex flex-wrap gap-3 pt-1">
                            <a
                              href={mailtoHref}
                              className="inline-flex items-center gap-2 bg-navy text-surface text-xs font-bold uppercase tracking-[0.14em] px-5 py-2.5 rounded-full hover:bg-electric transition-colors"
                            >
                              <span>Open in Email Client</span>
                              <ExternalLink size={13} />
                            </a>
                            <button
                              type="button"
                              onClick={handleCopySummary}
                              className="inline-flex items-center gap-2 bg-surface-alt border border-border text-navy text-xs font-bold uppercase tracking-[0.14em] px-5 py-2.5 rounded-full hover:border-navy transition-colors cursor-pointer"
                            >
                              <Copy size={13} />
                              <span>
                                {copied ? "Summary Copied" : "Copy Enquiry Text"}
                              </span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-3 bg-navy text-surface font-sans text-xs font-bold uppercase tracking-[0.18em] px-9 py-4 rounded-full hover:bg-electric transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {submitting
                      ? "Validating Enquiry..."
                      : "Validate & Submit Project Enquiry"}
                  </button>
                </div>
              </form>
            </div>
          </SectionFadeIn>

          {/* Right: Direct Contact Info */}
          <SectionFadeIn delay={0.1} className="lg:col-span-4 space-y-6">
            <div className="bg-navy text-surface rounded-3xl p-8 md:p-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-electric block mb-3">
                Direct Contact
              </span>
              <h3 className="font-serif text-3xl font-light text-white mb-4">
                Mechron Engineers Desk
              </h3>
              <p className="text-xs text-white/75 font-light leading-relaxed mb-8">
                Update the placeholder contact details below with your active
                office phone, street address, and enquiry email before launch.
              </p>

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail size={17} className="text-electric shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60 mb-1">
                      Email (Editable Placeholder)
                    </p>
                    <a
                      href={`mailto:${contactPlaceholders.email}`}
                      className="text-white hover:text-electric transition-colors"
                    >
                      {contactPlaceholders.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone size={17} className="text-electric shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60 mb-1">
                      Phone
                    </p>
                    <a
                      href={contactPlaceholders.phoneHref}
                      className="text-white hover:text-electric transition-colors font-light"
                    >
                      {contactPlaceholders.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin size={17} className="text-electric shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60 mb-1">
                      Office Address (Editable Placeholder)
                    </p>
                    <p className="text-white/90 font-light">
                      {contactPlaceholders.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock size={17} className="text-electric shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60 mb-1">
                      Working Hours (Placeholder)
                    </p>
                    <p className="text-white/90 font-light">
                      {contactPlaceholders.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface-alt border border-border rounded-3xl p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy mb-3">
                Drawings &amp; BOQ Submissions
              </p>
              <p className="text-xs text-body font-light leading-relaxed">
                For tender packages containing large CAD/Revit files, BOQ
                spreadsheets, or point-cloud links, include the file-transfer
                reference in your project description or attach an overview PDF.
              </p>
            </div>
          </SectionFadeIn>
        </div>
      </div>
    </section>
  );
}

export default function ContactClient() {
  return (
    <div className="bg-surface">
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact"
        accentWord="Mechron Engineers."
        description="Submit your engineering scope, request drafting or BIM support, or share BOQ and drawing requirements for evaluation."
      />
      <Suspense
        fallback={
          <div className="py-24 text-center text-sm text-body">
            Loading enquiry form...
          </div>
        }
      >
        <ContactFormInner />
      </Suspense>
    </div>
  );
}
