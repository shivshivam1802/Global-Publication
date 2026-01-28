"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      <div className="mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-sm font-medium text-foreground">
              Now Accepting Applications
            </span>
          </div>

          <h1 className="text-balance text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            English Handwriting
            <br />
            <span className="italic font-normal">Work From Home</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Turn your beautiful handwriting into income. We provide the novels and A4 paper sheets, you write neatly and earn from home.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Button size="lg" className="rounded-full px-8 h-12 text-base" asChild>
              <Link href="#apply">
                Apply Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base bg-transparent" asChild>
              <Link href="#about">Learn More</Link>
            </Button>
          </div>

          <div className="mt-20 grid grid-cols-3 gap-8 sm:gap-16 border-t border-border pt-12">
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-4xl font-semibold text-foreground">100%</span>
              <span className="mt-1 text-sm text-muted-foreground">Work From Home</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-4xl font-semibold text-foreground">Simple</span>
              <span className="mt-1 text-sm text-muted-foreground">Handwriting Task</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-4xl font-semibold text-foreground">Flexible</span>
              <span className="mt-1 text-sm text-muted-foreground">Schedule</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
