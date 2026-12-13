import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

export type SplitTestimonialItem = {
    id: string;
    tag: string;
    quote: string;
    detail?: string;
    name: string;
    role: string;
};

export type SplitTestimonialPortrait = {
    src: string;
    alt: string;
    width: number;
    height: number;
};

export type SplitTestimonialLabels = {
    next: string;
    goTo: (position: number, total: number) => string;
};

const easeOut = [0.22, 1, 0.36, 1] as const;

/**
 * Split presentation: a statement on one side and a portrait on the other.
 * Clicking the statement or the "next" control moves to the following item.
 * Without a portrait, a monogram panel keeps the layout intact.
 */
export function TestimonialsSplit({
    items,
    portrait,
    monogram,
    labels,
}: {
    items: SplitTestimonialItem[];
    portrait?: SplitTestimonialPortrait | null;
    monogram: string;
    labels: SplitTestimonialLabels;
}) {
    const [activeIndex, setActiveIndex] = useState(0);
    const reduceMotion = useReducedMotion() ?? false;
    const active = items[activeIndex];

    if (!active) {
        return null;
    }

    const showNext = () => {
        setActiveIndex((index) => (index + 1) % items.length);
    };

    const rise = reduceMotion ? 0 : 28;

    return (
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-24">
            <div
                className="order-2 flex cursor-pointer flex-col gap-8 lg:order-1"
                onClick={showNext}
            >
                <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                        key={`${active.id}-tag`}
                        className="archive-label"
                        initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                        transition={{ duration: reduceMotion ? 0 : 0.3 }}
                    >
                        {active.tag}
                    </motion.p>
                </AnimatePresence>

                <div className="relative min-h-[13rem] overflow-hidden sm:min-h-[11rem]">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={active.id}
                            aria-live="polite"
                            initial={{ opacity: 0, y: rise }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -rise }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.5,
                                ease: easeOut,
                            }}
                        >
                            <p className="max-w-[22ch] font-display text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.08] text-foreground">
                                {active.quote}
                            </p>
                            {active.detail && (
                                <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
                                    {active.detail}
                                </p>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={`${active.id}-author`}
                        className="flex items-center gap-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.3,
                            delay: reduceMotion ? 0 : 0.15,
                        }}
                    >
                        <span className="h-px w-10 bg-foreground/25" />
                        <div>
                            <p className="text-sm font-medium text-foreground">
                                {active.name}
                            </p>
                            <p className="frontend-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
                                {active.role}
                            </p>
                        </div>
                    </motion.div>
                </AnimatePresence>

                <div
                    className="flex flex-wrap items-center gap-6"
                    onClick={(event) => event.stopPropagation()}
                >
                    <div className="flex items-center gap-1">
                        {items.map((item, index) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                className="group/dot flex h-9 w-9 items-center justify-center rounded-full"
                                aria-label={labels.goTo(
                                    index + 1,
                                    items.length,
                                )}
                                aria-current={
                                    index === activeIndex ? 'true' : undefined
                                }
                            >
                                <span
                                    className={`block h-2 w-2 rounded-full transition-all duration-300 ${
                                        index === activeIndex
                                            ? 'scale-100 bg-foreground ring-1 ring-foreground/30 ring-offset-4 ring-offset-background'
                                            : 'scale-75 bg-muted-foreground/40 group-hover/dot:scale-100 group-hover/dot:bg-muted-foreground'
                                    }`}
                                />
                            </button>
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={showNext}
                        className="group/next inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent-ink"
                    >
                        {labels.next}
                        <ArrowRight
                            aria-hidden="true"
                            size={16}
                            className="transition-transform duration-200 group-hover/next:translate-x-0.5"
                        />
                    </button>
                </div>
            </div>

            <div className="order-1 w-40 sm:w-52 lg:order-2 lg:w-[20rem]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-border bg-card">
                    {portrait ? (
                        <img
                            src={portrait.src}
                            alt={portrait.alt}
                            width={portrait.width}
                            height={portrait.height}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div
                            className="frontend-mist flex h-full w-full items-center justify-center"
                            aria-hidden="true"
                        >
                            <span className="font-display text-4xl text-foreground/80 lg:text-6xl">
                                {monogram}
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default TestimonialsSplit;
