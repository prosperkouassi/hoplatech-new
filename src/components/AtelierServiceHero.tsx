import { atelierBoardSizes } from "@/components/AtelierWorkbench";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import AtelierPageHero from "./AtelierPageHero";

type HeroLink = { href: string; label: string };

type AtelierServiceHeroProps = {
  pathname: string;
  eyebrow: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  primaryLink: HeroLink;
  secondaryLink: HeroLink;
};

export default function AtelierServiceHero({
  pathname,
  eyebrow,
  title,
  description,
  image,
  primaryLink,
  secondaryLink,
}: AtelierServiceHeroProps) {
  return (
    <AtelierPageHero
      pathname={pathname}
      titleId="service-hero-title"
      eyebrow={eyebrow}
      title={title}
      description={<p>{description}</p>}
      actions={
        <>
          <a href={primaryLink.href}>
            {primaryLink.label} <ArrowRight size={18} aria-hidden="true" />
          </a>
          <Link href={secondaryLink.href}>
            {secondaryLink.label} <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </>
      }
      board={
        <Image
          src={image.src}
          alt={image.alt}
          width={1536}
          height={1024}
          loading="eager"
          sizes={atelierBoardSizes}
        />
      }
    />
  );
}
