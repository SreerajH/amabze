import { Heart } from "lucide-react";
import { business, navLinks } from "@/lib/business";

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="mx-auto max-w-content px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-text"
            >
              Amabze<span className="text-accent">.</span>
            </a>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
              Custom Android, iOS, and web software, built in BTM Layout,
              Bengaluru since {business.foundedYear}.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">
              <Heart size={12} className="text-accent" />
              LGBTQ+ friendly
            </span>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-muted transition-colors hover:text-text"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-[0.95rem] text-muted">
            <a
              href={business.phoneHref}
              className="block text-text transition-colors hover:text-accent"
            >
              {business.phone}
            </a>
            <p className="mt-2 max-w-[14rem] leading-relaxed">
              {business.address.line1}, {business.address.line2}, {business.address.city}{" "}
              {business.address.postalCode}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-hairline pt-6 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {business.name}</p>
          <p>Bengaluru · India</p>
        </div>
      </div>
    </footer>
  );
}
