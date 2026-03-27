import Link from 'next/link';
import { FadeIn } from '@/components/ui/fade-in';
import { HeroVisual } from '@/components/landing/hero-visual';
import { LeftPromoCard } from '@/components/landing/left-promo-card';

export default function HomePage() {
  return (
    <div className=" bg-white px-8 lg:px-24 ">
      <div className="flex min-h-screen w-full max-w-360 mx-auto flex-col lg:flex-row">
        {/* Sidebar */}
        <FadeIn>
          <aside className=" justify-between gap-24 w-full h-full flex-col border-b border-slate-200/50 hidden lg:flex lg:w-[280px] lg:border-b-0 lg:border-l mr-24 py-24">
            <div className="flex flex-col">
              <div className="flex items-center gap-3">
                <div className="h-6 w-2 bg-black" />
                <span className="text-lg font-semibold tracking-wide text-black">TechNaries</span>
              </div>

              <div className="mt-14 flex flex-col max-w-[150px] ml-8 gap-3">
                <Link
                  href="/"
                  className="rounded-none bg-black px-6 py-2 text-center text-sm font-semibold text-white"
                >
                  Home
                </Link>
                <Link
                  href="/how-it-works"
                  className="rounded-none border border-black/30 px-6 py-2 text-center text-sm font-medium text-black"
                >
                  How it Works
                </Link>
                <Link
                  href="/job-boards"
                  className="rounded-none border border-black/30 px-6 py-2 text-center text-sm font-medium text-black"
                >
                  Job Boards
                </Link>
              </div>
            </div>

            <div >
              <LeftPromoCard delay={0.15} />
            </div>
          </aside>
        </FadeIn>

        {/* Main content */}
        <div className="flex justify-start gap-8 lg:gap-24 flex-col flex-1 bg-white max-md:border-none border-l border-slate-200/50 py-12 lg:py-24">
          <header className="flex justify-end">
            <nav className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium">
              <Link href="/for-talent" className="text-black/70 hover:text-black">
                For Talent
              </Link>
              <Link href="/for-companies" className="text-black/70 hover:text-black">
                For Companies
              </Link>
              <Link href="/why-us" className="text-black/70 hover:text-black">
                Why With Us
              </Link>
              <Link
                href="/get-started"
                className="rounded-none bg-black px-5 py-2 text-white hover:opacity-90"
              >
                Get Started
              </Link>
            </nav>
          </header>

          <main>
            <div className="max-w-7xl mx-auto flex flex-col gap-12 lg:gap-24">
              <FadeIn delay={0.05}>
                <h1
                  className="text-4xl lg:text-6xl xl:text-7xl font-black leading-[0.95] tracking-wide text-black pl-2"
                >
                  Get Connected To
                  <br />
                  Top 500 Companies
                </h1>
              </FadeIn>

              <div className="mt-8">
                <HeroVisual delay={0.12} />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
