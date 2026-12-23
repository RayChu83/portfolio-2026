"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { RetroComputer, ToyRobot } from "kubai-icons-react/duotone";
import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import amazonLogo from "../../../public/amazon/Amazon_icon.png";
import blitzLogo from "../../../public/blitz/blitz_logo.png";
import profileIcon from "../../../public/icon-192.png";
import unleveredLogo from "../../../public/unlevered/unlevered_logo.png";
import { Tooltip } from "@/components/ui/tooltip-card";
import BlitzShowcase from "./BlitzShowcase";
import UnleveredShowcase from "./UnleveredShowcase";
import ShowcaseWrapper from "./ShowcaseWrapper";

gsap.registerPlugin(useGSAP);

const PREVIOUS_COMPANIES = [
  {
    name: "Blitz",
    domain: "useblitz.co",
    logo: blitzLogo,
    Showcase: BlitzShowcase,
  },
  {
    name: "Unlevered",
    domain: "unlevered.ai",
    logo: unleveredLogo,
    Showcase: UnleveredShowcase,
  },
];

const SECTION_LABEL_CLASS =
  "text-[clamp(0.875rem,1.15vw,1.125rem)] tracking-tight text-neutral-500";
const COMPANY_LIST_CLASS =
  "mt-4 font-aeonik-regular text-[1.75rem] lg:text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.15] text-neutral-500";
const COMPANY_ROW_CLASS =
  "group flex w-fit flex-wrap items-baseline gap-x-[0.5em] transition-colors duration-200 hover:text-neutral-700 motion-reduce:transition-none";

/** A company's logo, name and domain. Expects a `COMPANY_ROW_CLASS` parent. */
function CompanyLabel({
  name,
  domain,
  logo,
}: {
  name: string;
  domain: string;
  logo: StaticImageData;
}) {
  return (
    <>
      <Image
        src={logo}
        alt=""
        aria-hidden
        className="-mr-[0.25em] inline-block size-[0.9em] self-center rounded-[22%] object-cover mix-blend-multiply saturate-0 transition-[filter] duration-200 group-hover:saturate-100 group-focus-visible:saturate-100 motion-reduce:transition-none"
      />{" "}
      {name}{" "}
      <span className="text-[0.4em] tracking-normal text-neutral-300 transition-colors duration-200 group-hover:text-neutral-400 group-focus-visible:text-neutral-400 motion-reduce:transition-none">
        {domain}
      </span>
    </>
  );
}

/**
 * The page's greeting, which cascades in line by line on load — each line
 * rising into focus with a short stagger, the icons popping in as a separate
 * accent beat, the location line closing things out with its underline. It
 * plays once and then stays put; scrolling doesn't animate it.
 */
export default function Header() {
  const ref = useRef<HTMLElement>(null);
  // The Kubai icons play their motion (the computer switching on, the
  // sparkles turning) once, as they land, and then hold the end pose. They
  // run with `trigger="none"`, so nothing ever plays it back or replays it.
  const [computerOn, setComputerOn] = useState(false);
  const [sparklesOn, setSparklesOn] = useState(false);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      const switchOn: Record<string, () => void> = {
        computer: () => setComputerOn(true),
        sparkles: () => setSparklesOn(true),
      };

      // No entrance under reduced motion, so show the end pose right away.
      // The Kubai runtime also respects the setting and jumps straight there.
      media.add("(prefers-reduced-motion: reduce)", () => {
        Object.values(switchOn).forEach((on) => on());
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        // The load-in: every word and icon cascades in as its own beat, in
        // document order, instead of three big line-groups revealing
        // together. Text words resolve via blur + rise + fade — never a
        // clip-path or mask sweep, which have a hard binary edge (clipped vs.
        // not) with no feathering, so a sweep reads as a literal line cutting
        // through the glyphs as it travels. Blur/opacity/y all vary
        // uniformly across the whole word instead, so there's no boundary to
        // see. Icons get a separate scale/rotate pop, and — sharing no
        // clipped ancestor with the text — their `back.out` overshoot is
        // never cut off at a box edge either.
        const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
        const pieces = Array.from(
          ref.current?.querySelectorAll<HTMLElement | SVGSVGElement>(
            ".hero-word, .hero-icon",
          ) ?? [],
        );
        const WORD_STAGGER = 0.07;

        pieces.forEach((el, i) => {
          if (el.classList.contains("hero-icon")) {
            entrance.fromTo(
              el,
              { scale: 0, rotate: -18, opacity: 0 },
              {
                scale: 1,
                rotate: 0,
                opacity: 1,
                duration: 0.55,
                ease: "back.out(2.4)",
              },
              i * WORD_STAGGER,
            );
            // Start the icon's own motion once the pop is mostly done, so
            // the two read as one beat instead of fighting over the frame.
            const on = el.dataset.switchOn && switchOn[el.dataset.switchOn];
            if (on) entrance.call(on, [], i * WORD_STAGGER + 0.35);
          } else {
            entrance.fromTo(
              el,
              { y: 26, opacity: 0, filter: "blur(8px)" },
              { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.65 },
              i * WORD_STAGGER,
            );
          }
        });

        entrance
          .set(".hero-word", { filter: "none" })
          .fromTo(
            ".hero-sub",
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5 },
            "-=0.35",
          )
          .fromTo(
            ".hero-underline",
            { scaleX: 0, transformOrigin: "left" },
            { scaleX: 1, duration: 0.45, ease: "power2.inOut" },
            "-=0.2",
          );

        return () => entrance.kill();
      });

      return () => media.revert();
    },
    { scope: ref },
  );

  return (
    <header
      ref={ref}
      className="pt-[25dvh] px-6 sm:px-12 lg:px-20 2xl:px-32 grid grid-cols-1 content-start items-center lg:grid-cols-2 lg:gap-x-12"
    >
      <div className="@container">
        <h1 className="text-left font-aeonik-regular tracking-tighter flex flex-col">
          <span className="text-neutral-900 whitespace-nowrap leading-[1.2] text-[clamp(1.25rem,9.5cqw,3.5rem)] lg:text-[clamp(1.25rem,9.5cqw,5rem)]">
            <span className="hero-word inline-block">Ray</span>{" "}
            <span className="hero-word inline-block">Chu</span>{" "}
            <Image
              src={profileIcon}
              alt=""
              aria-hidden
              className="hero-icon inline-block size-[1em] rounded-[32%] [corner-shape:squircle] object-cover align-[-0.2em] mx-[0.05em]"
            />{" "}
            <span className="hero-word inline-block">is</span>{" "}
            <span className="hero-word inline-block">a</span>{" "}
          </span>{" "}
          <span className="text-neutral-900 whitespace-nowrap leading-[1.2] text-[clamp(1.25rem,9.5cqw,3.5rem)] lg:text-[clamp(1.25rem,9.5cqw,5rem)]">
            <span className="hero-word inline-block">Software</span>{" "}
            <span className="whitespace-nowrap">
              <span className="hero-word inline-block">Engineer</span>{" "}
              <RetroComputer
                size="1em"
                color="#052e16"
                trigger="none"
                hover={computerOn}
                data-switch-on="computer"
                className="hero-icon inline-block align-[-0.2em]"
              />
            </span>
          </span>{" "}
          <span className="text-neutral-900 whitespace-nowrap leading-[1.2] text-[clamp(1.25rem,9.5cqw,3.5rem)] lg:text-[clamp(1.25rem,9.5cqw,5rem)]">
            <span className="hero-word inline-block">Building</span>{" "}
            <span className="hero-word inline-block">with</span>{" "}
            <span className="whitespace-nowrap">
              <span className="hero-word inline-block">AI</span>{" "}
              <ToyRobot
                size="1em"
                color="#1e1b4b"
                trigger="none"
                hover={sparklesOn}
                data-switch-on="sparkles"
                className="hero-icon inline-block align-[-0.2em]"
              />
            </span>
          </span>
        </h1>
      </div>
      <div className="hero-sub relative z-20 mt-12 flex flex-col gap-8 lg:mt-0 lg:gap-10">
        <section aria-labelledby="incoming-summer-2027">
          <p id="incoming-summer-2027" className={SECTION_LABEL_CLASS}>
            Incoming Summer 2027
          </p>
          <ul className={COMPANY_LIST_CLASS}>
            <li className="select-none">
              <div className={COMPANY_ROW_CLASS}>
                <CompanyLabel
                  name="Amazon"
                  domain="amazon.com"
                  logo={amazonLogo}
                />
              </div>
            </li>
          </ul>
        </section>
        <section aria-labelledby="previously-built-at">
          <p id="previously-built-at" className={SECTION_LABEL_CLASS}>
            Previously built at
          </p>
          <ul className={COMPANY_LIST_CLASS}>
            {PREVIOUS_COMPANIES.map(({ name, domain, logo, Showcase }) => (
              <li key={name} className="select-none">
                <Tooltip
                  containerClassName={`${COMPANY_ROW_CLASS} rounded-md outline-none focus-visible:text-neutral-700 focus-visible:ring-2 focus-visible:ring-neutral-300`}
                  content={
                    <ShowcaseWrapper
                      name={name}
                      domain={domain}
                      logo={logo}
                      Showcase={Showcase}
                    />
                  }
                >
                  <CompanyLabel name={name} domain={domain} logo={logo} />
                </Tooltip>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </header>
  );
}
