"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { useLowPowerMode } from "@/hooks/use-low-power";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { HeroFallback } from "@/components/sections/hero/hero-fallback";
import { Typewriter } from "@/components/sections/hero/typewriter";

// three.js and R3F load only on capable desktops, and only after the hero is on screen.
const NeuralScene = dynamic(() => import("@/components/sections/hero/neural-scene"), {
  ssr: false,
  loading: () => null,
});

const PHRASES = ["AI Automation", "ERP Systems", "CRM Platforms", "SaaS Products", "Custom Software"] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const lowPower = useLowPowerMode();

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl"
      />
      <div aria-hidden="true" className="absolute top-40 -right-32 -z-10 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:pt-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <span className="size-1.5 rounded-full bg-secondary" aria-hidden="true" />
            Software house for AI, ERP, CRM and SaaS
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="mt-6 font-display text-4xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-6xl"
          >
            Intelligent software for <br className="hidden sm:block" />
            <Typewriter phrases={PHRASES} />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Button asChild variant="gradient" size="lg">
                <Link href="/get-a-quote">
                  Get a quote
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="outline" size="lg">
                <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
                  <CalendarCheck aria-hidden="true" />
                  Book a free consultation
                </a>
              </Button>
            </Magnetic>
          </motion.div>

          <p className="mt-6 text-sm text-muted-foreground">
            Fixed-price options · Senior engineers · You own the code
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
          className="glass relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-3xl"
        >
          <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-40" />
          <div className="absolute inset-0">{lowPower ? <HeroFallback /> : <NeuralScene />}</div>
        </motion.div>
      </div>
    </section>
  );
}
