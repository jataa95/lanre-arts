import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ImageReveal from "@/components/ImageReveal";
import { journal, getPost, getWork } from "@/data/site";

export function generateStaticParams() {
  return journal.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, openGraph: { images: [post.cover] } };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const work = post.work && getWork(post.work);
  const others = journal.filter((p) => p.slug !== post.slug);

  return (
    <article className="px-4 pb-[14vh] pt-28 md:px-5">
      <Reveal className="mx-auto max-w-5xl text-center">
        <p className="label uppercase text-mute">
          <Link href="/journal" className="link-underline">Journal</Link> / {post.kicker} / {post.date}
        </p>
        <h1 className="serif-display mx-auto mt-6 max-w-[18ch] text-[clamp(2.8rem,6vw,6.5rem)]">{post.title}</h1>
        <p className="mx-auto mt-6 max-w-md font-serif text-[22px] italic text-ink/75">{post.excerpt}</p>
      </Reveal>

      <div className="mx-auto mt-14 max-w-3xl">
        <ImageReveal src={post.cover} alt="" width={1080} height={1440} sizes="(min-width: 768px) 768px, 100vw" priority />
      </div>

      <div className="mx-auto mt-14 max-w-xl space-y-5 font-serif text-[22px] leading-[1.45]">
        {post.body.map((para) => (
          <Reveal key={para} as="p">{para}</Reveal>
        ))}
      </div>

      {post.video && (
        <Reveal className="mx-auto mt-14 max-w-sm">
          <video src={post.video.src} poster={post.video.poster} controls playsInline preload="metadata" className="aspect-[9/16] w-full bg-ink object-cover" />
        </Reveal>
      )}

      {post.images?.length > 0 && (
        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-1.5 sm:grid-cols-2">
          {post.images.map((img, i) => (
            <div key={img.src} className={i % 2 ? "sm:mt-24" : ""}>
              <ImageReveal src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[4/5]" />
            </div>
          ))}
        </div>
      )}

      {work && (
        <Reveal className="mx-auto mt-16 max-w-xl text-center">
          <Link href={`/works/${work.slug}`} className="label inline-flex border border-ink px-4 py-3 transition-colors hover:bg-ink hover:text-bone">
            View {work.title} →
          </Link>
        </Reveal>
      )}

      <nav className="mt-[16vh] border-t border-ink/15 pt-5" aria-label="More from the journal">
        <p className="label mb-6 uppercase text-mute">More from the journal</p>
        <ul>
          {others.map((p) => (
            <li key={p.slug} className="border-b border-ink/15">
              <Link href={`/journal/${p.slug}`} className="group flex items-baseline justify-between gap-6 py-4">
                <span className="serif-display text-[clamp(1.8rem,3.4vw,3.4rem)] group-hover:italic">{p.title}</span>
                <span className="label shrink-0 text-mute">{p.kicker}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
