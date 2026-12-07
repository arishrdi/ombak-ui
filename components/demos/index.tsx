"use client";

import { WaveBackground } from "@/registry/ombak/wave-background/wave-background";
import { TextReveal } from "@/registry/ombak/text-reveal/text-reveal";
import { ScrambleText } from "@/registry/ombak/scramble-text/scramble-text";
import { RollingText } from "@/registry/ombak/rolling-text/rolling-text";
import { CountUp } from "@/registry/ombak/count-up/count-up";
import { Marquee } from "@/registry/ombak/marquee/marquee";
import { StackCards } from "@/registry/ombak/stack-cards/stack-cards";
import { ImageReveal } from "@/registry/ombak/image-reveal/image-reveal";
import { MagneticButton } from "@/registry/ombak/magnetic-button/magnetic-button";
import { TiltCard } from "@/registry/ombak/tilt-card/tilt-card";
import { RippleGrid } from "@/registry/ombak/ripple-grid/ripple-grid";
import { Bubbles } from "@/registry/ombak/bubbles/bubbles";
import { WaveText } from "@/registry/ombak/wave-text/wave-text";
import { Typewriter } from "@/registry/ombak/typewriter/typewriter";
import { HighlightText } from "@/registry/ombak/highlight-text/highlight-text";
import { VelocitySkew } from "@/registry/ombak/velocity-skew/velocity-skew";
import { HorizontalScroll } from "@/registry/ombak/horizontal-scroll/horizontal-scroll";
import { ParallaxImage } from "@/registry/ombak/parallax-image/parallax-image";
import { GlowCard } from "@/registry/ombak/glow-card/glow-card";
import { RippleButton } from "@/registry/ombak/ripple-button/ripple-button";
import { HoverPreview } from "@/registry/ombak/hover-preview/hover-preview";
import { CustomCursor } from "@/registry/ombak/custom-cursor/custom-cursor";
import { Caustics } from "@/registry/ombak/caustics/caustics";
import { CurrentLines } from "@/registry/ombak/current-lines/current-lines";
import { SplitFlap } from "@/registry/ombak/split-flap/split-flap";
import { Odometer } from "@/registry/ombak/odometer/odometer";
import { GradientText } from "@/registry/ombak/gradient-text/gradient-text";
import { ShimmerText } from "@/registry/ombak/shimmer-text/shimmer-text";
import { MagnifyDock } from "@/registry/ombak/magnify-dock/magnify-dock";
import { TorchReveal } from "@/registry/ombak/torch-reveal/torch-reveal";
import { SwipeStack } from "@/registry/ombak/swipe-stack/swipe-stack";
import { SplashButton } from "@/registry/ombak/splash-button/splash-button";
import { ShinyButton } from "@/registry/ombak/shiny-button/shiny-button";
import { BorderBeam } from "@/registry/ombak/border-beam/border-beam";
import { HoldButton } from "@/registry/ombak/hold-button/hold-button";
import { CopyButton } from "@/registry/ombak/copy-button/copy-button";
import { LikeButton } from "@/registry/ombak/like-button/like-button";
import { SlideButton } from "@/registry/ombak/slide-button/slide-button";
import { ArrowButton } from "@/registry/ombak/arrow-button/arrow-button";
import { SonarButton } from "@/registry/ombak/sonar-button/sonar-button";
import { FillButton } from "@/registry/ombak/fill-button/fill-button";
import { StatusButton } from "@/registry/ombak/status-button/status-button";
import { FlipCard } from "@/registry/ombak/flip-card/flip-card";
import { ExpandCard } from "@/registry/ombak/expand-card/expand-card";
import { DepthGrid } from "@/registry/ombak/depth-grid/depth-grid";
import { FanCards } from "@/registry/ombak/fan-cards/fan-cards";
import { Book3D } from "@/registry/ombak/book-3d/book-3d";
import { DepthCard } from "@/registry/ombak/depth-card/depth-card";
import { CaptionCard } from "@/registry/ombak/caption-card/caption-card";
import { WaveCard } from "@/registry/ombak/wave-card/wave-card";
import { ScratchCard } from "@/registry/ombak/scratch-card/scratch-card";
import { ScatterPhotos } from "@/registry/ombak/scatter-photos/scatter-photos";
import { WaveLoader } from "@/registry/ombak/wave-loader/wave-loader";
import { Skeleton } from "@/registry/ombak/skeleton/skeleton";
import { ProgressRing } from "@/registry/ombak/progress-ring/progress-ring";
import { TypingDots } from "@/registry/ombak/typing-dots/typing-dots";
import { TideProgress } from "@/registry/ombak/tide-progress/tide-progress";
import { OrbitSpinner } from "@/registry/ombak/orbit-spinner/orbit-spinner";
import { StatusDot } from "@/registry/ombak/status-dot/status-dot";
import { LiquidLoader } from "@/registry/ombak/liquid-loader/liquid-loader";
import { Steps } from "@/registry/ombak/steps/steps";
import { Countdown } from "@/registry/ombak/countdown/countdown";
import { AnimatedTabs } from "@/registry/ombak/animated-tabs/animated-tabs";
import { FloatingNav } from "@/registry/ombak/floating-nav/floating-nav";
import { MorphMenu } from "@/registry/ombak/morph-menu/morph-menu";
import { SegmentedControl } from "@/registry/ombak/segmented-control/segmented-control";
import { ScrollSpy } from "@/registry/ombak/scroll-spy/scroll-spy";
import { HoverNav } from "@/registry/ombak/hover-nav/hover-nav";
import { BottomBar } from "@/registry/ombak/bottom-bar/bottom-bar";
import { Accordion } from "@/registry/ombak/accordion/accordion";
import { Pagination } from "@/registry/ombak/pagination/pagination";
import { DropdownMenu } from "@/registry/ombak/dropdown-menu/dropdown-menu";
import { MorphingText } from "@/registry/ombak/morphing-text/morphing-text";
import { ScrollWords } from "@/registry/ombak/scroll-words/scroll-words";
import { GlitchText } from "@/registry/ombak/glitch-text/glitch-text";
import { AssembleText } from "@/registry/ombak/assemble-text/assemble-text";
import { SwellText } from "@/registry/ombak/swell-text/swell-text";
import { OrbitText } from "@/registry/ombak/orbit-text/orbit-text";
import { WaveUnderline } from "@/registry/ombak/wave-underline/wave-underline";
import { RotatingWords } from "@/registry/ombak/rotating-words/rotating-words";
import { TideText } from "@/registry/ombak/tide-text/tide-text";
import { CurvedMarquee } from "@/registry/ombak/curved-marquee/curved-marquee";
import { FloatingInput } from "@/registry/ombak/floating-input/floating-input";
import { OtpInput } from "@/registry/ombak/otp-input/otp-input";
import { PasswordInput } from "@/registry/ombak/password-input/password-input";
import { ToggleSwitch } from "@/registry/ombak/toggle-switch/toggle-switch";
import { RangeSlider } from "@/registry/ombak/range-slider/range-slider";
import { FileDropzone } from "@/registry/ombak/file-dropzone/file-dropzone";
import { TagInput } from "@/registry/ombak/tag-input/tag-input";
import { StarRating } from "@/registry/ombak/star-rating/star-rating";
import { NumberStepper } from "@/registry/ombak/number-stepper/number-stepper";
import { ExpandSearch } from "@/registry/ombak/expand-search/expand-search";
import { Toaster, toast } from "@/registry/ombak/toast-stack/toast-stack";
import { RippleDialog } from "@/registry/ombak/ripple-dialog/ripple-dialog";
import { DriftTooltip } from "@/registry/ombak/drift-tooltip/drift-tooltip";
import { TideDrawer } from "@/registry/ombak/tide-drawer/tide-drawer";
import { BloomPopover } from "@/registry/ombak/bloom-popover/bloom-popover";
import { Aurora } from "@/registry/ombak/aurora/aurora";
import { LightRays } from "@/registry/ombak/light-rays/light-rays";
import { Plankton } from "@/registry/ombak/plankton/plankton";
import { RainRipples } from "@/registry/ombak/rain-ripples/rain-ripples";
import { DotSwell } from "@/registry/ombak/dot-swell/dot-swell";
import { ScrollDepth } from "@/registry/ombak/scroll-depth/scroll-depth";
import { WaveProgress } from "@/registry/ombak/wave-progress/wave-progress";
import { WaveMaskReveal } from "@/registry/ombak/wave-mask-reveal/wave-mask-reveal";
import { TideTimeline } from "@/registry/ombak/tide-timeline/tide-timeline";
import { TideNumber } from "@/registry/ombak/tide-number/tide-number";
import { SunkenText } from "@/registry/ombak/sunken-text/sunken-text";
import { WaveCompare } from "@/registry/ombak/wave-compare/wave-compare";
import { DriftCarousel } from "@/registry/ombak/drift-carousel/drift-carousel";
import { DemoCursor } from "@/registry/ombak/demo-cursor/demo-cursor";
import { WakeTrail } from "@/registry/ombak/wake-trail/wake-trail";
import { RippleImage } from "@/registry/ombak/ripple-image/ripple-image";
import { SwellChart } from "@/registry/ombak/swell-chart/swell-chart";
import { useEffect, useRef, useState } from "react";

/* Live demos shown in the docs. Each one is also what the "Usage" snippet describes. */

export function WaveBackgroundDemo() {
  return (
    <WaveBackground className="flex h-[420px] w-full items-start justify-center rounded-xl bg-[#071a2b] pt-20" blur={2}>
      <div className="text-center">
        <p className="font-display text-5xl font-bold tracking-tight text-white md:text-6xl">Ride the wave.</p>
        <p className="mt-3 text-sm text-white/70">Move your cursor across the water.</p>
      </div>
    </WaveBackground>
  );
}

export function TextRevealDemo() {
  return (
    <div className="flex min-h-[320px] w-full max-w-2xl flex-col justify-center gap-8 px-6">
      <TextReveal as="h3" split="lines" trigger="load" className="font-display text-4xl font-bold tracking-tight md:text-5xl">
        Motion that makes your site feel alive.
      </TextReveal>
      <TextReveal as="p" split="words" blur trigger="load" delay={0.4} className="text-lg text-muted-foreground">
        Every word arrives a beat after the last, softly coming into focus.
      </TextReveal>
    </div>
  );
}

export function ScrambleTextDemo() {
  return (
    <div className="grid w-full max-w-xl gap-4 px-6 sm:grid-cols-2">
      {["SYSTEM ONLINE", "HOVER ME", "ACCESS GRANTED", "DEPLOYING"].map((t) => (
        <div key={t} className="rounded-xl border bg-card px-5 py-8">
          <ScrambleText text={t} className="text-xl font-semibold" />
        </div>
      ))}
    </div>
  );
}

export function RollingTextDemo() {
  return (
    <nav className="flex flex-wrap items-center justify-center gap-8 font-display text-4xl font-bold tracking-tight md:text-5xl">
      {["Work", "Studio", "Journal", "Contact"].map((t) => (
        <a key={t} href="#" onClick={(e) => e.preventDefault()} className="group/roll">
          <RollingText text={t} />
        </a>
      ))}
    </nav>
  );
}

export function CountUpDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-8 px-6 sm:grid-cols-3">
      {[
        { value: 12480, suffix: "+", label: "developers" },
        { value: 98.6, decimals: 1, suffix: "%", label: "uptime" },
        { value: 2.4, decimals: 1, prefix: "$", suffix: "M", label: "raised" },
      ].map(({ label, ...p }) => (
        <div key={label} className="border-t pt-4">
          <CountUp {...p} className="font-display text-5xl font-bold tracking-tight" />
          <p className="mt-2 text-sm text-muted-foreground">{label}</p>
        </div>
      ))}
    </div>
  );
}

export function MarqueeDemo() {
  const words = ["Smooth", "Kinetic", "Tactile", "Alive", "Fluid"];
  return (
    <div className="w-full space-y-4">
      <Marquee speed={60}>
        {words.map((w) => (
          <span key={w} className="flex items-center gap-12 font-display text-5xl font-bold tracking-tight">
            {w}
            <span className="text-surf">✦</span>
          </span>
        ))}
      </Marquee>
      <Marquee speed={45} direction="right" gap="1rem">
        {["Next.js", "React", "GSAP", "Tailwind", "TypeScript", "shadcn"].map((w) => (
          <span key={w} className="rounded-full border bg-card px-5 py-2 text-sm font-medium">
            {w}
          </span>
        ))}
      </Marquee>
    </div>
  );
}

export function StackCardsDemo() {
  const cards = [
    ["#2dd4bf", "01", "Discover"],
    ["#0ea5e9", "02", "Design"],
    ["#f97362", "03", "Develop"],
    ["#f4f1ea", "04", "Deliver"],
  ];
  return (
    <div className="w-full px-4 py-10">
      <p className="mb-6 text-center text-sm text-muted-foreground">Scroll the page ↓</p>
      <StackCards top="15vh">
        {cards.map(([bg, n, t]) => (
          <div
            key={n}
            className="flex h-72 flex-col justify-between rounded-2xl p-8 text-[#0b1f33]"
            style={{ background: bg }}
          >
            <span className="font-mono text-sm">{n} / 04</span>
            <span className="font-display text-5xl font-bold tracking-tight md:text-6xl">{t}</span>
          </div>
        ))}
      </StackCards>
    </div>
  );
}

export function ImageRevealDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-4 px-6 sm:grid-cols-3">
      {(["up", "left", "down"] as const).map((from, i) => (
        <div key={from}>
          <ImageReveal from={from} delay={i * 0.12} className="aspect-[3/4] rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/demo/0${i + 1}.svg`} alt="" />
          </ImageReveal>
          <p className="mt-2 font-mono text-xs text-muted-foreground">from=&quot;{from}&quot;</p>
        </div>
      ))}
    </div>
  );
}

export function MagneticButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <MagneticButton>Start a project →</MagneticButton>
      <MagneticButton className="border bg-transparent text-foreground" strength={0.5}>
        See the work
      </MagneticButton>
      <MagneticButton className="size-32 bg-surf p-0 text-[#0b1f33]" strength={0.6} innerStrength={0.35}>
        Say hi
      </MagneticButton>
    </div>
  );
}

export function TiltCardDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-5 px-6 sm:grid-cols-3">
      {[
        ["Starter", "$9", ""],
        ["Pro", "$29", "bg-deep text-white border-transparent"],
        ["Team", "$79", ""],
      ].map(([name, price, cls]) => (
        <TiltCard key={name} className={cls}>
          <div className="flex h-60 flex-col justify-between p-6">
            <span className="font-mono text-sm opacity-80">{name}</span>
            <span className="font-display text-6xl font-bold tracking-tight">{price}</span>
          </div>
        </TiltCard>
      ))}
    </div>
  );
}

export function RippleGridDemo() {
  return (
    <RippleGrid className="flex h-[420px] w-full items-center justify-center rounded-xl">
      <div className="pointer-events-none text-center">
        <p className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">Touch the water.</p>
        <p className="mt-2 text-sm">Move or click anywhere.</p>
      </div>
    </RippleGrid>
  );
}

export function BubblesDemo() {
  return (
    <Bubbles className="flex h-[420px] w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#0b3b66] to-[#06121f]">
      <p className="pointer-events-none font-display text-4xl font-bold tracking-tight text-white md:text-5xl">Deep dive.</p>
    </Bubbles>
  );
}

export function WaveTextDemo() {
  return (
    <div className="space-y-10 text-center">
      <WaveText text="Ombak" className="font-display text-7xl font-bold tracking-tight md:text-8xl" />
      <p className="text-muted-foreground">
        Or only on hover:{" "}
        <WaveText text="hover me" trigger="hover" amplitude="0.4em" className="font-semibold text-foreground" />
      </p>
    </div>
  );
}

export function TypewriterDemo() {
  return (
    <p className="font-display text-4xl font-bold tracking-tight md:text-6xl">
      We build{" "}
      <Typewriter words={["websites.", "products.", "brands.", "waves."]} className="text-surf" />
    </p>
  );
}

export function HighlightTextDemo() {
  return (
    <p className="max-w-2xl px-6 text-3xl leading-snug font-semibold tracking-tight md:text-4xl">
      Good design is mostly about{" "}
      <HighlightText>knowing what to leave out</HighlightText>, and great motion is about{" "}
      <HighlightText color="rgba(94, 240, 200, 0.45)" delay={0.5}>
        knowing when to stop.
      </HighlightText>
    </p>
  );
}

export function VelocitySkewDemo() {
  return (
    <div className="w-full py-6">
      <p className="mb-6 text-center text-sm text-muted-foreground">Scroll the page quickly ↕</p>
      <VelocitySkew>
        <div className="grid grid-cols-3 gap-4 px-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} src={`/demo/0${n}.svg`} alt="" className="aspect-square w-full rounded-xl object-cover" />
          ))}
        </div>
      </VelocitySkew>
    </div>
  );
}

export function HorizontalScrollDemo() {
  const names = ["Shore", "Swell", "Reef", "Tide", "Current", "Deep"];
  return (
    <div className="w-full">
      <p className="mb-6 text-center text-sm text-muted-foreground">Scroll down: the row moves sideways →</p>
      <HorizontalScroll className="rounded-xl" gap="1rem">
        {names.map((n, i) => (
          <div key={n} className="relative h-[340px] w-[min(70vw,420px)] shrink-0 overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/demo/0${i + 1}.svg`} alt="" className="size-full object-cover" />
            <span className="absolute bottom-4 left-5 font-display text-3xl font-bold text-white mix-blend-difference">{n}</span>
          </div>
        ))}
      </HorizontalScroll>
    </div>
  );
}

export function ParallaxImageDemo() {
  return (
    <div className="grid w-full max-w-3xl items-end gap-5 px-6 sm:grid-cols-2">
      <ParallaxImage src="/demo/01.svg" alt="Abstract ocean artwork" className="aspect-[4/5] rounded-xl" />
      <ParallaxImage src="/demo/03.svg" alt="Abstract ocean artwork" speed={0.25} className="aspect-square rounded-xl" />
    </div>
  );
}

export function GlowCardDemo() {
  const plans = [
    ["Starter", "Everything to ship a landing page."],
    ["Studio", "For teams shipping every week."],
    ["Agency", "Unlimited client projects."],
  ];
  return (
    <div className="grid w-full max-w-3xl gap-4 px-6 sm:grid-cols-3">
      {plans.map(([t, d]) => (
        <GlowCard key={t}>
          <div className="flex h-48 flex-col justify-between p-6">
            <span className="font-display text-2xl font-semibold">{t}</span>
            <span className="text-sm text-muted-foreground">{d}</span>
          </div>
        </GlowCard>
      ))}
    </div>
  );
}

export function RippleButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <RippleButton>Click me</RippleButton>
      <RippleButton className="bg-surf text-[#06121f]" rippleColor="rgba(6, 18, 31, 0.25)">
        Make a splash
      </RippleButton>
      <RippleButton className="border bg-transparent text-foreground" rippleColor="rgba(94, 240, 200, 0.35)">
        Outline
      </RippleButton>
    </div>
  );
}

export function HoverPreviewDemo() {
  return (
    <div className="w-full max-w-3xl px-6">
      <HoverPreview
        items={[
          { title: "Lumen Lamp", meta: "Product launch", image: "/demo/01.svg" },
          { title: "Field Notes", meta: "Editorial", image: "/demo/03.svg" },
          { title: "Coral Coffee", meta: "Brand identity", image: "/demo/06.svg" },
          { title: "Tide Studio", meta: "Portfolio", image: "/demo/02.svg" },
        ]}
      />
    </div>
  );
}

export function CustomCursorDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-4 px-6 sm:grid-cols-3">
      <CustomCursor />
      {(["View", "Drag", "Play"] as const).map((label, i) => (
        <div key={label} data-cursor-label={label} className="aspect-[4/5] overflow-hidden rounded-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/demo/0${i + 2}.svg`} alt="" className="size-full object-cover" />
        </div>
      ))}
    </div>
  );
}

export function CausticsDemo() {
  return (
    <Caustics className="flex h-[440px] w-full items-center justify-center rounded-xl">
      <div className="pointer-events-none text-center text-white">
        <p className="font-display text-5xl font-bold tracking-tight drop-shadow md:text-6xl">Under the surface.</p>
        <p className="mt-3 text-sm text-white/75">A tiny WebGL shader, no libraries.</p>
      </div>
    </Caustics>
  );
}

export function CurrentLinesDemo() {
  return (
    <CurrentLines className="flex h-[440px] w-full items-center justify-center rounded-xl bg-[#06121f]">
      <p className="pointer-events-none font-display text-5xl font-bold tracking-tight text-white md:text-6xl">Go with the flow.</p>
    </CurrentLines>
  );
}

export function SplitFlapDemo() {
  const cities = ["JAKARTA", "BALI", "TOKYO", "BERLIN", "LIMA"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % cities.length), 3800);
    return () => window.clearInterval(id);
  }, [cities.length]);
  return (
    <div className="space-y-3 text-center">
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Now boarding</p>
      <SplitFlap text={cities[i]} length={8} className="text-4xl md:text-5xl" />
      <div>
        <SplitFlap text="GATE 12" className="text-xl" cellClassName="bg-amber-400 text-zinc-900" />
      </div>
    </div>
  );
}

export function OdometerDemo() {
  const [v, setV] = useState(12480);
  return (
    <div className="space-y-8 text-center">
      <Odometer value={v} className="font-display text-7xl font-bold tracking-tight" />
      <div className="flex justify-center gap-3">
        <button className="rounded-full border px-4 py-2 text-sm hover:bg-muted" onClick={() => setV((n) => n + Math.floor(Math.random() * 900 + 100))}>
          + Add
        </button>
        <button className="rounded-full border px-4 py-2 text-sm hover:bg-muted" onClick={() => setV(Math.floor(Math.random() * 99999))}>
          Random
        </button>
      </div>
    </div>
  );
}

export function GradientTextDemo() {
  return (
    <div className="space-y-6 text-center">
      <GradientText className="font-display text-6xl font-bold tracking-tight md:text-7xl">Deep blue sea</GradientText>
      <p className="text-xl text-muted-foreground">
        Use it for a <GradientText colors={["#f97362", "#fbbf24", "#f472b6"]} className="font-semibold">single word</GradientText> too.
      </p>
    </div>
  );
}

export function ShimmerTextDemo() {
  return (
    <div className="space-y-6 text-center">
      <ShimmerText className="font-display text-5xl font-bold tracking-tight md:text-6xl">Thinking about waves…</ShimmerText>
      <p>
        <ShimmerText className="text-sm font-medium">Generating your component</ShimmerText>
      </p>
    </div>
  );
}

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const DOCK = [
  { label: "Home", icon: icon("M3 11l9-8 9 8M5 10v10h14V10") },
  { label: "Search", icon: icon("M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4") },
  { label: "Music", icon: icon("M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z") },
  { label: "Photos", icon: icon("M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4") },
  { label: "Mail", icon: icon("M3 6h18v12H3zM3 7l9 6 9-6") },
  { label: "Settings", icon: icon("M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1") },
];
export function MagnifyDockDemo() {
  return (
    <div className="flex h-56 items-end">
      <MagnifyDock items={DOCK} />
    </div>
  );
}

export function TorchRevealDemo() {
  return (
    <TorchReveal
      className="h-[400px] w-full max-w-3xl rounded-xl"
      reveal={
        <div className="relative size-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/demo/04.svg" alt="" className="size-full object-cover" />
          <p className="absolute inset-0 grid place-items-center font-display text-5xl font-bold tracking-tight text-[#06121f]">You found it.</p>
        </div>
      }
    >
      <div className="grid size-full place-items-center bg-[#020a12] text-center">
        <div>
          <p className="font-display text-4xl font-bold tracking-tight text-white/90">It&apos;s dark down here.</p>
          <p className="mt-2 text-sm text-white/50">Move your torch around.</p>
        </div>
      </div>
    </TorchReveal>
  );
}

export function SwipeStackDemo() {
  const cards = [
    ["#2dd4bf", "Reef", "Drag me, or use ← →"],
    ["#38bdf8", "Swell", "Swiped cards go to the back"],
    ["#f97362", "Coral", "So the deck never ends"],
    ["#f4f1ea", "Foam", "Works with touch, too"],
  ];
  return (
    <SwipeStack className="w-72">
      {cards.map(([bg, t, d]) => (
        <div key={t} className="flex h-80 flex-col justify-between rounded-2xl p-6 text-[#06121f] shadow-xl" style={{ background: bg }}>
          <span className="font-display text-4xl font-bold tracking-tight">{t}</span>
          <span className="text-sm font-medium opacity-80">{d}</span>
        </div>
      ))}
    </SwipeStack>
  );
}

export function SplashButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <SplashButton>Make a splash</SplashButton>
      <SplashButton className="bg-surf text-[#06121f]" colors={["#f97362", "#fbbf24", "#f472b6"]}>
        Subscribe
      </SplashButton>
    </div>
  );
}

export function ShinyButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <ShinyButton>Get started</ShinyButton>
      <ShinyButton trigger="hover" className="bg-surf text-[#06121f]">Shine on hover</ShinyButton>
    </div>
  );
}

export function BorderBeamDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-6 px-6 sm:grid-cols-2">
      <BorderBeam className="rounded-2xl">
        <div className="p-6">
          <p className="font-display text-xl font-semibold">Pro plan</p>
          <p className="mt-2 text-sm text-muted-foreground">The beam keeps circling the card.</p>
        </div>
      </BorderBeam>
      <BorderBeam className="rounded-full" colors={["transparent", "#f97362", "#fbbf24"]} duration={3}>
        <div className="flex items-center gap-3 rounded-full px-5 py-3 text-sm">
          <span className="size-2 rounded-full bg-emerald-500" /> New: 42 components
        </div>
      </BorderBeam>
    </div>
  );
}

export function HoldButtonDemo() {
  const [n, setN] = useState(0);
  return (
    <div className="space-y-4 text-center">
      <HoldButton onConfirm={() => setN((x) => x + 1)} doneLabel="Deleted">Hold to delete</HoldButton>
      <p className="text-sm text-muted-foreground">Confirmed {n} time{n === 1 ? "" : "s"}. Let go early and nothing happens.</p>
    </div>
  );
}

export function CopyButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <div className="flex items-center gap-3 rounded-xl border bg-card py-2 pr-2 pl-4 font-mono text-sm">
        npx shadcn add @ombak/copy-button
        <CopyButton value="npx shadcn add @ombak/copy-button" />
      </div>
      <CopyButton value="hello@ombakui.com" label="Copy email" />
    </div>
  );
}

export function LikeButtonDemo() {
  return (
    <div className="flex items-center gap-4">
      <LikeButton count={128} />
      <LikeButton count={2049} defaultLiked color="#0ea5e9" />
    </div>
  );
}

export function SlideButtonDemo() {
  return <SlideButton label="Slide to pay $49" doneLabel="Paid" />;
}

export function ArrowButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <ArrowButton>Start building</ArrowButton>
      <ArrowButton variant="grow" className="border bg-transparent text-foreground">
        Read the docs
      </ArrowButton>
    </div>
  );
}

export function SonarButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-12 py-10">
      <SonarButton>Book a call</SonarButton>
      <SonarButton className="bg-surf text-[#06121f]" color="#5ef0c8" rings={2}>
        Live now
      </SonarButton>
    </div>
  );
}

export function FillButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <FillButton>Dive in</FillButton>
      <FillButton color="#0ea5e9" fillTextColor="#fff">
        Make waves
      </FillButton>
    </div>
  );
}

export function StatusButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <StatusButton onAction={() => new Promise((r) => setTimeout(r, 1200))}>Save changes</StatusButton>
      <StatusButton
        onAction={() => new Promise((_, reject) => setTimeout(() => reject(new Error("nope")), 1200))}
        className="bg-transparent text-foreground ring-1 ring-border"
      >
        This one fails
      </StatusButton>
    </div>
  );
}

const Face = ({ bg, children, dark }: { bg: string; children: React.ReactNode; dark?: boolean }) => (
  <div className={`flex size-full flex-col justify-between p-5 ${dark ? "text-white" : "text-[#06121f]"}`} style={{ background: bg }}>
    {children}
  </div>
);

export function FlipCardDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <FlipCard
        front={<Face bg="#0e7fbf" dark><span className="font-mono text-xs opacity-80">Hover me</span><span className="font-display text-4xl font-bold">Front</span></Face>}
        back={<Face bg="#5ef0c8"><span className="font-mono text-xs">The other side</span><span className="text-sm">Anything can live back here: details, a price, a CTA.</span></Face>}
      />
      <FlipCard
        trigger="click"
        axis="x"
        front={<Face bg="#f97362"><span className="font-mono text-xs">Click me</span><span className="font-display text-4xl font-bold">Flip</span></Face>}
        back={<Face bg="#f4f1ea"><span className="font-mono text-xs">Click again</span><span className="font-display text-4xl font-bold">Back</span></Face>}
      />
    </div>
  );
}

export function ExpandCardDemo() {
  const items = [
    ["/demo/01.svg", "Lumen Lamp", "Product launch"],
    ["/demo/03.svg", "Field Notes", "Editorial"],
    ["/demo/06.svg", "Coral Coffee", "Brand identity"],
  ];
  return (
    <div className="grid w-full max-w-3xl gap-4 px-6 sm:grid-cols-3">
      {items.map(([src, t, d]) => (
        <ExpandCard
          key={t}
          label={t}
          expanded={
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="aspect-[16/9] w-full object-cover" />
              <div className="p-6">
                <p className="font-display text-3xl font-bold tracking-tight">{t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  The card grew out of its own spot. Press Escape, click outside, or use the close button and it shrinks back into place.
                </p>
              </div>
            </div>
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" className="aspect-[4/3] w-full object-cover" />
          <div className="p-4">
            <p className="font-semibold">{t}</p>
            <p className="text-sm text-muted-foreground">{d}</p>
          </div>
        </ExpandCard>
      ))}
    </div>
  );
}

export function DepthGridDemo() {
  return (
    <DepthGrid className="w-full max-w-3xl grid-cols-3 gap-4 px-6">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={n} src={`/demo/0${n}.svg`} alt="" tabIndex={0} className="aspect-square w-full rounded-xl object-cover outline-none" />
      ))}
    </DepthGrid>
  );
}

export function FanCardsDemo() {
  return (
    <FanCards className="h-72">
      {["#2dd4bf", "#38bdf8", "#818cf8", "#f97362", "#f4f1ea"].map((c, i) => (
        <div key={c} className="flex size-full flex-col justify-between rounded-2xl border border-black/10 p-4 text-[#06121f] shadow-xl" style={{ background: c }}>
          <span className="font-mono text-xs">0{i + 1}</span>
          <span className="font-display text-2xl font-bold">Wave {i + 1}</span>
        </div>
      ))}
    </FanCards>
  );
}

export function Book3DDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-14 py-6">
      <Book3D
        cover={
          <div className="flex size-full flex-col justify-between p-5 text-white">
            <span className="font-mono text-[10px] tracking-widest uppercase opacity-80">Free guide</span>
            <span className="font-display text-2xl leading-tight font-bold">The Motion Handbook</span>
          </div>
        }
        page={<p>Chapter 1. Motion should explain, not decorate…</p>}
      />
      <Book3D
        color="#f97362"
        cover={
          <div className="flex size-full flex-col justify-between p-5 text-[#06121f]">
            <span className="font-mono text-[10px] tracking-widest uppercase">Case study</span>
            <span className="font-display text-2xl leading-tight font-bold">Coral Coffee</span>
          </div>
        }
        page={<p>How a tiny roastery tripled online orders.</p>}
      />
    </div>
  );
}

export function DepthCardDemo() {
  return (
    <DepthCard className="h-80 w-72 border-0 bg-[#06121f] text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/demo/02.svg" alt="" data-depth="0.2" className="absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] object-cover opacity-80" />
      <div data-depth="0.6" className="absolute inset-x-5 bottom-20 rounded-xl bg-white/15 p-4 backdrop-blur">
        <p className="text-xs opacity-80">Depth 0.6</p>
        <p className="font-semibold">Floating glass panel</p>
      </div>
      <p data-depth="1" className="absolute inset-x-5 bottom-5 font-display text-3xl font-bold">Depth 1.0</p>
    </DepthCard>
  );
}

export function CaptionCardDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      <CaptionCard src="/demo/01.svg" alt="Abstract sea artwork" title="Lumen Lamp" caption="Product launch · 2026. A lamp that follows the light of the sun." />
      <CaptionCard src="/demo/06.svg" alt="Abstract sea artwork" title="Coral Coffee" caption="Brand identity · 2025. Warm colors for a slow-roast brand." />
    </div>
  );
}

export function WaveCardDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-5 px-6 sm:grid-cols-2">
      <WaveCard className="h-64">
        <div className="p-6">
          <p className="font-display text-2xl font-bold">Starter</p>
          <p className="mt-1 text-sm text-muted-foreground">Hover to raise the tide.</p>
        </div>
      </WaveCard>
      <WaveCard className="h-64" colors={["#f97362", "#fbbf24", "#fde68a"]} level={0.45}>
        <div className="p-6">
          <p className="font-display text-2xl font-bold">Sunset</p>
          <p className="mt-1 text-sm text-muted-foreground">Any colors you like.</p>
        </div>
      </WaveCard>
    </div>
  );
}

export function ScratchCardDemo() {
  const [won, setWon] = useState(false);
  return (
    <div className="space-y-4 text-center">
      <ScratchCard onReveal={() => setWon(true)}>
        <div>
          <p className="font-display text-4xl font-bold text-surf">20% OFF</p>
          <p className="font-mono text-sm text-muted-foreground">Code: OMBAK20</p>
        </div>
      </ScratchCard>
      <p className="text-sm text-muted-foreground">{won ? "Revealed! 🎉" : "Scratch with your mouse or finger."}</p>
    </div>
  );
}

export function ScatterPhotosDemo() {
  return (
    <ScatterPhotos
      className="h-[440px] max-w-3xl bg-[#0b1f33]"
      photos={[
        { src: "/demo/01.svg", caption: "first light" },
        { src: "/demo/02.svg", caption: "the swell" },
        { src: "/demo/03.svg", caption: "low tide" },
        { src: "/demo/04.svg", caption: "deep blue" },
        { src: "/demo/05.svg", caption: "the reef" },
        { src: "/demo/06.svg", caption: "sundown" },
      ]}
    />
  );
}

/** Cycles 0 → 100 so progress demos are always moving. */
function useDemoProgress(step = 12, ms = 700) {
  const [v, setV] = useState(18);
  useEffect(() => {
    const id = window.setInterval(() => setV((x) => (x >= 100 ? 0 : Math.min(100, x + step))), ms);
    return () => window.clearInterval(id);
  }, [step, ms]);
  return v;
}

export function WaveLoaderDemo() {
  return (
    <div className="flex items-center gap-10">
      <WaveLoader />
      <WaveLoader bars={7} size={40} color="#5ef0c8" />
      <WaveLoader bars={4} size={18} color="#f97362" duration={0.8} />
    </div>
  );
}

export function SkeletonDemo() {
  return (
    <div className="w-full max-w-md space-y-5 rounded-2xl border bg-card p-6">
      <div className="flex items-center gap-4">
        <Skeleton variant="circle" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-1/2 rounded-md" />
          <Skeleton className="h-3 w-1/3 rounded-md" />
        </div>
      </div>
      <Skeleton className="h-40" />
      <Skeleton variant="text" lines={3} />
    </div>
  );
}

export function ProgressRingDemo() {
  const v = useDemoProgress();
  return (
    <div className="flex items-center gap-10">
      <ProgressRing value={v} />
      <ProgressRing value={v} size={96} thickness={10} color="#5ef0c8" />
      <ProgressRing label="Loading" />
    </div>
  );
}

export function TypingDotsDemo() {
  return (
    <div className="w-full max-w-sm space-y-3">
      <div className="ml-auto w-fit rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">Is the new release out?</div>
      <TypingDots />
    </div>
  );
}

export function TideProgressDemo() {
  const v = useDemoProgress(9, 650);
  return (
    <div className="w-full max-w-md space-y-6 px-6">
      <TideProgress value={v} showValue />
      <TideProgress value={v} height={22} color="#5ef0c8" />
      <TideProgress value={Math.min(100, v + 25)} height={8} color="#f97362" />
    </div>
  );
}

export function OrbitSpinnerDemo() {
  return (
    <div className="flex items-center gap-12">
      <OrbitSpinner />
      <OrbitSpinner size={64} dots={4} color="#5ef0c8" />
      <OrbitSpinner size={28} color="#f97362" duration={1} />
    </div>
  );
}

export function StatusDotDemo() {
  return (
    <div className="grid gap-4 rounded-2xl border bg-card p-6 text-left">
      <StatusDot status="online">Aris · Online</StatusDot>
      <StatusDot status="away">Dewi · Away</StatusDot>
      <StatusDot status="busy">Raka · In a meeting</StatusDot>
      <StatusDot status="offline">Sari · Offline</StatusDot>
    </div>
  );
}

export function LiquidLoaderDemo() {
  const v = useDemoProgress(10, 800);
  return (
    <div className="flex items-center gap-10">
      <LiquidLoader value={v} />
      <LiquidLoader size={140} color="#5ef0c8" />
    </div>
  );
}

export function StepsDemo() {
  const [cur, setCur] = useState(1);
  const steps = [
    { title: "Account", description: "Your details" },
    { title: "Plan", description: "Pick a plan" },
    { title: "Payment", description: "Add a card" },
    { title: "Done", description: "Start building" },
  ];
  return (
    <div className="w-full max-w-2xl space-y-8 px-6">
      <Steps steps={steps} current={cur} />
      <div className="flex justify-center gap-3">
        <button className="rounded-full border px-4 py-2 text-sm hover:bg-muted" onClick={() => setCur((c) => Math.max(0, c - 1))}>
          Back
        </button>
        <button className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground" onClick={() => setCur((c) => Math.min(steps.length, c + 1))}>
          Next
        </button>
      </div>
    </div>
  );
}

export function CountdownDemo() {
  // a target that's always ~3 days away, so the demo never runs out
  const [to] = useState(() => Date.now() + 3 * 86400000 + 4 * 3600000 + 12 * 60000);
  return <Countdown to={to} />;
}

const navIcon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);

export function AnimatedTabsDemo() {
  const panel = (t: string, d: string) => (
    <div className="rounded-xl border bg-card p-5">
      <p className="font-semibold">{t}</p>
      <p className="mt-1 text-sm text-muted-foreground">{d}</p>
    </div>
  );
  return (
    <div className="w-full max-w-md space-y-10 px-6">
      <AnimatedTabs
        tabs={[
          { label: "Overview", content: panel("Overview", "Everything at a glance.") },
          { label: "Activity", content: panel("Activity", "What happened this week.") },
          { label: "Settings", content: panel("Settings", "Make it yours.") },
        ]}
      />
      <AnimatedTabs
        variant="underline"
        tabs={[
          { label: "Preview", content: panel("Preview", "Underline variant.") },
          { label: "Code", content: panel("Code", "Use ← → to switch tabs.") },
          { label: "Props", content: panel("Props", "Home and End work too.") },
        ]}
      />
    </div>
  );
}

export function FloatingNavDemo() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="relative h-[420px] w-full overflow-y-auto rounded-xl border bg-background">
      <FloatingNav scrollContainer={ref} threshold={30}>
        <span className="font-display font-bold">ombak</span>
        <span className="flex gap-4 text-sm text-muted-foreground">
          <a href="#" onClick={(e) => e.preventDefault()}>Work</a>
          <a href="#" onClick={(e) => e.preventDefault()}>About</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Contact</a>
        </span>
      </FloatingNav>
      <div className="space-y-4 px-6 pt-10 pb-[600px]">
        <p className="font-display text-3xl font-bold">Scroll inside this box ↓</p>
        <p className="text-muted-foreground">The bar becomes a floating pill, hides while you scroll down, and comes back when you scroll up.</p>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-24 rounded-xl bg-muted/60" />
        ))}
      </div>
    </div>
  );
}

export function MorphMenuDemo() {
  return (
    <div className="flex h-72 w-full max-w-md items-start justify-between rounded-xl border bg-card p-4">
      <span className="font-display text-lg font-bold">ombak</span>
      <MorphMenu
        links={[
          { label: "Work", href: "#work" },
          { label: "Studio", href: "#studio" },
          { label: "Journal", href: "#journal" },
          { label: "Contact", href: "#contact" },
        ]}
      />
    </div>
  );
}

export function SegmentedControlDemo() {
  const [v, setV] = useState("Monthly");
  return (
    <div className="space-y-6 text-center">
      <SegmentedControl label="Billing period" options={["Monthly", "Yearly"]} value={v} onChange={setV} />
      <p className="font-display text-5xl font-bold">{v === "Monthly" ? "$12" : "$120"}<span className="text-base font-normal text-muted-foreground">/{v === "Monthly" ? "mo" : "yr"}</span></p>
      <SegmentedControl label="View" options={["List", "Grid", "Board"]} />
    </div>
  );
}

export function ScrollSpyDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const items = [
    { id: "spy-intro", label: "Introduction" },
    { id: "spy-install", label: "Installation" },
    { id: "spy-usage", label: "Usage" },
    { id: "spy-props", label: "Props" },
  ];
  return (
    <div className="grid h-[420px] w-full max-w-2xl grid-cols-[1fr_160px] gap-6 rounded-xl border bg-card p-4">
      <div ref={ref} className="overflow-y-auto pr-2">
        {items.map((it) => (
          <section key={it.id} id={it.id} className="mb-6 min-h-[260px] rounded-lg bg-muted/50 p-4">
            <h4 className="font-display text-xl font-bold">{it.label}</h4>
            <p className="mt-2 text-sm text-muted-foreground">Scroll this column; the marker on the right follows.</p>
          </section>
        ))}
      </div>
      <ScrollSpy items={items} scrollContainer={ref} />
    </div>
  );
}

export function HoverNavDemo() {
  return (
    <HoverNav
      current="/work"
      links={[
        { label: "Home", href: "/" },
        { label: "Work", href: "/work" },
        { label: "Studio", href: "/studio" },
        { label: "Journal", href: "/journal" },
        { label: "Contact", href: "/contact" },
      ]}
    />
  );
}

export function BottomBarDemo() {
  return (
    <BottomBar
      items={[
        { label: "Home", icon: navIcon("M3 11l9-8 9 8M5 10v10h14V10") },
        { label: "Search", icon: navIcon("M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4") },
        { label: "Saved", icon: navIcon("M6 3h12v18l-6-4-6 4z") },
        { label: "Profile", icon: navIcon("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0") },
      ]}
    />
  );
}

export function AccordionDemo() {
  return (
    <Accordion
      className="max-w-xl"
      defaultOpen={[0]}
      items={[
        { title: "Is Ombak UI free?", content: "Yes. Every component here is free and MIT licensed, for personal and commercial projects." },
        { title: "Do I need to install a package?", content: "No. The shadcn CLI copies each component into your project, so you own the code." },
        { title: "Does it work with my theme?", content: "Components use shadcn theme tokens like bg-primary and text-muted-foreground, so they follow your theme." },
        { title: "What about reduced motion?", content: "Every animated component respects prefers-reduced-motion." },
      ]}
    />
  );
}

export function PaginationDemo() {
  return (
    <div className="flex flex-col items-center gap-8">
      <Pagination total={12} defaultPage={4} />
      <Pagination total={5} />
    </div>
  );
}

export function DropdownMenuDemo() {
  return (
    <div className="flex h-72 items-start gap-6 pt-6">
      <DropdownMenu
        trigger="Options"
        items={[
          { label: "Edit", icon: navIcon("M4 20h4L19 9l-4-4L4 16z"), shortcut: "E" },
          { label: "Duplicate", icon: navIcon("M8 8h12v12H8zM4 16V4h12"), shortcut: "D" },
          { label: "Share", icon: navIcon("M4 12v7h16v-7M12 3v12M8 7l4-4 4 4") },
          { label: "Delete", icon: navIcon("M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"), danger: true },
        ]}
      />
    </div>
  );
}

export function MorphingTextDemo() {
  return (
    <p className="font-display text-6xl font-bold tracking-tight md:text-7xl">
      <MorphingText words={["Ombak", "Waves", "Motion", "Flow"]} />
    </p>
  );
}

export function ScrollWordsDemo() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="h-[400px] w-full max-w-2xl overflow-y-auto rounded-xl border bg-card px-8">
      <p className="pt-10 text-sm text-muted-foreground">Scroll inside this box ↓</p>
      <div className="h-48" />
      <ScrollWords
        scroller={ref}
        start="top 85%"
        end="bottom 60%"
        className="font-display text-3xl leading-snug font-semibold tracking-tight"
        text="Good motion doesn't shout. It guides the eye, explains what changed, and then gets out of the way, like a wave that carries you to shore."
      />
      <div className="h-80" />
    </div>
  );
}

export function GlitchTextDemo() {
  return (
    <div className="space-y-6 text-center">
      <GlitchText text="SYSTEM ERROR" className="font-mono text-5xl font-bold md:text-6xl" />
      <p className="text-muted-foreground">
        Or only on hover: <GlitchText text="hover me" trigger="hover" className="font-semibold text-foreground" />
      </p>
    </div>
  );
}

export function AssembleTextDemo() {
  return (
    <div className="space-y-6 text-center">
      <AssembleText text="Coming together" className="font-display text-5xl font-bold tracking-tight md:text-6xl" />
      <p className="text-muted-foreground">
        Hover to scatter again: <AssembleText text="once more" trigger="hover" scatter={80} className="font-semibold text-foreground" />
      </p>
    </div>
  );
}

export function SwellTextDemo() {
  return <SwellText text="Ride the swell" className="font-display text-6xl tracking-tight md:text-7xl" />;
}

export function OrbitTextDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-12">
      <OrbitText text="Scroll down • Scroll down • ">
        <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 5v14M6 13l6 6 6-6" /></svg>
      </OrbitText>
      <OrbitText text="Available for work ✦ Available for work ✦ " size={180} duration={-18} className="text-surf">
        <span className="size-3 rounded-full bg-emerald-500" />
      </OrbitText>
    </div>
  );
}

export function WaveUnderlineDemo() {
  return (
    <p className="max-w-md text-center text-xl leading-relaxed text-muted-foreground">
      Read the <WaveUnderline href="#" className="text-foreground">documentation</WaveUnderline>, browse the{" "}
      <WaveUnderline href="#" className="text-foreground" color="#f97362">components</WaveUnderline>, or say hi on{" "}
      <WaveUnderline href="#" className="text-foreground" color="#38bdf8">GitHub</WaveUnderline>.
    </p>
  );
}

export function RotatingWordsDemo() {
  return (
    <p className="font-display text-4xl font-bold tracking-tight md:text-6xl">
      Build{" "}
      <RotatingWords words={["landing pages", "portfolios", "dashboards", "magic"]} className="text-surf" />
    </p>
  );
}

export function TideTextDemo() {
  return (
    <div className="space-y-2 text-center">
      <TideText text="OMBAK" className="font-display text-8xl tracking-tight md:text-9xl" />
      <p className="text-sm text-muted-foreground">Hover to fill it up.</p>
    </div>
  );
}

export function CurvedMarqueeDemo() {
  return (
    <div className="w-full space-y-2">
      <CurvedMarquee text="Make waves ✦ Ride the swell ✦ " />
      <CurvedMarquee text="Free components ✦ MIT licensed ✦ " reverse curve={25} fontSize={34} className="text-surf" />
    </div>
  );
}

export function FloatingInputDemo() {
  return (
    <div className="w-full max-w-sm space-y-4 px-6">
      <FloatingInput label="Full name" />
      <FloatingInput label="Email" type="email" defaultValue="aris@" error hint="Please enter a complete email address." />
    </div>
  );
}

export function OtpInputDemo() {
  const [done, setDone] = useState("");
  return (
    <div className="space-y-4 text-center">
      <OtpInput onComplete={setDone} />
      <p className="text-sm text-muted-foreground">{done ? `Verifying ${done}…` : "Type or paste a 6-digit code."}</p>
    </div>
  );
}

export function PasswordInputDemo() {
  return <PasswordInput className="px-6" placeholder="Try Ombak-2026!" />;
}

export function ToggleSwitchDemo() {
  return (
    <div className="grid gap-5 rounded-2xl border bg-card p-6">
      <ToggleSwitch defaultChecked>Email notifications</ToggleSwitch>
      <ToggleSwitch>Dark mode</ToggleSwitch>
      <ToggleSwitch size="sm">Compact (small)</ToggleSwitch>
      <ToggleSwitch size="lg" defaultChecked>Big switch</ToggleSwitch>
      <ToggleSwitch disabled>Disabled</ToggleSwitch>
    </div>
  );
}

export function RangeSliderDemo() {
  return (
    <div className="w-full max-w-sm space-y-10 px-6 pt-6">
      <RangeSlider label="Budget" min={500} max={10000} step={100} defaultValue={3500} format={(v) => "$" + v.toLocaleString()} />
      <RangeSlider label="Volume" defaultValue={60} format={(v) => v + "%"} />
    </div>
  );
}

export function FileDropzoneDemo() {
  return <FileDropzone className="px-6" accept="image/*,.pdf" maxSize={5 * 1024 * 1024} />;
}

export function TagInputDemo() {
  return <TagInput className="px-6" label="Skills" defaultValue={["React", "GSAP"]} max={6} />;
}

export function StarRatingDemo() {
  const [v, setV] = useState(4);
  return (
    <div className="space-y-6 text-center">
      <StarRating label="Rate Ombak UI" value={v} onChange={setV} size={36} />
      <p className="text-sm text-muted-foreground">You rated {v} of 5.</p>
      <div className="flex items-center justify-center gap-2 text-sm">
        <StarRating label="Average rating" value={3} readOnly size={18} /> <span className="text-muted-foreground">read-only</span>
      </div>
    </div>
  );
}

export function NumberStepperDemo() {
  return (
    <div className="flex flex-wrap items-end gap-8">
      <NumberStepper label="Quantity" />
      <NumberStepper label="Guests" defaultValue={2} min={1} max={8} />
    </div>
  );
}

export function ExpandSearchDemo() {
  const [q, setQ] = useState("");
  return (
    <div className="space-y-4 text-center">
      <div className="flex h-12 justify-center">
        <ExpandSearch onSearch={setQ} />
      </div>
      <p className="text-sm text-muted-foreground">{q ? "Searching for “" + q + "”" : "Click the icon or press /"}</p>
    </div>
  );
}

/* ---------- backgrounds ---------- */

export function AuroraDemo() {
  return (
    <Aurora className="flex h-[440px] w-full items-center justify-center rounded-xl bg-[#050c16]">
      <div className="pointer-events-none text-center text-white">
        <p className="font-display text-5xl font-bold tracking-tight md:text-6xl">After the sunset.</p>
        <p className="mt-3 text-sm text-white/70">Pure CSS. Works in Server Components.</p>
      </div>
    </Aurora>
  );
}

export function LightRaysDemo() {
  return (
    <LightRays className="flex h-[440px] w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#0b4a6e] to-[#031421]">
      <p className="pointer-events-none font-display text-5xl font-bold tracking-tight text-white md:text-6xl">Into the blue.</p>
    </LightRays>
  );
}

export function PlanktonDemo() {
  return (
    <Plankton className="flex h-[440px] w-full items-center justify-center rounded-xl">
      <div className="pointer-events-none text-center text-white">
        <p className="font-display text-5xl font-bold tracking-tight md:text-6xl">Move to light it up.</p>
        <p className="mt-3 text-sm text-white/60">Drag your cursor (or a finger) through the water.</p>
      </div>
    </Plankton>
  );
}

export function RainRipplesDemo() {
  return (
    <RainRipples className="flex h-[440px] w-full cursor-pointer items-center justify-center rounded-xl bg-gradient-to-b from-[#0c2533] to-[#071822]">
      <div className="pointer-events-none text-center text-white">
        <p className="font-display text-5xl font-bold tracking-tight md:text-6xl">Hujan di laut.</p>
        <p className="mt-3 text-sm text-white/60">Click anywhere to drop a stone.</p>
      </div>
    </RainRipples>
  );
}

export function DotSwellDemo() {
  return (
    <DotSwell className="flex h-[440px] w-full items-start justify-center rounded-xl bg-[#050c16] pt-16">
      <p className="pointer-events-none font-display text-5xl font-bold tracking-tight text-white md:text-6xl">Open water.</p>
    </DotSwell>
  );
}

/* ---------- overlays ---------- */

export function ToastStackDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <button type="button" className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground outline-none transition active:scale-[0.98] focus-visible:ring-4 focus-visible:ring-ring/40" onClick={() => toast("Changes saved", { description: "Your profile is up to date." })}>
        Show toast
      </button>
      <button type="button" className="inline-flex h-10 items-center rounded-full border bg-background px-5 text-sm font-medium outline-none transition hover:bg-muted focus-visible:ring-4 focus-visible:ring-ring/40" onClick={() => toast.success("Payment received", { description: "Rp 250.000 from Wayan." })}>
        Success
      </button>
      <button type="button" className="inline-flex h-10 items-center rounded-full border bg-background px-5 text-sm font-medium outline-none transition hover:bg-muted focus-visible:ring-4 focus-visible:ring-ring/40" onClick={() => toast.error("Upload failed", { description: "The file is larger than 10 MB." })}>
        Error
      </button>
      <Toaster />
    </div>
  );
}

export function RippleDialogDemo() {
  return (
    <RippleDialog
      trigger={
        <button type="button" className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground outline-none transition active:scale-[0.98] focus-visible:ring-4 focus-visible:ring-ring/40">
          Delete project
        </button>
      }
      title="Delete this project?"
      description="This removes the project and its 12 deployments. You can't undo this."
    >
      <div className="flex justify-end gap-2">
        <form method="dialog">
          <button className="inline-flex h-10 items-center rounded-full border bg-background px-5 text-sm font-medium outline-none transition hover:bg-muted focus-visible:ring-4 focus-visible:ring-ring/40">Cancel</button>
        </form>
        <form method="dialog">
          <button className="inline-flex h-10 items-center rounded-full bg-red-500 px-5 text-sm font-medium text-white">Delete</button>
        </form>
      </div>
    </RippleDialog>
  );
}

export function DriftTooltipDemo() {
  const icons: Array<[string, string]> = [
    ["Bold", "M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"],
    ["Italic", "M10 5h8M6 19h8M14 5l-4 14"],
    ["Add a link", "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"],
    ["Insert image", "M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4"],
  ];
  return (
    <div className="flex flex-col items-center gap-10">
      <div className="flex gap-1 rounded-2xl border bg-card p-1.5 shadow-sm">
        {icons.map(([label, d]) => (
          <DriftTooltip key={label} content={label}>
            <button type="button" aria-label={label} className="grid size-10 place-items-center rounded-xl text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50">
              <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
            </button>
          </DriftTooltip>
        ))}
      </div>
      <DriftTooltip content="Drifts after your cursor across the whole button" side="bottom">
        <button type="button" className="inline-flex h-10 items-center rounded-full border bg-background px-5 text-sm font-medium outline-none transition hover:bg-muted focus-visible:ring-4 focus-visible:ring-ring/40 px-10">
          Hover along me
        </button>
      </DriftTooltip>
    </div>
  );
}

export function TideDrawerDemo() {
  return (
    <TideDrawer
      trigger={
        <button type="button" className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground outline-none transition active:scale-[0.98] focus-visible:ring-4 focus-visible:ring-ring/40">
          Open drawer
        </button>
      }
      title="Share this page"
      description="Drag the handle down, press Escape or tap outside to close."
    >
      <div className="grid grid-cols-4 gap-3 text-center text-xs">
        {["WhatsApp", "Telegram", "Email", "Copy link"].map((s) => (
          <button key={s} type="button" className="flex flex-col items-center gap-2 rounded-2xl border p-4 hover:bg-muted">
            <span className="size-10 rounded-full bg-primary/15" />
            {s}
          </button>
        ))}
      </div>
    </TideDrawer>
  );
}

export function BloomPopoverDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <BloomPopover trigger="Notifications" label="Notification settings">
        <p className="text-sm font-medium">Notify me about</p>
        <div className="mt-3 space-y-2 text-sm">
          {["Comments", "Mentions", "New followers"].map((x, i) => (
            <label key={x} className="flex items-center justify-between gap-3">
              {x}
              <input type="checkbox" defaultChecked={i < 2} className="size-4 accent-[var(--primary)]" />
            </label>
          ))}
        </div>
      </BloomPopover>
      <BloomPopover trigger="Open above" side="top" align="end" label="About">
        <p className="text-sm text-muted-foreground">Opens above, aligned to the trigger&apos;s end.</p>
      </BloomPopover>
    </div>
  );
}

/* ---------- scroll ---------- */

export function ScrollDepthDemo() {
  return (
    <div className="w-full">
      <p className="mb-6 text-center text-sm text-muted-foreground">Scroll the page ↓ and watch the gauge</p>
      <ScrollDepth className="overflow-hidden rounded-xl text-white">
        {[
          ["Surface", "Sunlight reaches everything."],
          ["Twilight zone", "The last of the blue fades out."],
          ["Midnight zone", "Only what glows can be seen."],
          ["The abyss", "Cold, dark, and very quiet."],
        ].map(([t, d], i) => (
          <section key={t} className="flex min-h-[60vh] flex-col justify-center px-8 md:px-14">
            <p data-depth-mark className="font-mono text-xs tracking-[0.16em] text-cyan-200/80 uppercase">
              <span data-depth-value>{i * 250}</span> m
            </p>
            <p className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">{t}</p>
            <p className="mt-2 text-white/60">{d}</p>
          </section>
        ))}
      </ScrollDepth>
    </div>
  );
}

export function WaveProgressDemo() {
  return (
    <div className="w-full max-w-lg space-y-6 text-center">
      <WaveProgress />
      <p className="text-sm text-muted-foreground">The strip at the very top of this window fills as you scroll the page.</p>
      <div className="mx-auto w-full max-w-sm overflow-hidden rounded-xl border bg-background text-left shadow-sm">
        <div className="h-2 bg-muted">
          <WaveProgress fixed={false} className="!h-2" />
        </div>
        <div className="space-y-2 p-5">
          {[92, 80, 86, 64, 74].map((w) => (
            <span key={w} className="block h-2 rounded-full bg-muted" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Inline, with fixed={"{false}"}, it sits in the layout instead.</p>
    </div>
  );
}

export function WaveMaskRevealDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-4 md:grid-cols-2">
      <WaveMaskReveal className="overflow-hidden rounded-2xl">
        <img src="/demo/02.svg" alt="" className="aspect-[4/3] w-full object-cover" />
      </WaveMaskReveal>
      <WaveMaskReveal className="overflow-hidden rounded-2xl" from="top" duration={1.8}>
        <img src="/demo/06.svg" alt="" className="aspect-[4/3] w-full object-cover" />
      </WaveMaskReveal>
      <p className="text-center text-xs text-muted-foreground md:col-span-2">Press Replay to watch them rise again.</p>
    </div>
  );
}

export function TideTimelineDemo() {
  return (
    <div className="w-full max-w-md py-[10vh]">
      <p className="mb-8 text-center text-sm text-muted-foreground">Scroll the page ↓</p>
      <TideTimeline
        items={[
          { date: "Oct 2026", title: "The first wave", description: "Twenty motion components and a shadcn registry." },
          { date: "Nov 2026", title: "Blocks and templates", description: "Whole sections and landing pages, composed from the components." },
          { date: "Nov 2026", title: "Overlays", description: "Toasts, dialogs, drawers and popovers that move like water." },
          { date: "Dec 2026", title: "Into the deep", description: "Scroll depth, charts, carousels and a dozen more." },
        ]}
      />
    </div>
  );
}

/* ---------- text ---------- */

export function TideNumberDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-10">
      <div className="text-center">
        <TideNumber value="114" className="font-display text-[8rem] font-bold tracking-tight" />
        <p className="mt-2 text-sm text-muted-foreground">components and rising</p>
      </div>
      <TideNumber value="98%" level={0.9} color="#ffb199" deep="#ff7a59" className="font-display text-7xl font-bold tracking-tight" />
    </div>
  );
}

export function SunkenTextDemo() {
  return (
    <div className="w-full text-center">
      <SunkenText text="ombak" className="font-display text-[clamp(5rem,16vw,11rem)] leading-none font-bold tracking-tighter text-foreground/80" />
    </div>
  );
}

/* ---------- interaction ---------- */

export function WaveCompareDemo() {
  return (
    <WaveCompare
      className="aspect-[16/10] w-full max-w-2xl rounded-2xl"
      beforeLabel="Grayscale"
      afterLabel="Color"
      before={<img src="/demo/01.svg" alt="" className="object-cover grayscale" draggable={false} />}
      after={<img src="/demo/01.svg" alt="" className="object-cover" draggable={false} />}
    />
  );
}

export function DriftCarouselDemo() {
  return (
    <div className="w-full">
      <DriftCarousel label="Projects">
        {["01", "02", "03", "04", "05", "06"].map((n, i) => (
          <a key={n} href="#" onClick={(e) => e.preventDefault()} className="block w-56 rounded-2xl border bg-card p-2 shadow-sm">
            <img src={`/demo/${n}.svg`} alt="" className="aspect-[4/5] w-full rounded-xl object-cover" draggable={false} />
            <p className="px-2 pt-3 pb-1 text-sm font-medium">Project {i + 1}</p>
          </a>
        ))}
      </DriftCarousel>
      <p className="mt-4 text-center text-xs text-muted-foreground">Drag, flick, scroll sideways, or focus it and use the arrow keys.</p>
    </div>
  );
}

export function DemoCursorDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-6 sm:grid-cols-2">
      <DemoCursor>
        <div className="grid h-40 place-items-center rounded-2xl border bg-card text-sm font-medium transition duration-500 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-xl">
          Hover lifts this card
        </div>
      </DemoCursor>
      <DemoCursor mode="click">
        <div className="grid h-40 place-items-center rounded-2xl border bg-card">
          <RippleButton>Tapped for you</RippleButton>
        </div>
      </DemoCursor>
      <p className="text-center text-xs text-muted-foreground sm:col-span-2">Keep your mouse still for a moment and they play themselves, one at a time.</p>
    </div>
  );
}

export function WakeTrailDemo() {
  return (
    <WakeTrail className="flex h-[440px] w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#0b4a6e] to-[#031421]">
      <div className="pointer-events-none text-center text-white">
        <p className="font-display text-5xl font-bold tracking-tight md:text-6xl">Sail across.</p>
        <p className="mt-3 text-sm text-white/60">Move your cursor or drag a finger through the water.</p>
      </div>
    </WakeTrail>
  );
}

/* ---------- backgrounds ---------- */

export function RippleImageDemo() {
  return (
    <div className="w-full max-w-2xl">
      <RippleImage src="/demo/05.svg" alt="Abstract shapes in sea colors" className="aspect-[16/10] w-full rounded-2xl" />
      <p className="mt-4 text-center text-xs text-muted-foreground">Move across it, then click or tap to drop a stone.</p>
    </div>
  );
}

/* ---------- data ---------- */

export function SwellChartDemo() {
  return (
    <div className="w-full max-w-xl rounded-2xl border bg-card p-6">
      <p className="text-sm text-muted-foreground">Weekly signups</p>
      <p className="mt-1 font-display text-3xl font-bold tracking-tight">4,620</p>
      <SwellChart className="mt-6" data={[1200, 1480, 1390, 1910, 1820, 2450, 2300, 3100, 2980, 3650, 4020, 4620]} label="Weekly signups" />
    </div>
  );
}
