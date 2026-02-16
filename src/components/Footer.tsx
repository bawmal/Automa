"use client";

const sectionLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Vision", href: "#vision" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-border-dark">
      <div className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Logo & tagline */}
          <div>
            <a href="#" className="flex items-center">
              <img src="/logo.svg" alt="AUTOMA" className="h-7" />
            </a>
            <p className="text-base text-text-secondary mt-4 leading-relaxed max-w-xs">
              Africa&apos;s autonomous vehicle fleet platform. Deploying and
              operating autonomous mobility across the continent.
            </p>
          </div>

          {/* Sections */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
              Sections
            </h4>
            <ul className="space-y-3">
              {sectionLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-base text-text-secondary hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border-dark mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-secondary">
            &copy; {new Date().getFullYear()} AUTOMA. All rights reserved.
          </p>
          <a href="#" className="text-xs text-text-secondary hover:text-white transition-colors">
            AUTOMA
          </a>
        </div>
      </div>
    </footer>
  );
}
