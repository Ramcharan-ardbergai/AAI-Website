import { notFound } from "next/navigation";
import { NanoHome } from "@/components/nano/NanoHome";
import { getPalette, palette1 } from "@/lib/palettes";

export function generateStaticParams() {
  return palette1.filter(({ slug }) => slug !== "graphite").map(({ slug }) => ({ palette: slug }));
}

export default async function PalettePage({ params }: PageProps<"/palette/[palette]">) {
  const { palette: slug } = await params;
  const palette = getPalette(slug);

  if (!palette || palette.slug === "graphite") notFound();

  return <NanoHome hero="ab" />;
}
