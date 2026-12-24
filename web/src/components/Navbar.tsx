import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  return (
    <header className="relative z-30 border-b border-[var(--border)] bg-[var(--background)]">
      <nav
        className="mx-auto flex h-[88px] max-w-[1460px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12"
        aria-label="Main navigation"
      >
        <Link href="/" aria-label="SideQuest homepage" className="flex shrink-0 items-center focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-[#2E7D5B]">
          <Image
            src="/sidequest-logo-light.png"
            width={1112}
            height={298}
            alt="SideQuest"
            priority
            className="block h-11 w-auto object-contain dark:hidden sm:h-[51px]"
          />
          <Image
            src="/sidequest-logo-dark.png"
            width={1112}
            height={298}
            alt=""
            aria-hidden="true"
            priority
            className="hidden h-11 w-auto object-contain dark:block sm:h-[51px]"
          />
        </Link>

        <div className="hidden items-center gap-9 text-sm font-medium md:flex lg:gap-12">
          <Link href="/#destinations" className="border-b-2 border-[#2E7D5B] pb-1 text-[#2E7D5B] transition hover:opacity-75 dark:text-[#64C69A]">Explore</Link>
          <Link href="/#destinations" className="text-[var(--foreground)] transition hover:text-[#2E7D5B] dark:hover:text-[#64C69A]">Destinations</Link>
          <span className="cursor-not-allowed text-[var(--muted)] opacity-70" title="My Quests coming soon">My Quests</span>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link href="/#destinations" className="text-sm font-medium text-[#2E7D5B] md:hidden">Explore</Link>
          <button
            type="button"
            disabled
            title="Login is coming soon"
            className="cursor-not-allowed rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--foreground)] opacity-75 sm:px-5"
          >
            Log in <span aria-hidden="true">↗</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
