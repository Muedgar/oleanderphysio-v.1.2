import Image from "next/image";
import Link from "next/link";

import {
  brandAssets,
  clinics,
  footerNavigation,
  imageAltText,
  siteConfig,
} from "../../../content";
import { Separator } from "@/components/ui/separator";
import { ClinicCompact } from "@/components/clinic/clinic-card";
import { SocialLinks } from "@/components/social/social-links";

export default function Footer() {
  return (
    <footer className="bg-[#0b1f1f] pb-20 text-white md:pb-0">
      <div className="container py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <Link
              href="/"
              className="focus-ring inline-flex rounded-md"
              aria-label={`${siteConfig.name} home`}
            >
              <Image
                src={brandAssets.logoWhite}
                alt={imageAltText.logo}
                width={258}
                height={92}
                className="h-14 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/75">
              A growing rehabilitation provider. {siteConfig.clinicsLine}
            </p>
            <SocialLinks tone="inverse" className="mt-4 -ml-2" />
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {clinics.map((clinic) => (
              <ClinicCompact key={clinic.id} clinic={clinic} />
            ))}
          </div>
        </div>

        <Separator className="my-10 bg-white/14" />

        <nav aria-label="Footer" className="grid gap-8 sm:grid-cols-3">
          {footerNavigation.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-bold uppercase text-primary">{group.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.href}`}>
                    <Link
                      href={link.href}
                      className="text-sm leading-6 text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <Separator className="my-8 bg-white/14" />

        <div className="flex flex-col gap-3 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex gap-4">
            <Link href="/privacy/" className="hover:text-white">
              Privacy notice
            </Link>
            <span>{siteConfig.tagline}</span>
          </p>
        </div>

        <p className="mt-8 text-center text-[11px] italic text-white/25 transition-colors hover:text-white/60">
          &ldquo;Commit to the LORD whatever you do, and he will establish your plans.&rdquo; Proverbs 16:3 (NIV)
        </p>
      </div>
    </footer>
  );
}
