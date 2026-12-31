import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Mail, MapPin, Phone } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import MakroTitle from "@/components/kit/MakroTitle";
import { useSiteForm } from "@/components/kit/submitForm";
import { directionsHref, emailHref, filledHours, phoneHref, todayKey, type VisitDetails } from "@/components/kit/visitDetails";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactVisitPhotoTrayProps = VisitDetails & {
  tag?: string;
  title?: string;
  highlight?: string;
  description?: string;
  openTitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  askTime?: boolean;
  nameLabel?: string;
  emailLabel?: string;
  dayLabel?: string;
  timeLabel?: string;
  messageLabel?: string;
  submitText?: string;
  sentText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;
const HEADER_VIEW = { once: true, margin: "0px 0px -8% 0px" } as const;
const ITEM_VIEW = { once: true, margin: "0px 0px -10% 0px" } as const;

const ContactVisitPhotoTray = ({
  tag = "Contact",
  title = "Talk to us or",
  highlight = "drop by",
  description,
  openTitle = "Opening hours",
  hours = [],
  address = "",
  phone = "",
  email = "",
  imageSrc,
  imageAlt = "",
  askTime = false,
  nameLabel = "Name",
  emailLabel = "Email",
  dayLabel = "Day",
  timeLabel = "Time",
  messageLabel = "How can we help?",
  submitText = "Send message",
  sentText = "Thanks, we will write back soon",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  ariaLabel,
  className,
}: ContactVisitPhotoTrayProps) => {
  const reduce = useReducedMotion();
  const form = useSiteForm();
  const uid = useId();
  const [minDay] = useState(todayKey);
  const rows = filledHours(hours);
  const ways = [
    { value: address, href: directionsHref(address), external: true, icon: MapPin },
    { value: phone, href: phoneHref(phone), external: false, icon: Phone },
    { value: email, href: emailHref(email), external: false, icon: Mail },
  ].filter((way) => way.value.trim());
  const fields = [
    { name: "name", type: "text", label: nameLabel, autoComplete: "name", min: undefined },
    { name: "email", type: "email", label: emailLabel, autoComplete: "email", min: undefined },
    ...(askTime
      ? [
          { name: "day", type: "date", label: dayLabel, autoComplete: undefined, min: minDay },
          { name: "time", type: "time", label: timeLabel, autoComplete: undefined, min: undefined },
        ]
      : []),
  ];
  const board = rows.length > 0 || ways.length > 0 || Boolean(imageSrc);
  const rise = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 48 },
    whileInView: { opacity: 1, y: 0 },
    viewport: ITEM_VIEW,
    transition: { ...SPRING, delay },
  });

  const below = rows.length > 0 && ways.length > 0;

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
        <MakroTitle
          text={title}
          highlight={highlight}
          className="mt-5 max-w-[16em] text-center text-[length:var(--text-h1)] leading-[1.2] tracking-[var(--heading-tracking)]"
        />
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

        <div className={cn("mt-[clamp(2.5rem,5vw,3.5rem)] grid w-full grid-cols-1 gap-[var(--gap)]", board ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]" : "max-w-[46rem]")}>
          {board && (
            <motion.div {...rise(0.2)} className="min-w-0 rounded-[var(--radius-card)] bg-card p-[clamp(0.375rem,1vw,0.75rem)] text-card-foreground lg:order-2">
              <div className={cn("relative isolate flex h-full flex-col justify-end gap-2 overflow-hidden rounded-[var(--radius-image)] bg-deep p-[clamp(0.625rem,1.2vw,1rem)]", imageSrc && "min-h-[18rem] pt-[clamp(6.5rem,14vw,11rem)] sm:min-h-[20rem]")}>
                {imageSrc ? (
                  <ImageScrollParallax imageSrc={imageSrc} imageAlt={imageAlt} strength={0.1} className="absolute inset-0 -z-10 aspect-auto size-full rounded-none" />
                ) : (
                  <div aria-hidden="true" className="pointer-events-none absolute -right-[30%] -top-[30%] -z-10 aspect-square w-full rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_30%,transparent),transparent)]" />
                )}
                {rows.length > 0 && (
                  <motion.div {...rise(0.35)} className="rounded-[calc(var(--radius-image)*0.75)] bg-card p-[clamp(1rem,1.8vw,1.5rem)]">
                    <h3 className="text-[length:calc(var(--text-h3)*0.75)] leading-[1.4] tracking-[-0.02em] [overflow-wrap:anywhere]">{openTitle}</h3>
                    <ul className="mt-2 flex flex-col">
                      {rows.map((row, index) => (
                        <li key={index} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-b border-border py-2.5 last:border-b-0 last:pb-0">
                          <p className="min-w-0 text-[length:var(--text-body)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]">{row.day}</p>
                          <p className="text-balance min-w-0 rounded-[0.625rem] bg-background px-2.5 py-1 text-[length:var(--text-body)] leading-[1.4] text-foreground tabular-nums [overflow-wrap:anywhere]">{row.hours}</p>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
                {!below && ways.length > 0 && (
                  <ul className="flex flex-col gap-2">
                    {ways.map((way, index) => (
                      <motion.li key={way.href} {...rise(0.45 + index * 0.08)} className="min-w-0">
                        <a href={way.href} target={way.external ? "_blank" : undefined} rel={way.external ? "noopener noreferrer" : undefined} className="group flex min-w-0 items-center gap-3 rounded-[calc(var(--radius-image)*0.75)] bg-card p-1.5 pr-4">
                          <div aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-[calc(var(--radius-image)*0.75-0.25rem)] bg-accent text-accent-foreground transition-colors duration-300 group-hover:bg-deep group-hover:text-deep-foreground">
                            <way.icon className="size-[1.125rem]" strokeWidth={1.5} />
                          </div>
                          <p className="min-w-0 text-[length:var(--text-body)] leading-[1.4] [overflow-wrap:anywhere]">{way.value}</p>
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          )}

          {below && (
            <ul className="grid min-w-0 grid-cols-1 gap-2 lg:order-3 lg:col-span-2 lg:auto-cols-fr lg:grid-flow-col lg:gap-[var(--gap)]">
              {ways.map((way, index) => (
                <motion.li key={way.href} {...rise(0.2 + index * 0.08)} className="min-w-0">
                  <a href={way.href} target={way.external ? "_blank" : undefined} rel={way.external ? "noopener noreferrer" : undefined} className="group flex h-full min-w-0 items-center gap-3 rounded-[var(--radius-card)] bg-card p-[clamp(0.375rem,1vw,0.75rem)] pr-4 text-card-foreground">
                    <div aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-image)] bg-accent text-accent-foreground transition-colors duration-300 group-hover:bg-deep group-hover:text-deep-foreground">
                      <way.icon className="size-[1.125rem]" strokeWidth={1.5} />
                    </div>
                    <p className="min-w-0 text-balance text-[length:var(--text-body)] leading-[1.4] [overflow-wrap:anywhere]">{way.value}</p>
                  </a>
                </motion.li>
              ))}
            </ul>
          )}

          <motion.div {...rise(0.1)} className="min-w-0 rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,2.6vw,2.25rem)] text-card-foreground">
            <form onSubmit={form.onSubmit} className="flex h-full flex-col gap-[clamp(1.5rem,2.6vw,2.25rem)]">
              {form.honeypot}
              <div className="grid grid-cols-1 gap-[clamp(1.5rem,2.6vw,2.25rem)] sm:grid-cols-2">
                {fields.map((field) => (
                  <div key={field.name} className="flex min-w-0 flex-col gap-1">
                    <label htmlFor={`${uid}-${field.name}`} className="text-[length:var(--text-body)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]">{field.label}</label>
                    <input id={`${uid}-${field.name}`} name={field.name} type={field.type} min={field.min} autoComplete={field.autoComplete} required disabled={form.sent} className="h-12 w-full min-w-0 appearance-none rounded-none border-0 border-b border-border bg-transparent text-[length:max(1rem,var(--text-body-lg))] text-card-foreground outline-none transition-colors duration-300 focus:border-foreground disabled:opacity-60" />
                  </div>
                ))}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <label htmlFor={`${uid}-message`} className="text-[length:var(--text-body)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]">{messageLabel}</label>
                <textarea id={`${uid}-message`} name="message" required={!askTime} rows={askTime ? 3 : 5} disabled={form.sent} className="w-full min-w-0 flex-1 resize-none rounded-none border-0 border-b border-border bg-transparent py-3 text-[length:max(1rem,var(--text-body-lg))] leading-[1.5] text-card-foreground outline-none transition-colors duration-300 focus:border-foreground disabled:opacity-60" />
              </div>
              <div>
                <button type="submit" disabled={form.sent || form.sending} className="btn-primary w-full max-w-full whitespace-normal disabled:cursor-default">
                  <p>{form.sent ? sentText : form.sending ? sendingText : form.failed ? errorText : submitText}</p>
                </button>
                <p role="status" className="sr-only">{form.sent ? sentText : form.failed ? errorText : ""}</p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactVisitPhotoTray;
