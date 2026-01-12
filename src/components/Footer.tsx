"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Col = { title: string; items: { label: string; href?: string }[] };

function IconBtn({
  label,
  children,
  href = "#",
}: {
  label: string;
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      aria-label={label}
      href={href}
      className="grid h-9 w-9 place-items-center rounded-full border border-zinc-200 text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900"
    >
      {children}
    </a>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <span className={`transition ${open ? "rotate-180" : ""}`}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M6 9l6 6 6-6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function Footer() {
  const columns: Col[] = useMemo(
    () => [
      {
        title: "Categories",
        items: [
          { label: "Graphics & Design", href: "/search?keyword=Graphics%20%26%20Design" },
          { label: "Digital Marketing", href: "/search?keyword=Digital%20Marketing" },
          { label: "Writing & Translation", href: "/search?keyword=Writing%20%26%20Translation" },
          { label: "Video & Animation", href: "/search?keyword=Video%20%26%20Animation" },
          { label: "Music & Audio", href: "/search?keyword=Music%20%26%20Audio" },
          { label: "Programming & Tech", href: "/search?keyword=Programming%20%26%20Tech" },
          { label: "AI Services", href: "/search?keyword=AI%20Services" },
          { label: "Consulting", href: "/search?keyword=Consulting" },
          { label: "Data", href: "/search?keyword=Data" },
          { label: "Business", href: "/search?keyword=Business" },
          { label: "Photography", href: "/search?keyword=Photography" },
          { label: "Finance", href: "/search?keyword=Finance" },
          { label: "Service Catalog", href: "/search?keyword=Service%20Catalog" },
        ],
      },
      {
        title: "For Clients",
        items: [
          { label: "How Fiverr Works", href: "/company/how-it-works" },
          { label: "Customer Success Stories", href: "/company/success-stories" },
          { label: "Quality Guide", href: "/company/quality-guide" },
          { label: "Fiverr Guides", href: "/company/guides" },
          { label: "Fiverr Answers", href: "/company/answers" },
          { label: "Browse Freelance by Skill", href: "/company/browse-skill" },
        ],
      },
      {
        title: "For Freelancers",
        items: [
          { label: "Become a Fiverr Freelancer", href: "/company/become-freelancer" },
          { label: "Become an Agency", href: "/company/become-agency" },
          { label: "Freelancer Equity Program", href: "/company/equity-program" },
          { label: "Community Hub", href: "/company/community" },
          { label: "Forum", href: "/company/forum" },
          { label: "Events", href: "/company/events" },
        ],
      },
      {
        title: "Business Solutions",
        items: [
          { label: "Fiverr Pro", href: "/company/fiverr-pro" },
          { label: "Project Management Service", href: "/company/project-management" },
          { label: "Expert Sourcing Service", href: "/company/expert-sourcing" },
          { label: "ClearVoice – Content Marketing", href: "/company/clearvoice" },
          { label: "AutoDS – Dropshipping Tool", href: "/company/autods" },
          { label: "AI store builder", href: "/company/ai-store-builder" },
          { label: "Fiverr Logo Maker", href: "/company/logo-maker" },
          { label: "Contact Sales", href: "/company/contact-sales" },
        ],
      },
      {
        title: "Company",
        items: [
          { label: "About Fiverr", href: "/company/about" },
          { label: "Help Center", href: "/company/help-center" },
          { label: "Trust & Safety", href: "/company/trust-safety" },
          { label: "Careers", href: "/company/careers" },
          { label: "Terms of Service", href: "/company/terms" },
          { label: "Privacy Policy", href: "/company/privacy" },
          { label: "Do not sell or share my personal information", href: "/company/do-not-sell" },
          { label: "Partnerships", href: "/company/partnerships" },
          { label: "Creator Network", href: "/company/creator-network" },
          { label: "Affiliates", href: "/company/affiliates" },
          { label: "Invite a Friend", href: "/company/invite" },
          { label: "Press & News", href: "/company/press" },
          { label: "Investor Relations", href: "/company/investors" },
        ],
      },
    ],
    []
  );

  const [open, setOpen] = useState<Record<string, boolean>>({});

  const LinkItem = ({ href, label }: { href?: string; label: string }) =>
    href ? (
      <Link
        href={href}
        className="text-sm leading-6 text-zinc-600 transition hover:text-zinc-900 hover:underline underline-offset-4"
      >
        {label}
      </Link>
    ) : (
      <span className="text-sm leading-6 text-zinc-600">{label}</span>
    );

  return (
    <footer className="mt-16 border-t bg-white">
      {/* ✅ match site width + remove “floating in space” */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Desktop */}
        <div className="hidden gap-10 lg:grid lg:grid-cols-5">
          {columns.map((col) => (
            <div key={col.title} className="space-y-4">
              <div className="text-sm font-semibold text-zinc-900">{col.title}</div>
              <ul className="space-y-2">
                {col.items.map((it) => (
                  <li key={it.label}>
                    <LinkItem href={it.href} label={it.label} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tablet (3 columns) */}
        <div className="hidden gap-10 md:grid md:grid-cols-3 lg:hidden">
          {columns.map((col) => (
            <div key={col.title} className="space-y-4">
              <div className="text-sm font-semibold text-zinc-900">{col.title}</div>
              <ul className="space-y-2">
                {col.items.slice(0, 10).map((it) => (
                  <li key={it.label}>
                    <LinkItem href={it.href} label={it.label} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile accordion */}
        <div className="divide-y md:hidden">
          {columns.map((col) => {
            const isOpen = !!open[col.title];
            return (
              <div key={col.title} className="py-3">
                <button
                  onClick={() => setOpen((s) => ({ ...s, [col.title]: !isOpen }))}
                  className="flex w-full items-center justify-between py-2 text-left"
                >
                  <span className="text-sm font-semibold text-zinc-900">{col.title}</span>
                  <Chevron open={isOpen} />
                </button>

                {isOpen ? (
                  <ul className="space-y-2 pb-3 pt-1">
                    {col.items.map((it) => (
                      <li key={it.label}>
                        <LinkItem href={it.href} label={it.label} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* ✅ nicer bottom divider */}
        <div className="mt-10 border-t border-zinc-200 pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* left */}
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-emerald-600 to-teal-500 text-white font-black">
                f
              </span>
              <div className="flex items-center gap-2">
                <div className="text-sm font-semibold text-zinc-900">
                  fiverr<span className="text-emerald-600">.</span>
                </div>
                <div className="text-sm text-zinc-500">© {new Date().getFullYear()}</div>
              </div>
            </div>

            {/* right */}
            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
              <button className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700 hover:bg-zinc-50">
                🌐 English
              </button>
              <button className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700 hover:bg-zinc-50">
                $ USD
              </button>

              <div className="ml-0 flex items-center gap-2 sm:ml-2">
                <IconBtn label="Twitter">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22 5.8c-.7.3-1.5.6-2.3.7.8-.5 1.4-1.3 1.7-2.2-.8.5-1.6.8-2.5 1A4 4 0 0 0 10 8a11.3 11.3 0 0 1-8-4 4 4 0 0 0 1.2 5.4c-.6 0-1.2-.2-1.7-.5v.1a4 4 0 0 0 3.2 3.9c-.6.2-1.2.2-1.8.1a4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.2 11.3 11.3 0 0 0 8.3 20c7.5 0 11.6-6.3 11.6-11.7v-.5c.8-.6 1.4-1.3 2-2z"
                      fill="currentColor"
                    />
                  </svg>
                </IconBtn>

                <IconBtn label="Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.6-1.6H16.7V5a18 18 0 0 0-2.4-.2c-2.4 0-4.1 1.5-4.1 4.2V11H7.6v3h2.6v8h3.3z"
                      fill="currentColor"
                    />
                  </svg>
                </IconBtn>

                <IconBtn label="LinkedIn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6.5 9H3.8v11h2.7V9zM5.1 3.8a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zM20.2 13.3c0-2.6-1.4-4.3-3.8-4.3-1.6 0-2.6.9-3 1.5V9H10.7v11h2.7v-6c0-1.6 1-2.3 2.1-2.3 1.2 0 2 1 2 2.4v5.9h2.7v-6.7z"
                      fill="currentColor"
                    />
                  </svg>
                </IconBtn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
