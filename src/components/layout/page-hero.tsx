import { cn } from "@/lib/utils";
import { Container } from "./container";
import { DecoBars } from "./deco-bars";
import { DiamondImage } from "./diamond-image";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  titleLight?: string;
  description: string;
  image?: string;
  imageAlt?: string;
  className?: string;
};

// Light, brochure-style page header: spaced eyebrow, two-tone title, teal bar,
// and a photo in a rounded-diamond frame.
export function PageHero({
  eyebrow,
  title,
  titleLight,
  description,
  image,
  imageAlt = "",
  className,
}: PageHeroProps) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-clinic-mist", className)}>
      <DecoBars />
      <Container className="grid items-center gap-6 py-14 md:grid-cols-[1.05fr_0.95fr] md:py-16">
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className="editorial-eyebrow animate-rise">{eyebrow}</p>
          ) : null}
          <h1
            className="animate-rise mt-3 text-[2.5rem] font-extrabold leading-[1.04] text-foreground md:text-6xl"
            style={{ ["--rise-delay" as string]: "0.08s" }}
          >
            {title}
            {titleLight ? <span className="title-light">{titleLight}</span> : null}
          </h1>
          <span className="title-bar animate-rise" style={{ ["--rise-delay" as string]: "0.14s" }} aria-hidden="true" />
          <p
            className="animate-rise mt-6 text-base leading-8 text-muted-foreground md:text-lg"
            style={{ ["--rise-delay" as string]: "0.2s" }}
          >
            {description}
          </p>
        </div>
        {image ? (
          <DiamondImage
            src={image}
            alt={imageAlt}
            priority
            className="mx-auto w-full max-w-[22rem] md:max-w-[30rem]"
          />
        ) : null}
      </Container>
    </section>
  );
}
