import Link from "next/link";
import { FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { HiArrowUp } from "react-icons/hi2";

const PAGES = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/thoughts", label: "Thoughts" },
];

const SOCIALS = [
  { href: "https://www.instagram.com/olayinkaalausa/", label: "Instagram", Icon: FaInstagram },
  { href: "https://www.linkedin.com/in/codealausa", label: "LinkedIn", Icon: FaLinkedinIn },
  { href: "https://github.com/AKOI2000", label: "GitHub", Icon: FaGithub },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__top">
        <p className="footer__tagline">A place where I write what I think.</p>

        <nav className="footer__nav" aria-label="Footer">
          <ul className="footer__row footer__row--pages">
            {PAGES.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="footer__pill footer__pill--solid">
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="footer__row">
            {SOCIALS.map(({ href, label, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__pill"
                >
                  <Icon aria-hidden="true" className="footer__icon" />
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* The logo PNG used as a mask, so it can be drawn in any colour and
          is never stretched past its real width (which made it blurry). */}
      <div className="footer__mark" role="img" aria-label="Orisun" />

      <div className="footer__bottom">
        <p>© {year} Orisun. All thoughts are my own.</p>
        <a href="#" className="footer__top-link">
          Back to top <HiArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
