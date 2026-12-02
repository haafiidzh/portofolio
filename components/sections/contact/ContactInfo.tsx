import type { ReactNode } from "react";

const ICON_CLASS = "h-4 w-4 shrink-0 text-accent-bright";

const MailIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={ICON_CLASS} aria-hidden>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
);

const LinkedInIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className={ICON_CLASS} aria-hidden>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
  </svg>
);

const UpworkIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className={ICON_CLASS} aria-hidden>
    <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
  </svg>
);

const GitHubIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className={ICON_CLASS} aria-hidden>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LINKS: { label: string; value: string; href: string; icon: ReactNode }[] = [
  { label: "Email", value: "kusumahaafiidzh@gmail.com", href: "mailto:kusumahaafiidzh@gmail.com", icon: MailIcon },
  { label: "LinkedIn", value: "/in/hafid-kusuma", href: "https://www.linkedin.com/in/hafid-kusuma/", icon: LinkedInIcon },
  { label: "Upwork", value: "Hafidz on Upwork", href: "https://www.upwork.com/freelancers/~01fbe595cc6f391270", icon: UpworkIcon },
  { label: "GitHub", value: "@haafiidzh", href: "https://github.com/haafiidzh", icon: GitHubIcon },
  // { label: "Threads", value: "@yourname", href: "https://threads.net" },
];

export default function ContactInfo() {
  return (
    <div className="flex flex-col">
      <p data-reveal className="text-sm leading-relaxed text-muted-foreground">
        Prefer a faster path? Reach out directly. Anything from a one-line
        question to a full brief is fine.
      </p>

      <ul data-reveal className="mt-8 flex flex-col">
        {LINKS.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="hairline-t group flex items-center justify-between gap-4 py-4 transition-colors duration-300 hover:text-accent-bright"
            >
              <span className="flex items-center gap-3">
                {link.icon}
                <span className="eyebrow">{link.label}</span>
              </span>
              <span className="flex items-center gap-2 text-sm text-foreground transition-colors duration-300 group-hover:text-accent-bright">
                {link.value}
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <p data-reveal className="hairline-t mt-8 pt-6 text-xs text-muted-foreground">
        Based in Boyolali, Indonesia · GMT+7
      </p>
    </div>
  );
}
