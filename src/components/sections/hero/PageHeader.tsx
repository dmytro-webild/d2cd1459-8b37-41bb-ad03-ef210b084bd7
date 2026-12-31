import { motion, useReducedMotion } from "motion/react";
import { List } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";
import SmartLink from "@/components/kit/SmartLink";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type PageHeaderProps = {
  tag?: string;
  title: string;
  highlight?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  ariaLabel?: string;
  className?: string;
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

const PageHeader = ({
  tag,
  title,
  highlight,
  description,
  primaryButton,
  secondaryButton,
  ariaLabel,
  className,
}: PageHeaderProps) => {
  const reduce = useReducedMotion();
  const appear = (y: number, delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { ...spring, delay },
        };

  return (
    <section
      aria-label={ariaLabel ?? [title, highlight].filter(Boolean).join(" ")}
      className={cn(
        "relative isolate overflow-hidden bg-transparent pb-[clamp(2.5rem,5vw,4rem)] pt-[clamp(6rem,10vw,8.5rem)] text-foreground",
        className,
      )}
    >
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {tag && (
          <motion.div
            {...appear(20, 0)}
            className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground"
          >
            <List aria-hidden="true" className="size-4 shrink-0 opacity-75" strokeWidth={1.5} />
            <p className="truncate text-[length:var(--text-label)] leading-[1.5]">{tag}</p>
          </motion.div>
        )}

        <MakroTitle
          tag="h1"
          text={title}
          highlight={highlight}
          immediate
          byLine
          delay={0.08}
          className="mt-[clamp(1.25rem,2.4vw,1.75rem)] max-w-[24ch] text-[length:var(--text-h1)] leading-[1.18] tracking-[var(--heading-tracking)]"
        />

        {description && (
          <motion.p
            {...appear(36, 0.25)}
            className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground"
          >
            {description}
          </motion.p>
        )}

        {(primaryButton || secondaryButton) && (
          <motion.div
            {...appear(36, 0.35)}
            className="mt-[clamp(1.5rem,3vw,2.5rem)] flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4"
          >
            {primaryButton && (
              <SmartLink href={primaryButton.href} className="btn-primary btn-lg w-full sm:w-auto">
                {primaryButton.text}
              </SmartLink>
            )}
            {secondaryButton && (
              <SmartLink
                href={secondaryButton.href}
                className="btn-secondary btn-lg w-full bg-card sm:w-auto"
              >
                {secondaryButton.text}
              </SmartLink>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default PageHeader;
