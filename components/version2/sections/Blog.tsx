import { Eyebrow, Section } from "@/components/version2/site/Section";
import { blog } from "@/lib/version2-content";

/** Palette3 blog teasers. The posts are not written yet, so the cards don't link anywhere. */
export function Blog() {
  return (
    <Section id="blog" className="border-t border-line pt-12 sm:pt-16">
      <Eyebrow>{blog.eyebrow}</Eyebrow>
      <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-mist sm:text-5xl">{blog.title}</h2>
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {blog.posts.map((post) => (
          <li key={post.title} className="flex flex-col rounded-xl border border-line bg-panel p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-lavender">{post.topic}</p>
            <h3 className="mt-3 font-heading text-xl font-semibold leading-snug text-mist">{post.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.summary}</p>
            <p className="mt-auto pt-5 text-xs font-semibold text-muted-foreground">{blog.status}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
