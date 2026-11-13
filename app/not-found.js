import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] flex-col items-start justify-end px-4 pb-[12vh] md:px-5">
      <h1 className="serif-display text-[clamp(4rem,14vw,16rem)]">
        Not <em>yet.</em>
      </h1>
      <p className="mt-6 max-w-md text-mute">This page is still becoming. Try the works instead.</p>
      <Link href="/works" className="label mt-8 border border-ink px-4 py-3 transition-colors hover:bg-ink hover:text-bone">
        View works
      </Link>
    </div>
  );
}
