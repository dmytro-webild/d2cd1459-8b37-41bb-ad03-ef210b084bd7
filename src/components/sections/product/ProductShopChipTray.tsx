import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady } from "@/components/kit/kitMotion";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";
import ShopAction from "@/components/kit/ShopAction";

type ShopItem = {
  id?: string;
  name: string;
  price: string;
  compareAtPrice?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  soldOut?: boolean;
  href?: string;
  onClick?: () => void;
};

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ProductShopChipTrayProps = {
  tag?: string;
  title: string;
  highlight?: string;
  description?: string;
  items: ShopItem[];
  buyText?: string;
  soldOutText?: string;
  statusText?: string;
  ariaLabel?: string;
  className?: string;
};

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;
const HEADER_VIEW = { once: true, margin: "0px 0px -8% 0px" } as const;

const Card = ({ item, index, buyText, soldOutText }: { item: ShopItem; index: number; buyText: string; soldOutText: string }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const ready = useImageReady(ref, inView);
  const label = item.soldOut ? soldOutText : buyText;
  const delay = (index % 3) * 0.1;

  return (
    <motion.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ ...SPRING, delay }}
      className="grid h-full w-full grid-cols-[8.5rem_minmax(0,1fr)] grid-rows-[1fr_auto] gap-x-3 gap-y-2 rounded-[var(--radius-card)] bg-card p-2 text-card-foreground sm:flex sm:flex-col sm:gap-0"
    >
      <ShopAction item={item} className="block w-full self-start">
        <div data-wash-frame="" className="relative isolate aspect-square overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)] sm:aspect-[6/5]">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-1 bg-[radial-gradient(80%_75%_at_12%_8%,color-mix(in_srgb,var(--card)_75%,transparent),transparent),radial-gradient(70%_65%_at_92%_100%,color-mix(in_srgb,var(--accent)_45%,transparent),transparent)]"
          />
          {item.imageSrc && (
            <div className="absolute inset-2 overflow-hidden rounded-[calc(var(--radius-image)*0.75)] shadow-[0_1.5rem_3rem_-1.5rem_color-mix(in_srgb,var(--deep)_45%,transparent)] sm:inset-[clamp(1rem,7%,1.75rem)] sm:rounded-[var(--radius-image)]">
              <MotionMedia
                src={item.imageSrc}
                alt={item.imageAlt ?? item.name}
                loading="lazy"
                decoding="async"
                initial={reduce ? false : { scale: 1.18 }}
                animate={inView && ready ? { scale: 1 } : undefined}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay }}
                className="size-full object-cover"
              />
            </div>
          )}
        </div>
      </ShopAction>
      <div className="min-w-0 py-2 pr-2 sm:flex-1 sm:px-[clamp(0.75rem,1.4vw,1rem)] sm:pb-[clamp(1rem,1.8vw,1.5rem)] sm:pt-[clamp(1rem,1.8vw,1.5rem)]">
        <h3 className="text-[length:calc(var(--text-h3)*0.7)] leading-[1.35] tracking-[-0.02em] text-balance [overflow-wrap:anywhere]">{item.name}</h3>
        {item.description && <p className="mt-1.5 text-[length:var(--text-body)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]">{item.description}</p>}
      </div>
      <div className="col-span-2 flex flex-wrap items-center gap-1 rounded-[calc(var(--radius-card)-0.5rem)] bg-background p-1 text-foreground">
        <p className="flex min-h-12 grow-[999] flex-wrap items-center gap-x-2 whitespace-nowrap px-3 text-[length:calc(var(--text-h3)*0.75)] leading-[1.2] tracking-[-0.03em] tabular-nums">
          {item.price}
          {item.compareAtPrice && <s className="text-[length:var(--text-small)] tracking-normal text-muted-foreground">{item.compareAtPrice}</s>}
        </p>
        {buyText && (
          <ShopAction
            item={item}
            buy
            label={`${label}: ${item.name}`}
            className={
              item.soldOut
                ? "inline-flex min-h-12 grow cursor-not-allowed items-center justify-center rounded-[calc(var(--radius-card)-0.75rem)] border border-border px-6 text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
                : "btn-primary grow [--b-cr:0.5rem] [--b-r:calc(var(--radius-card)-0.75rem)]"
            }
          >
            <p>{label}</p>
          </ShopAction>
        )}
      </div>
    </motion.article>
  );
};

const ProductShopChipTray = ({ tag, title, highlight, description, items = [], buyText = "Buy now", soldOutText = "Sold out", statusText, ariaLabel, className }: ProductShopChipTrayProps) => {
  const reduce = useReducedMotion();
  const count = items.length;
  const pair = count === 2 || count === 4;
  const four = count >= 7 && count % 4 !== 1;

  return (
    <section aria-label={ariaLabel ?? [title, highlight].filter(Boolean).join(" ")} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {tag && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={HEADER_VIEW}
            transition={SPRING}
            className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] leading-[1.5] text-secondary-foreground whitespace-nowrap"
          >
            {tag}
          </motion.p>
        )}
        <MakroTitle text={title} highlight={highlight} className="mt-5 max-w-[16em] text-center text-[length:var(--text-h1)] leading-[1.2] tracking-[var(--heading-tracking)]" />
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 72 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={HEADER_VIEW}
            transition={SPRING}
            className="mt-5 max-w-[30em] text-center text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground text-balance"
          >
            {description}
          </motion.p>
        )}
        {count === 0 && statusText && (
          <p role="status" className="mt-[clamp(2.5rem,5vw,3.5rem)] rounded-[var(--radius-card)] bg-card px-6 py-4 text-center text-[length:var(--text-body)] leading-[1.5] text-card-foreground">
            {statusText}
          </p>
        )}
        {count > 0 && (
          <ul className={cn("mt-[clamp(2.5rem,5vw,3.5rem)] flex w-full flex-wrap justify-center gap-[var(--gap)]", pair && "max-w-[56rem]", count === 1 && "max-w-[28rem]")}>
            {items.map((item, index) => (
              <li
                key={item.id ?? index}
                className={cn("flex w-full min-w-0", count > 1 && "sm:w-[calc((100%-var(--gap))/2)]", count > 1 && !pair && "lg:w-[calc((100%-2*var(--gap))/3)]", four && "xl:w-[calc((100%-3*var(--gap))/4)]")}
              >
                <Card item={item} index={index} buyText={buyText} soldOutText={soldOutText} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default ProductShopChipTray;
