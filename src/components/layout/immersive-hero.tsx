import Image from "next/image";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "./container";
import { DecoBars } from "./deco-bars";

type HeroAction = { label: string; href: string; icon?: ReactNode };

type ImmersiveHeroProps = {
  eyebrow?: string;
  title: string;
  titleLight?: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
};

export function ImmersiveHero({
  eyebrow,
  title,
  titleLight,
  description,
  image,
  imageAlt,
  primaryAction,
  secondaryAction,
}: ImmersiveHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-clinic-ink text-white">
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          className="animate-slow-zoom object-cover"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(100deg,rgba(10,51,64,0.95),rgba(10,51,64,0.8)_45%,rgba(5,126,145,0.35))]" />
      <DecoBars tone="dark" className="-z-10" />

      <Container className="grid min-h-[78svh] items-end pb-14 pt-24 md:min-h-[82svh] md:pb-20">
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="editorial-eyebrow animate-rise text-clinic-aqua">{eyebrow}</p>
          ) : null}
          <h1
            className="editorial-hero-title animate-rise mt-4"
            style={{ ["--rise-delay" as string]: "0.1s" }}
          >
            {title}
            {titleLight ? <span className="title-light">{titleLight}</span> : null}
          </h1>
          <span
            className="title-bar animate-rise bg-clinic-aqua"
            style={{ ["--rise-delay" as string]: "0.18s" }}
            aria-hidden="true"
          />
          <p
            className="animate-rise mt-6 max-w-xl text-lg leading-8 text-white/85 md:text-xl"
            style={{ ["--rise-delay" as string]: "0.26s" }}
          >
            {description}
          </p>
          {primaryAction || secondaryAction ? (
            <div
              className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row"
              style={{ ["--rise-delay" as string]: "0.34s" }}
            >
              {primaryAction ? (
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <a href={primaryAction.href}>
                    {primaryAction.icon}
                    {primaryAction.label}
                  </a>
                </Button>
              ) : null}
              {secondaryAction ? (
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="w-full bg-white/10 text-white border border-white/30 backdrop-blur hover:bg-white hover:text-clinic-ink sm:w-auto"
                >
                  <a href={secondaryAction.href}>
                    {secondaryAction.icon}
                    {secondaryAction.label}
                  </a>
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
