import Link from "next/link";

// Read down like an eye chart: each line is smaller and sharper than the last.
export default function NotFound() {
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24">
      <p aria-hidden className="font-display text-[8rem] leading-none text-cv-ink opacity-70 blur-[10px] sm:text-[11rem]">404</p>
      <h1 className="mt-6 font-display text-3xl font-normal text-cv-ink sm:text-5xl">We can&rsquo;t see that page either</h1>
      <p className="mx-auto mt-5 max-w-md text-lg text-cv-ink-muted">The address may be mistyped, or the page has moved.</p>
      <p className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-lg">
        <Link href="/" className="font-semibold text-cv-teal underline underline-offset-4">Home page</Link>
        <Link href="/#book" className="font-semibold text-cv-teal underline underline-offset-4">Book an exam</Link>
      </p>
    </main>
  );
}
