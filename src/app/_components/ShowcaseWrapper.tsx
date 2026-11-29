import Image, { StaticImageData } from "next/image";
import type { ComponentType } from "react";

export default function ShowcaseWrapper({
  name,
  domain,
  logo,
  Showcase,
}: {
  name: string;
  domain: string;
  logo: StaticImageData;
  Showcase: ComponentType<{ variant: "tooltip" }>;
}) {
  return (
    <div className="group flex flex-col gap-3 rounded-md outline-none transition-colors duration-200 hover:text-neutral-700 focus-visible:text-neutral-700 focus-visible:ring-2 focus-visible:ring-neutral-300 motion-reduce:transition-none">
      <Showcase variant="tooltip" />
      <div className="flex items-center justify-between flex-wrap gap-x-4 gap-y-1.5">
        <div className="flex items-center gap-1 text-lg leading-none">
          <Image
            src={logo}
            alt={name}
            aria-hidden
            className="inline-block size-6 shrink-0 rounded-[22%] object-cover mix-blend-multiply saturate-0 transition-[filter] duration-200 group-hover:saturate-100 group-focus-visible:saturate-100 motion-reduce:transition-none"
          />
          {name}
        </div>
        <span className="text-neutral-300">{domain}</span>
      </div>
    </div>
  );
}
