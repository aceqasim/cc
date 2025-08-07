import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";

export default function HeroLanding() {
  return (
    <section className="space-y-6 py-12 sm:py-20 lg:py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container flex max-w-5xl flex-col items-center gap-5 text-center">
        <div className={cn(
          buttonVariants({ variant: "outline", size: "sm", rounded: "full" }),
          "px-4 border-primary/50 bg-primary/5 hover:bg-primary/10 cursor-default"
        )}>
          <span className="mr-2">🚀</span>
          <span>Next cohort starts in September 2024</span>
        </div>

        <h1 className="text-balance font-urban text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-[66px] bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
          Become a
          <span className="block">Code Commando</span>
        </h1>

        <p
          className="max-w-2xl text-balance text-lg leading-normal text-muted-foreground sm:text-xl sm:leading-8"
          style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
        >
          Transform your career with our intensive 30-day coding bootcamp. 
          Master in-demand technologies and join our elite network of developers.
        </p>

        <div
          className="flex flex-col sm:flex-row justify-center gap-3 w-full max-w-md"
          style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
        >
          <Link
            href="/apply"
            prefetch={true}
            className={cn(
              buttonVariants({ size: "lg", rounded: "full" }),
              "gap-2 text-base h-12 px-8"
            )}
          >
            <span>Apply Now</span>
            <Icons.arrowRight className="size-4" />
          </Link>
          <Link
            href="#curriculum"
            className={cn(
              buttonVariants({
                variant: "outline",
                size: "lg",
                rounded: "full",
              }),
              "h-12 text-base"
            )}
          >
            View Curriculum
          </Link>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div 
                key={i}
                className="h-10 w-10 rounded-full border-2 border-background bg-muted-foreground/10 flex items-center justify-center text-sm font-medium"
              >
                {i === 5 ? '+50' : `A${i}`}
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Join 500+ alumni who transformed their careers
          </p>
        </div>
      </div>
    </section>
  );
}
