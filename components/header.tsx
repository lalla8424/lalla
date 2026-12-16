import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Instagram, BookOpen, MessageCircle } from "lucide-react";
import { MobileNav } from "./mobile-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#FFD700]" style={{ backgroundColor: '#FFD700' }}>
      <div className="container flex h-16 items-center justify-between px-4 md:px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-0 md:ml-[-50px]">
          <Image
            src="/logo_png.png"
            alt="Lalla Art Lab"
            width={160}
            height={53}
            className="h-12 w-auto -mr-2"
            priority
          />
          <span className="inline-flex w-max flex-col leading-none">
            <span
              className="text-lg font-bold text-black uppercase tracking-wide"
              style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
            >
              Lalla Art Lab
            </span>
            <span
              className="mt-0.5 flex w-full items-baseline text-[10px] font-medium text-black/70 sm:text-[11px]"
              aria-label="랄라아트랩 미술학원"
            >
              <span className="flex min-w-0 flex-1 justify-between pr-[0.08em]">
                {Array.from("랄라아트랩미술학").map((char, index) => (
                  <span key={`${char}-${index}`}>{char}</span>
                ))}
              </span>
              <span>원</span>
            </span>
          </span>
        </Link>
        <MobileNav />
        <nav className="hidden md:flex gap-6 items-start pt-1 ml-auto mr-6">
          <Link
            href="/#experience-preview"
            className="text-xs font-black hover:text-gray-600 transition-colors text-black uppercase"
            style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
          >
            Experiences
          </Link>
          <Link
            href="/#choose-experience"
            className="text-xs font-black hover:text-gray-600 transition-colors text-black uppercase"
            style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
          >
            Programs
          </Link>
          <Link
            href="/#why-families"
            className="text-xs font-black hover:text-gray-600 transition-colors text-black uppercase"
            style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
          >
            Why LALLA
          </Link>
          <Link
            href="/#teacher"
            className="text-xs font-black hover:text-gray-600 transition-colors text-black uppercase"
            style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
          >
            Our Team
          </Link>
          <Link
            href="/#book-now"
            className="text-xs font-black hover:text-gray-600 transition-colors text-black uppercase"
            style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
          >
            Book Now
          </Link>
        </nav>
        <div className="hidden md:flex items-center gap-4 ml-6">
          <a
            href="https://www.instagram.com/lalla_art_lab/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5 text-gray-600 hover:text-black transition-colors" />
          </a>
          <a
            href="https://blog.naver.com/lallakidsart"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex"
            aria-label="Blog"
          >
            <BookOpen className="h-5 w-5 text-gray-600 hover:text-black transition-colors" />
          </a>
          <a
            href="https://wa.me/821023978424"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex"
            aria-label="WhatsApp"
          >
            <MessageCircle className="h-5 w-5 text-gray-600 hover:text-green-500 transition-colors" />
          </a>
        </div>
      </div>
    </header>
  );
}
