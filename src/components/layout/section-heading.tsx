import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  /** Lighter second half of the title, as in the brochure ("About" + "Oleander"). */
  titleLight?: string;
  description?: string;
  align?: "left" | "center";
  inverse?: boolean;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  titleLight,
  description,
  align = "left",
  inverse = false,
  as: Heading = "h2",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}
      data-reveal
    >
      {eyebrow ? (
        <p className={cn("editorial-eyebrow", inverse && "text-clinic-aqua")}>{eyebrow}</p>
      ) : null}
      <Heading
        id={id}
        className={cn(
          "mt-3 text-[2rem] font-extrabold leading-[1.08] md:text-5xl",
          inverse ? "text-white" : "text-foreground",
        )}
      >
        {title}
        {titleLight ? <span className="title-light">{titleLight}</span> : null}
      </Heading>
      <span
        className={cn("title-bar", align === "center" && "mx-auto", inverse && "bg-clinic-aqua")}
        aria-hidden="true"
      />
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-8 md:text-lg",
            inverse ? "text-white/80" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
