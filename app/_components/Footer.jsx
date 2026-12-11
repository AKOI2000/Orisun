import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-footer">
          <div className="footer-cta">
            <h4>Orisun</h4>
            <p>A place where I write what I think.</p>
          </div>
          <div className="footer-nav">
            <div className="footer-nav__nav">
              <h5 className="head">Quick Links</h5>
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/thoughts">Thoughts</Link>
            </div>
            <div className="footer-nav__nav">
              <h5 className="head">Follow me</h5>
              <a
                href="https://www.instagram.com/olayinkaalausa/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram <FaInstagram />
              </a>
              <a href="https://www.linkedin.com/in/codealausa" target="_blank" rel="noopener noreferrer">
                LinkedIn <FaLinkedinIn />
              </a>
              <a href="https://github.com/AKOI2000" target="_blank" rel="noopener noreferrer">
                Github <FaGithub />
              </a>
            </div>
          </div>
        </div>

        <Image
          alt="orisun"
          src="/Orisun.png"
          width={100}
          height={100}
          sizes="(max-width: 763px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        <p className="copyright">© {year} Orisun. All thoughts are my own.</p>
      </div>
    </footer>
  );
}
