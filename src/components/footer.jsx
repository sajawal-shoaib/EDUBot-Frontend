import { Link } from "react-router-dom";
import { Sparkles, Globe, MessageCircle, Mail } from "lucide-react";

import { Container } from "../ui/container";
import { ROUTES } from "../constants/routes";

const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Changelog", href: "#" },
  ],
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Careers", href: "#" },
  ],
};

const SOCIAL_LINKS = [
  { icon: Globe, href: "#", label: "Website" },
  { icon: MessageCircle, href: "#", label: "Community" },
  { icon: Mail, href: "mailto:hello@edubot.pk", label: "Email" },
];

function Footer() {
  return (
    <footer className="bg-slate-900 py-16 text-slate-300">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <Link to={ROUTES.HOME} className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Sparkles size={18} />
              </div>
              <span className="text-lg font-bold text-white">EDUBot</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
              Your syllabus, minus the stress.
            </p>

            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition hover:bg-slate-700 hover:text-white"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-sm font-semibold text-white">{heading}</p>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-slate-400 hover:text-indigo-400">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-sm font-semibold text-white">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>hello@edubot.pk</li>
              <li>Rawalpindi, PK</li>
              <li>Sun–Thu 9–6</li>
            </ul>
          </div>

        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} EDUBot. Made with ❤ in Pakistan.</p>
          <Link to={ROUTES.LOGIN} className="text-slate-400 hover:text-indigo-400">
            Log in →
          </Link>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
