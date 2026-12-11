"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import LogoLink from "./LogoLink";
import Navlink from "./Navlink";
import MobileNav from "./MobileNav";

function Navbar() {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const pathname = usePathname();

  // Show the navbar again on every new page. Adjusting state during render
  // (instead of in an effect) avoids an extra render pass.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setHidden(false);
  }

  // Hide while scrolling down past the top, show again when scrolling up.
  // The last position lives in a ref, so the listener is attached once
  // rather than torn down and re-added on every scroll event.
  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setHidden(currentScrollY > lastScrollY.current && currentScrollY > 80);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="nav-container"
    >
      <div className="site-nav">
        <LogoLink />
        <Navlink />
        <MobileNav />
      </div>
    </motion.header>
  );
}

export default Navbar;
