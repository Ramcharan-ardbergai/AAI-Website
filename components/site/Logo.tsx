import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="#about" className="site-brand flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lavender">
      <Image src="/logo.png" alt="" width={34} height={24} priority className="site-logo-mark" />
      <span className="company-logo-mark" aria-hidden="true" />
      <span className="site-brand-name font-heading font-bold text-mist">
        Ardberg<span className="text-lavender">AI</span>
      </span>
      <span className="sr-only">ArdbergAI home</span>
    </Link>
  );
}
