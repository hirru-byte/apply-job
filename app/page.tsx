import Link from 'next/link';
import { FadeIn } from '@/components/ui/fade-in';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-4 p-8">
      <FadeIn>
        <h1 className="text-3xl font-bold">Next.js App Router Starter</h1>
      </FadeIn>
      <FadeIn delay={0.1}>
        <p className="text-gray-600">A basic file structure with pages, API route, and shared utils.</p>
      </FadeIn>
      <FadeIn delay={0.2}>
        <nav className="flex gap-4">
          <Link href="/about" className="underline">About</Link>
          <Link href="/dashboard" className="underline">Dashboard</Link>
        </nav>
      </FadeIn>
    </main>
  );
}
