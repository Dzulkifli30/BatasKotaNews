"use client";

import { ChevronDown, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import batasDark from "@/app/assets/batasdark.png";
import batasWhite from "@/app/assets/bataswhite.png";
import type { Category } from "@/sanity/lib/types";
import { ThemeToggle } from "./ThemeToggle";

type NavbarProps = { categories: Pick<Category, "_id" | "title" | "slug">[] };

export function Navbar({ categories }: NavbarProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const mainCategories = categories.slice(0, 6);
  const extraCategories = categories.slice(6);

  const closeMenu = () => {
    setMenuOpen(false);
    setMoreOpen(false);
  };

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    closeMenu();
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-surface/95 backdrop-blur">
      {/* Bagian 1: Logo + Search Bar + Tombol Cari */}
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0"
          onClick={closeMenu}
          aria-label="BatasKotaNews"
        >
          <Image
            src={batasWhite}
            alt="BatasKotaNews"
            priority
            className="block h-9 w-auto object-contain sm:h-10 dark:hidden"
          />
          <Image
            src={batasDark}
            alt="BatasKotaNews"
            priority
            className="hidden h-9 w-auto object-contain sm:h-10 dark:block"
          />
        </Link>

        <form onSubmit={handleSearch} className="hidden max-w-md flex-1 items-center gap-2 md:flex" role="search">
          <div className="relative flex-1">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Cari berita atau artikel..."
              aria-label="Cari berita atau artikel"
              className="w-full rounded-full border bg-background py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="shrink-0 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-soft"
          >
            Cari
          </button>
        </form>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            className="inline-grid size-9 place-items-center rounded-full hover:bg-background md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Bagian 2: Navigasi Utama & Kategori (desktop) */}
      <nav
        aria-label="Navigasi utama"
        className="hidden border-t bg-background/90 md:block"
      >
        <div className="mx-auto flex h-11 max-w-5xl items-center justify-between gap-4 px-4 text-sm font-medium sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0 whitespace-nowrap hover:text-accent">
            Home
          </Link>
          <Link href="/latest" className="shrink-0 whitespace-nowrap hover:text-accent">
            Berita Terbaru
          </Link>

          {mainCategories.map((category) => (
            <Link
              key={category._id}
              href={`/categories/${category.slug}`}
              className="shrink-0 whitespace-nowrap hover:text-accent"
            >
              {category.title}
            </Link>
          ))}

          {extraCategories.length > 0 && (
            <div className="group relative shrink-0">
              <button
                type="button"
                className="flex items-center gap-1 whitespace-nowrap py-2 hover:text-accent"
                aria-haspopup="true"
              >
                Lainnya
                <ChevronDown
                  size={15}
                  aria-hidden
                  className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                />
              </button>
              <div className="invisible pointer-events-none absolute right-0 top-full w-56 pt-1 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:opacity-100">
                <div className="rounded-lg border bg-surface p-2 shadow-lg">
                  {extraCategories.map((category) => (
                    <Link
                      key={category._id}
                      href={`/categories/${category.slug}`}
                      className="block rounded-md px-3 py-2 text-sm hover:bg-background hover:text-accent"
                    >
                      {category.title}
                    </Link>
                  ))}
                  <Link
                    href="/categories"
                    className="mt-1 block border-t px-3 py-2 text-sm font-medium text-accent hover:bg-background"
                  >
                    Semua kategori
                  </Link>
                </div>
              </div>
            </div>
          )}

          <Link href="/about" className="shrink-0 whitespace-nowrap hover:text-primary">
            Tentang
          </Link>
        </div>
      </nav>

      {/* Menu Mobile */}
      {menuOpen && (
        <div className="border-t bg-surface px-4 py-4 md:hidden">
          <form onSubmit={handleSearch} className="mb-3 flex items-center gap-2" role="search">
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Cari berita..."
              aria-label="Cari berita"
              className="flex-1 rounded-full border bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white"
            >
              Cari
            </button>
          </form>
          <div className="space-y-1">
            <Link href="/" onClick={closeMenu} className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-background">
              Home
            </Link>
            <Link href="/latest" onClick={closeMenu} className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-background">
              Berita Terbaru
            </Link>
            {mainCategories.map((category) => (
              <Link
                key={category._id}
                href={`/categories/${category.slug}`}
                onClick={closeMenu}
                className="block rounded-md px-3 py-2 text-sm hover:bg-background hover:text-accent"
              >
                {category.title}
              </Link>
            ))}
            {extraCategories.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => setMoreOpen((open) => !open)}
                  className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium hover:bg-background"
                  aria-expanded={moreOpen}
                >
                  Lainnya <ChevronDown size={16} className={moreOpen ? "rotate-180" : ""} />
                </button>
                {moreOpen && (
                  <div className="ml-3 border-l pl-3">
                    {extraCategories.map((category) => (
                      <Link
                        key={category._id}
                        href={`/categories/${category.slug}`}
                        onClick={closeMenu}
                        className="block px-3 py-2 text-sm text-muted hover:text-accent"
                      >
                        {category.title}
                      </Link>
                    ))}
                    <Link
                      href="/categories"
                      onClick={closeMenu}
                      className="block px-3 py-2 text-sm font-medium text-accent"
                    >
                      Semua kategori
                    </Link>
                  </div>
                )}
              </>
            )}
            <Link href="/about" onClick={closeMenu} className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-background">
              Tentang
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
