"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "./Header.css";
import logo from "@/src/assets/homepage/logo.png";

const aboutDropdownLinks = [
  { label: "About XenelSoft", href: "/about-us" },
  { label: "Core Team", href: "/about-us#core-team" },
];

const solutionsDropdownLinks = [
  { label: "Web Development", href: "/solutions/web-development" },
  { label: "Shopify", href: "/solutions/shopify" },
  { label: "WordPress", href: "/solutions/wordpress" },
  { label: "Laravel", href: "/solutions/laravel" },
  { label: "Magento", href: "/solutions/magento" },
];

const navItems = [
  { label: "Products", href: "#" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Events", href: "/events" },
];

function NavChevron({ open = false, staticOnly = false }) {
  return (
    <svg
      className={`header-nav-chevron-icon${open ? " is-open" : ""}${staticOnly ? " header-nav-chevron-icon--static" : ""
        }`}
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1 5L5 1L9 5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isAboutMobileOpen, setIsAboutMobileOpen] = useState(false);
  const [isSolutionsMobileOpen, setIsSolutionsMobileOpen] = useState(false);
  const aboutDropdownRef = useRef(null);
  const solutionsDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!aboutDropdownRef.current?.contains(event.target)) {
        setIsAboutOpen(false);
      }
      if (!solutionsDropdownRef.current?.contains(event.target)) {
        setIsSolutionsOpen(false);
      }
    };

    if (isAboutOpen || isSolutionsOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isAboutOpen, isSolutionsOpen]);

  const toggleAbout = () => {
    setIsSolutionsOpen(false);
    setIsAboutOpen((prev) => !prev);
  };

  const toggleSolutions = () => {
    setIsAboutOpen(false);
    setIsSolutionsOpen((prev) => !prev);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-white/10 bg-black/65 text-white backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[1300px] items-center justify-between px-2.5 py-3.5 sm:px-4 lg:max-w-[1100px] lg:px-6 2xl:max-w-[1300px]">
        <Link href="/" className="flex items-center">
          <Image
            src={logo}
            alt="XenelSoft Technologies"
            priority
            className="h-auto w-[148px] sm:w-[172px]"
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <div className="header-nav-dropdown" ref={aboutDropdownRef}>
            <button
              type="button"
              className="header-nav-dropdown-trigger"
              aria-expanded={isAboutOpen}
              aria-haspopup="true"
              onClick={toggleAbout}
            >
              <span className="header-nav-dropdown-label">About</span>
              <NavChevron open={isAboutOpen} />
            </button>

            {isAboutOpen ? (
              <div className="header-nav-dropdown-panel" role="menu">
                <Link href={aboutDropdownLinks[0].href} className="header-nav-dropdown-link" role="menuitem">
                  {aboutDropdownLinks[0].label}
                </Link>
                <div className="header-nav-dropdown-divider" aria-hidden="true" />
                <Link href={aboutDropdownLinks[1].href} className="header-nav-dropdown-link" role="menuitem">
                  {aboutDropdownLinks[1].label}
                </Link>
              </div>
            ) : null}
          </div>

          <div className="header-nav-dropdown" ref={solutionsDropdownRef}>
            <button
              type="button"
              className="header-nav-dropdown-trigger"
              aria-expanded={isSolutionsOpen}
              aria-haspopup="true"
              onClick={toggleSolutions}
            >
              <span className="header-nav-dropdown-label">Solutions</span>
              <NavChevron open={isSolutionsOpen} />
            </button>

            {isSolutionsOpen ? (
              <div className="header-nav-dropdown-panel" role="menu">
                {solutionsDropdownLinks.map((link, index) => (
                  <div key={link.href}>
                    {index > 0 ? <div className="header-nav-dropdown-divider" aria-hidden="true" /> : null}
                    <Link href={link.href} className="header-nav-dropdown-link" role="menuitem">
                      {link.label}
                    </Link>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[15px] font-medium text-white/85 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact-us"
            className="cursor-default rounded-full border border-white/70 bg-white px-4 py-1.5 text-[15px] font-semibold text-black hover:cursor-pointer"
          >
            Contact Us
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/30 md:hidden"
        >
          <span className="text-xl leading-none">{isMobileMenuOpen ? "×" : "≡"}</span>
        </button>
      </div>

      {isMobileMenuOpen ? (
        <nav className="border-t border-white/15 bg-black/90 px-4 pb-4 sm:px-6 md:hidden">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-2 pt-4">
            <div className="header-nav-dropdown-mobile-group">
              <button
                type="button"
                className="header-nav-dropdown-mobile-trigger"
                aria-expanded={isAboutMobileOpen}
                onClick={() => setIsAboutMobileOpen((prev) => !prev)}
              >
                About
                <NavChevron open={isAboutMobileOpen} />
              </button>

              {isAboutMobileOpen ? (
                <div className="header-nav-dropdown-mobile-panel">
                  <Link
                    href={aboutDropdownLinks[0].href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="header-nav-dropdown-mobile-link"
                  >
                    {aboutDropdownLinks[0].label}
                  </Link>
                  <div className="header-nav-dropdown-mobile-divider" aria-hidden="true" />
                  <Link
                    href={aboutDropdownLinks[1].href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="header-nav-dropdown-mobile-link"
                  >
                    {aboutDropdownLinks[1].label}
                  </Link>
                </div>
              ) : null}
            </div>

            <div className="header-nav-dropdown-mobile-group">
              <button
                type="button"
                className="header-nav-dropdown-mobile-trigger"
                aria-expanded={isSolutionsMobileOpen}
                onClick={() => setIsSolutionsMobileOpen((prev) => !prev)}
              >
                Solutions
                <NavChevron open={isSolutionsMobileOpen} />
              </button>

              {isSolutionsMobileOpen ? (
                <div className="header-nav-dropdown-mobile-panel">
                  {solutionsDropdownLinks.map((link, index) => (
                    <div key={link.href}>
                      {index > 0 ? (
                        <div className="header-nav-dropdown-mobile-divider" aria-hidden="true" />
                      ) : null}
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="header-nav-dropdown-mobile-link"
                      >
                        {link.label}
                      </Link>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-md px-2 py-2 text-base font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact-us"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-1 inline-flex w-fit cursor-default rounded-full border border-white/70 bg-white px-4 py-2 text-base font-semibold text-black hover:cursor-pointer"
            >
              Contact Us
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
