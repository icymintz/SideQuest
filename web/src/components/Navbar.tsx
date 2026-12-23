import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  return (
    <header className="relative z-20 border-b border-[#1d2921]/[0.07] bg-[#f8f7f2] dark:border-white/10 dark:bg-[#141e18]">
      <nav className="mx-auto flex h-20 max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Link href="/" className="flex items-center gap-2.5 text-[#1d2921] dark:text-[#f0f5f0]" aria-label="SideQuest homepage">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#274e3c] text-lg text-white dark:bg-[#447d5f]" aria-hidden="true">✳</span>
          <span className="text-[18px] font-bold tracking-[-0.04em]">SideQuest</span>
        </Link>

        <div className="hidden items-center gap-10 text-[13px] font-medium text-[#536057] dark:text-[#a8b9ab] md:flex">
          <Link href="#destinations" className="transition hover:text-[#1d2921] dark:hover:text-white">Explore</Link>
          <Link href="#destinations" className="transition hover:text-[#1d2921] dark:hover:text-white">Destinations</Link>
          <span className="cursor-not-allowed opacity-60" title="My Quests is coming soon">My Quests</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeToggle />
          <Link href="#destinations" className="text-xs font-medium text-[#274e3c] dark:text-[#acd7b8] md:hidden">Explore</Link>
          <button type="button" disabled title="Login is coming soon" className="cursor-not-allowed rounded-full bg-[#274e3c] px-5 py-2.5 dark:bg-[#447d5f] text-[12px] font-semibold text-white opacity-85">
            Log in <span aria-hidden="true" className="ml-1">↗</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
