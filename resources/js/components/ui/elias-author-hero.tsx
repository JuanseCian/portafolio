import {
    AnimatePresence,
    motion,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
} from 'motion/react';
import {
    ArrowDownRight,
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    Check,
} from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';

type ClassValue = string | false | null | undefined;

const cn = (...classes: ClassValue[]) => classes.filter(Boolean).join(' ');

export interface EliasNavItem {
    label: string;
    href: string;
    active?: boolean;
}

export interface EliasBook {
    label: string;
    title: string;
    coverLines: string[];
    topics: string[];
    art: 'sunrise' | 'lamp' | 'path' | 'days';
    colors: {
        cover: string;
        type: string;
        spine: string;
    };
    chapter: string;
    chapterTitle: string;
    text: string;
}

export interface EliasLetter {
    eyebrow: string;
    greeting: string;
    stamp: string;
    postmark: string;
    seal: string;
    sealing: string;
    messages: string[];
    counter: string;
}

export interface EliasSocialLink {
    label: string;
    href: string;
}

export interface EliasMotion {
    letterStagger: number;
    bookCycle: number;
    spotlightRadius: number;
}

export interface EliasProps {
    brand?: {
        name: string;
        href: string;
    };
    navLinks?: {
        left: EliasNavItem[];
        right: EliasNavItem[];
    };
    navCta?: {
        label: string;
        href: string;
    };
    navStatus?: {
        label: string;
        detail: string;
    };
    name?: {
        first: string;
        last: string;
    };
    nameCycle?: string[];
    intro?: {
        roles: string[];
        headline: string[];
        description: string;
    };
    portrait?: {
        src: string;
        alt: string;
        width: number;
        height: number;
    };
    books?: EliasBook[];
    bookCard?: {
        href: string;
        open: string;
        close: string;
        folio: string;
    };
    letter?: EliasLetter;
    socialLinks?: EliasSocialLink[];
    motion?: Partial<EliasMotion>;
    reducedMotion?: boolean;
    className?: string;
    showNavbar?: boolean;
}

const DEFAULT_LETTER: EliasLetter = {
    eyebrow: '',
    greeting: '',
    stamp: '',
    postmark: '',
    seal: '',
    sealing: '',
    messages: [],
    counter: '',
};

const DEFAULT_MOTION: EliasMotion = {
    letterStagger: 0.042,
    bookCycle: 4.8,
    spotlightRadius: 180,
};

const COVER_ART = {
    sunrise: () => (
        <svg viewBox="0 0 100 139" aria-hidden="true" className="ea-book-art">
            <rect width="100" height="139" fill="#d8c7ff" />
            <circle cx="50" cy="93" r="36" fill="#eee8ff" />
            <path d="M20 95a30 30 0 0 1 60 0Z" fill="#c084fc" />
            <rect y="95" width="100" height="44" fill="#b99ae8" />
            <path d="M15 108h70M25 118h50M36 128h28" stroke="#8e65c4" strokeWidth="2" />
        </svg>
    ),
    lamp: () => (
        <svg viewBox="0 0 100 139" aria-hidden="true" className="ea-book-art">
            <rect width="100" height="139" fill="#d7e3e1" />
            <circle cx="69" cy="70" r="32" fill="#f4f1db" />
            <circle cx="69" cy="70" r="14" fill="#fff8ce" />
            <rect x="12" y="111" width="57" height="10" rx="2" fill="#86b4ad" />
            <rect x="18" y="101" width="46" height="10" rx="2" fill="#aecbc3" />
            <rect x="0" y="122" width="100" height="17" fill="#b7d1ca" />
        </svg>
    ),
    path: () => (
        <svg viewBox="0 0 100 139" aria-hidden="true" className="ea-book-art">
            <rect width="100" height="139" fill="#e5d8f5" />
            <circle cx="80" cy="27" r="8" fill="#fbf7ff" />
            <path
                d="M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18"
                fill="none"
                stroke="#a98bd5"
                strokeLinecap="round"
                strokeWidth="8"
            />
            <g fill="#fbf7ff">
                <circle cx="79" cy="128" r="1.8" />
                <circle cx="65" cy="116" r="1.8" />
                <circle cx="73" cy="100" r="1.8" />
                <circle cx="60" cy="88" r="1.8" />
                <circle cx="42" cy="82" r="1.8" />
            </g>
        </svg>
    ),
    days: () => (
        <svg viewBox="0 0 100 139" aria-hidden="true" className="ea-book-art">
            <rect width="100" height="139" fill="#d9e8f5" />
            {Array.from({ length: 20 }, (_, index) => (
                <circle
                    key={index}
                    cx={20 + (index % 5) * 15}
                    cy={82 + Math.floor(index / 5) * 11}
                    r={index === 12 ? 5 : 3.4}
                    fill={index === 12 ? '#c084fc' : '#9fc1dc'}
                />
            ))}
        </svg>
    ),
};

const InkButton = ({
    label,
    href,
    icon = 'right',
}: {
    label: string;
    href: string;
    icon?: 'right' | 'up-right';
}) => {
    const Icon = icon === 'up-right' ? ArrowUpRight : ArrowRight;

    return (
        <a href={href} className="ea-cta">
            <span>{label}</span>
            <span className="ea-cta-mark" aria-hidden="true">
                <Icon size={15} strokeWidth={1.8} />
            </span>
        </a>
    );
};

function BookCard({
    books,
    card,
    reduced,
    cycle,
}: {
    books: EliasBook[];
    card: NonNullable<EliasProps['bookCard']>;
    reduced: boolean;
    cycle: number;
}) {
    const [index, setIndex] = useState(0);
    const [open, setOpen] = useState(false);
    const [paused, setPaused] = useState(false);
    const book = books[index];
    const CoverArt = COVER_ART[book.art];

    useEffect(() => {
        if (reduced || paused || open || books.length < 2) {
            return;
        }

        const timer = window.setTimeout(() => {
            setIndex((current) => (current + 1) % books.length);
        }, cycle * 1000);

        return () => window.clearTimeout(timer);
    }, [books.length, cycle, index, open, paused, reduced]);

    return (
        <figure
            className="ea-book"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <button
                type="button"
                className="ea-book-frame"
                aria-expanded={open}
                aria-label={`${open ? card.close : card.open} ${book.title}`}
                onClick={() => setOpen((value) => !value)}
            >
                <AnimatePresence initial={false} mode="wait">
                    <motion.div
                        key={book.title}
                        className="ea-book-slot"
                        initial={reduced ? false : { x: '16%', opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={reduced ? undefined : { x: '-16%', opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.55, ease: [0.23, 1, 0.32, 1] }}
                    >
                        <motion.div
                            className="ea-book-object"
                            animate={{
                                rotateY: open ? 0 : -16,
                                rotateX: open ? 0 : 5,
                                y: open ? -4 : 0,
                            }}
                            transition={
                                reduced
                                    ? { duration: 0 }
                                    : { type: 'spring', stiffness: 130, damping: 18 }
                            }
                            style={
                                {
                                    '--ea-cover': book.colors.cover,
                                    '--ea-cover-type': book.colors.type,
                                    '--ea-spine': book.colors.spine,
                                } as CSSProperties
                            }
                        >
                            <span className="ea-book-page">
                                <span className="ea-book-page-copy">{book.text}</span>
                                <span className="ea-book-page-folio">{card.folio}</span>
                            </span>
                            <span className="ea-book-spine">{book.title}</span>
                            <span className="ea-book-cover">
                                <CoverArt />
                                <span className="ea-book-cover-title">
                                    {book.coverLines.map((line) => (
                                        <span key={line}>{line}</span>
                                    ))}
                                </span>
                            </span>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>
                <span className="ea-book-cue">
                    <BookOpen size={15} aria-hidden="true" />
                    {open ? 'Cerrar' : 'Abrir'}
                </span>
            </button>

            <figcaption className="ea-book-caption">
                <span>
                    <strong>{book.label}</strong>
                    <small>{book.topics.join(' / ')}</small>
                </span>
                <a href={card.href} aria-label={`Conocer ${book.title}`}>
                    <ArrowUpRight size={16} aria-hidden="true" />
                </a>
            </figcaption>
        </figure>
    );
}

function TomorrowLetter({
    letter,
    reduced,
    stagger,
}: {
    letter: EliasLetter;
    reduced: boolean;
    stagger: number;
}) {
    const [index, setIndex] = useState(0);
    const [typed, setTyped] = useState(reduced ? letter.messages[0].length : 0);
    const message = letter.messages[index];
    const complete = typed >= message.length;

    useEffect(() => {
        if (reduced) {
            return;
        }

        if (!complete) {
            const timer = window.setTimeout(
                () => setTyped((value) => value + 1),
                stagger * 1000,
            );

            return () => window.clearTimeout(timer);
        }

        const timer = window.setTimeout(() => {
            setIndex((value) => (value + 1) % letter.messages.length);
            setTyped(0);
        }, 4200);

        return () => window.clearTimeout(timer);
    }, [complete, letter.messages.length, reduced, stagger]);

    return (
        <section className="ea-letter" aria-label={letter.eyebrow}>
            <div className="ea-letter-paper">
                <div className="ea-letter-head">
                    <p>{letter.eyebrow}</p>
                    <span className={cn('ea-stamp', complete && 'is-ready')}>
                        {complete ? <Check size={12} /> : letter.stamp}
                    </span>
                </div>
                <p className="ea-letter-greeting">{letter.greeting}</p>
                <p className="ea-letter-message">
                    {message.slice(0, typed)}
                    {!complete && <span className="ea-caret" aria-hidden="true" />}
                </p>
                <div className="ea-letter-footer">
                    <span>
                        {letter.counter} {String(index + 1).padStart(2, '0')} /{' '}
                        {String(letter.messages.length).padStart(2, '0')}
                    </span>
                    <span>{complete ? letter.sealing : 'Escribiendo'}</span>
                </div>
            </div>
        </section>
    );
}

function HeroNav({
    brand,
    links,
    cta,
    status,
}: {
    brand: NonNullable<EliasProps['brand']>;
    links: NonNullable<EliasProps['navLinks']>;
    cta?: EliasProps['navCta'];
    status: NonNullable<EliasProps['navStatus']>;
}) {
    return (
        <header className="ea-wrap ea-nav-wrap">
            <nav className="ea-nav" aria-label="Navegación del autor">
                <a href={brand.href} className="ea-brand">
                    {brand.name}
                </a>
                <span className="ea-status">
                    <i aria-hidden="true" />
                    {status.label} <b>·</b> {status.detail}
                </span>
                <div className="ea-nav-links ea-nav-links-left">
                    {links.left.map((link) => (
                        <a key={link.href} href={link.href} aria-current={link.active ? 'page' : undefined}>
                            {link.label}
                        </a>
                    ))}
                </div>
                <div className="ea-nav-links ea-nav-links-right">
                    {links.right.map((link) => (
                        <a key={link.href} href={link.href} aria-current={link.active ? 'page' : undefined}>
                            {link.label}
                        </a>
                    ))}
                </div>
                {cta && <InkButton label={cta.label} href={cta.href} icon="up-right" />}
            </nav>
        </header>
    );
}

function TypewriterName({
    values,
    reduced,
}: {
    values: string[];
    reduced: boolean;
}) {
    const [index, setIndex] = useState(0);
    const [typed, setTyped] = useState(values[0] ?? '');
    const sequenceKey = values.join('\u0000');

    useEffect(() => {
        const value = values[index % values.length] ?? '';

        if (reduced) {
            setTyped(value);

            return;
        }

        let position = 0;
        setTyped('');

        let typingTimer: number | undefined;
        let holdTimer: number | undefined;
        let erasingTimer: number | undefined;
        let switchTimer: number | undefined;

        typingTimer = window.setInterval(() => {
            position += 1;
            setTyped(value.slice(0, position));

            if (position >= value.length) {
                window.clearInterval(typingTimer);
                holdTimer = window.setTimeout(() => {
                    let remaining = value.length;

                    erasingTimer = window.setInterval(() => {
                        remaining -= 1;
                        setTyped(value.slice(0, remaining));

                        if (remaining <= 0) {
                            window.clearInterval(erasingTimer);
                            switchTimer = window.setTimeout(() => {
                                setIndex(
                                    (current) =>
                                        (current + 1) % values.length,
                                );
                            }, 480);
                        }
                    }, 62);
                }, 3800);
            }
        }, 82);

        return () => {
            if (typingTimer) {
                window.clearInterval(typingTimer);
            }
            if (holdTimer) {
                window.clearTimeout(holdTimer);
            }
            if (erasingTimer) {
                window.clearInterval(erasingTimer);
            }
            if (switchTimer) {
                window.clearTimeout(switchTimer);
            }
        };
    }, [index, reduced, sequenceKey, values]);

    const lines = typed.split('\n');

    return (
        <span
            className="ea-name-typewriter"
            aria-label={typed.replace(/\n/g, ' ')}
            aria-live="polite"
        >
            {lines.map((line, lineIndex) => (
                <span
                    key={`${lineIndex}-${line}`}
                    className="ea-name-typewriter-line"
                >
                    {line}
                    {lineIndex === lines.length - 1 && !reduced && (
                        <span className="ea-name-caret" aria-hidden="true" />
                    )}
                </span>
            ))}
        </span>
    );
}

export function Elias({
    brand = { name: '', href: '#top' },
    navLinks = { left: [], right: [] },
    navCta,
    navStatus = { label: '', detail: '' },
    name = { first: '', last: '' },
    nameCycle = [],
    intro = { roles: [], headline: [], description: '' },
    portrait,
    books = [],
    bookCard = { href: '#proyectos', open: 'Abrir', close: 'Cerrar', folio: '01' },
    letter,
    socialLinks = [],
    motion: motionOverrides,
    reducedMotion,
    className,
    showNavbar = true,
}: EliasProps) {
    const systemReduced = useReducedMotion();
    const reduce = reducedMotion ?? systemReduced ?? false;
    const [ready, setReady] = useState(reduce);
    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);
    const smoothX = useSpring(pointerX, { stiffness: 60, damping: 18 });
    const smoothY = useSpring(pointerY, { stiffness: 60, damping: 18 });
    const portraitX = useTransform(smoothX, (value) => value * 12);
    const firstX = useTransform(smoothX, (value) => value * -7);
    const lastX = useTransform(smoothX, (value) => value * -10);
    const settings = useMemo(
        () => ({ ...DEFAULT_MOTION, ...motionOverrides }),
        [motionOverrides],
    );

    useEffect(() => {
        if (reduce) {
            setReady(true);
            return;
        }

        const timer = window.setTimeout(() => setReady(true), 120);

        return () => window.clearTimeout(timer);
    }, [reduce]);

    const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
        if (reduce || event.pointerType !== 'mouse') {
            return;
        }

        pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
        pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
    };

    const handlePointerLeave = () => {
        pointerX.set(0);
        pointerY.set(0);
    };

    return (
        <>
            <style>{EliasStyles}</style>
            <section
                id="top"
                data-slot="elias"
                className={cn('ea-hero bg-background text-foreground', className)}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
            >
                {showNavbar && (
                    <motion.div
                        initial={reduce ? false : { opacity: 0, y: -10 }}
                        animate={ready ? { opacity: 1, y: 0 } : undefined}
                        transition={{ duration: reduce ? 0 : 0.55, ease: [0.23, 1, 0.32, 1] }}
                    >
                        <HeroNav brand={brand} links={navLinks} cta={navCta} status={navStatus} />
                    </motion.div>
                )}

                <div className="ea-wind-scene" aria-hidden="true">
                    <span className="ea-wind-stroke ea-wind-stroke-one" />
                    <span className="ea-wind-stroke ea-wind-stroke-two" />
                    <span className="ea-wind-stroke ea-wind-stroke-three" />
                    <span className="ea-wind-stroke ea-wind-stroke-four" />
                    <span className="ea-wind-stroke ea-wind-stroke-five" />
                    <span className="ea-leaf ea-leaf-one" />
                    <span className="ea-leaf ea-leaf-two" />
                    <span className="ea-leaf ea-leaf-three" />
                    <span className="ea-leaf ea-leaf-four" />
                    <span className="ea-leaf ea-leaf-five" />
                    <span className="ea-leaf ea-leaf-six" />
                    <span className="ea-leaf ea-leaf-seven" />
                    <span className="ea-leaf ea-leaf-eight" />
                    <span className="ea-leaf ea-leaf-nine" />
                    <span className="ea-leaf ea-leaf-ten" />
                    <span className="ea-wind-trace ea-wind-trace-one" />
                    <span className="ea-wind-trace ea-wind-trace-two" />
                    <span className="ea-wind-trace ea-wind-trace-three" />
                    <span className="ea-wind-trace ea-wind-trace-four" />
                    <span className="ea-wind-trace ea-wind-trace-five" />
                    <span className="ea-wind-trace ea-wind-trace-six" />
                </div>

                <div className="ea-wrap ea-stage">
                    <div className={cn('ea-canvas', !letter && 'ea-canvas--no-letter')}>
                        <div className="ea-figure">
                            <div className="ea-decorative-lines" aria-hidden="true">
                                <span className="ea-decorative-line ea-decorative-line-one" />
                                <span className="ea-decorative-line ea-decorative-line-two" />
                                <span className="ea-decorative-line ea-decorative-line-three" />
                            </div>
                            <motion.div
                                className="ea-name"
                                style={{ x: firstX }}
                                initial={reduce ? false : { opacity: 0, y: 28 }}
                                animate={ready ? { opacity: 1, y: 0 } : undefined}
                                transition={{ duration: reduce ? 0 : 0.9, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
                            >
                                {nameCycle.length > 0 ? (
                                    <TypewriterName
                                        values={nameCycle}
                                        reduced={reduce}
                                    />
                                ) : (
                                    <>
                                        <span className="ea-name-first">{name.first}</span>
                                        <motion.span className="ea-name-last" style={{ x: lastX }}>
                                            {name.last}
                                        </motion.span>
                                    </>
                                )}
                            </motion.div>
                            {portrait && (
                                <motion.img
                                    src={portrait.src}
                                    alt={portrait.alt}
                                    width={portrait.width}
                                    height={portrait.height}
                                    className="ea-portrait"
                                    style={{ x: portraitX }}
                                    initial={reduce ? false : { opacity: 0, y: 34, scale: 1.03 }}
                                    animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
                                    transition={{ duration: reduce ? 0 : 1, delay: 0.18, ease: [0.23, 1, 0.32, 1] }}
                                />
                            )}
                            <div className="ea-figure-paper" aria-hidden="true" />
                        </div>

                        <motion.div
                            className="ea-intro"
                            initial={reduce ? false : { opacity: 0, y: 18 }}
                            animate={ready ? { opacity: 1, y: 0 } : undefined}
                            transition={{ duration: reduce ? 0 : 0.65, delay: 0.35, ease: [0.23, 1, 0.32, 1] }}
                        >
                            <p className="ea-kicker">{intro.roles.join(' / ')}</p>
                            <h1>
                                {intro.headline.map((line) => (
                                    <span key={line}>{line}</span>
                                ))}
                            </h1>
                            <div className="ea-rule" />
                            <p className="ea-description">{intro.description}</p>
                        </motion.div>

                        {letter && letter.messages.length > 0 && (
                            <TomorrowLetter
                                letter={letter}
                                reduced={reduce}
                                stagger={settings.letterStagger}
                            />
                        )}

                        {books.length > 0 && (
                            <BookCard
                                books={books}
                                card={bookCard}
                                reduced={reduce}
                                cycle={settings.bookCycle}
                            />
                        )}

                        {socialLinks.length > 0 && (
                            <ul className="ea-socials" aria-label="Redes sociales">
                                {socialLinks.map((link) => (
                                    <li key={link.href}>
                                        <a href={link.href} target="_blank" rel="noreferrer">
                                            {link.label}
                                            <ArrowUpRight size={13} aria-hidden="true" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>

                <div className="ea-scroll-note">
                    <ArrowDownRight size={15} aria-hidden="true" />
                    <span>Desplazate para conocer el estudio</span>
                </div>
            </section>
        </>
    );
}

const EliasStyles = `
[data-slot='elias'] {
    --ea-page: var(--cv-background, #f5efff);
    --ea-surface: var(--cv-surface, #ffffff);
    --ea-surface-muted: var(--cv-surface-muted, #ede7f7);
    --ea-ink: var(--cv-foreground, #1f1230);
    --ea-muted: var(--cv-muted, #6f5a84);
    --ea-line: var(--cv-line, #ddd0ec);
    --ea-accent: var(--cv-accent, #7e22ce);
    --ea-accent-foreground: var(--cv-accent-foreground, #fff);
    --ea-display: 'Space Grotesk', ui-sans-serif, system-ui, sans-serif;
    --ea-body: 'Inter', ui-sans-serif, system-ui, sans-serif;
    --ea-mono: 'JetBrains Mono', ui-monospace, monospace;
    position: relative;
    isolation: isolate;
    min-height: min(900px, 100svh);
    overflow: clip;
}

[data-slot='elias']::before {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    content: '';
    opacity: .3;
    background-image: linear-gradient(to right, color-mix(in srgb, var(--ea-line) 70%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--ea-line) 48%, transparent) 1px, transparent 1px);
    background-size: 72px 72px;
    mask-image: linear-gradient(to bottom, black, transparent 86%);
}

[data-slot='elias'] .ea-wind-scene {
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
}

[data-slot='elias'] .ea-wind-stroke {
    position: absolute;
    display: block;
    width: min(58vw, 820px);
    height: 62px;
    border-top: 2px solid color-mix(in srgb, var(--ea-accent) 38%, transparent);
    border-radius: 50%;
    opacity: 0;
    transform: rotate(-13deg);
    animation: ea-wind-drift 10s ease-in-out infinite;
}

[data-slot='elias'] .ea-wind-stroke-one {
    top: 13%;
    right: -18%;
}

[data-slot='elias'] .ea-wind-stroke-two {
    top: 28%;
    right: 2%;
    width: min(48vw, 680px);
    opacity: 0;
    animation-delay: -2.6s;
}

[data-slot='elias'] .ea-wind-stroke-three {
    top: 47%;
    left: -18%;
    width: min(64vw, 900px);
    transform: rotate(10deg);
    animation-delay: -5.2s;
}

[data-slot='elias'] .ea-wind-stroke-four {
    top: 65%;
    right: -13%;
    width: min(52vw, 740px);
    opacity: 0;
    transform: rotate(-9deg);
    animation-delay: -7.8s;
}

[data-slot='elias'] .ea-wind-stroke-five {
    bottom: 9%;
    left: -16%;
    width: min(46vw, 650px);
    opacity: 0;
    transform: rotate(15deg);
    animation-delay: -9.4s;
}

[data-slot='elias'] .ea-leaf {
    position: absolute;
    display: block;
    width: 20px;
    height: 34px;
    border-radius: 100% 0 100% 0;
    background: linear-gradient(135deg, #e9d5ff, var(--ea-accent) 58%, #4c1d95);
    box-shadow: 0 5px 12px color-mix(in srgb, var(--ea-accent) 22%, transparent);
    opacity: .86;
    transform: rotate(32deg);
    animation: ea-leaf-drift 12s ease-in-out infinite;
}

[data-slot='elias'] .ea-leaf::after {
    position: absolute;
    top: 5%;
    left: 48%;
    width: 1px;
    height: 92%;
    background: color-mix(in srgb, var(--ea-surface) 55%, transparent);
    content: '';
    transform: rotate(28deg);
}

[data-slot='elias'] .ea-leaf-one {
    top: 12%;
    left: 8%;
}

[data-slot='elias'] .ea-leaf-two {
    top: 27%;
    right: 8%;
    width: 15px;
    height: 26px;
    --ea-trace-rotate: -12deg;
    --ea-trace-direction: 1;
    opacity: 0;
    animation-delay: -3.4s;
}

[data-slot='elias'] .ea-leaf-three {
    top: 44%;
    right: 31%;
    width: 13px;
    height: 22px;
    opacity: .58;
    animation-delay: -6.8s;
}

[data-slot='elias'] .ea-leaf-four {
    top: 19%;
    left: 38%;
    width: 12px;
    height: 20px;
    opacity: .58;
    animation-delay: -1.8s;
}

[data-slot='elias'] .ea-leaf-five {
    top: 36%;
    left: 20%;
    width: 15px;
    height: 25px;
    opacity: .72;
    animation-delay: -8.2s;
}

[data-slot='elias'] .ea-leaf-six {
    top: 58%;
    left: 7%;
    width: 13px;
    height: 22px;
    opacity: .6;
    animation-delay: -4.6s;
}

[data-slot='elias'] .ea-leaf-seven {
    top: 63%;
    right: 16%;
    width: 18px;
    height: 30px;
    opacity: .74;
    animation-delay: -10.4s;
}

[data-slot='elias'] .ea-leaf-eight {
    right: 38%;
    bottom: 9%;
    width: 12px;
    height: 20px;
    opacity: .56;
    animation-delay: -7.2s;
}

[data-slot='elias'] .ea-leaf-nine {
    right: 5%;
    bottom: 25%;
    width: 14px;
    height: 23px;
    opacity: .68;
    animation-delay: -11.2s;
}

[data-slot='elias'] .ea-leaf-ten {
    bottom: 18%;
    left: 30%;
    width: 10px;
    height: 17px;
    opacity: .46;
    animation-delay: -2.2s;
}

[data-slot='elias'] .ea-wind-trace {
    position: absolute;
    display: block;
    width: 150px;
    height: 38px;
    border-top: 2px solid color-mix(in srgb, #e9d5ff 78%, transparent);
    border-radius: 50%;
    opacity: .68;
    transform: rotate(-12deg);
    animation: ea-wind-trace-drift 12s ease-in-out infinite;
}

[data-slot='elias'] .ea-wind-trace::before {
    position: absolute;
    top: 11px;
    right: 9%;
    width: 68%;
    height: 24px;
    border-top: 1px solid color-mix(in srgb, var(--ea-accent) 64%, transparent);
    border-radius: 50%;
    content: '';
    transform: rotate(-7deg);
}

[data-slot='elias'] .ea-wind-trace::after {
    position: absolute;
    right: 0;
    bottom: 4px;
    width: 34%;
    height: 12px;
    border-top: 1px solid color-mix(in srgb, var(--ea-accent) 46%, transparent);
    border-radius: 50%;
    content: '';
    transform: rotate(8deg);
}

[data-slot='elias'] .ea-wind-trace-one {
    top: 22%;
    left: 7%;
}

[data-slot='elias'] .ea-wind-trace-two {
    top: 34%;
    right: 10%;
    width: 190px;
    opacity: 0;
    --ea-trace-rotate: 8deg;
    --ea-trace-direction: -1;
    animation-delay: -3.4s;
}

[data-slot='elias'] .ea-wind-trace-three {
    top: 48%;
    left: 21%;
    width: 110px;
    opacity: 0;
    --ea-trace-rotate: -16deg;
    animation-delay: -6.8s;
}

[data-slot='elias'] .ea-wind-trace-four {
    top: 61%;
    right: 4%;
    width: 220px;
    opacity: 0;
    --ea-trace-rotate: -9deg;
    --ea-trace-direction: -1;
    animation-delay: -10.4s;
}

[data-slot='elias'] .ea-wind-trace-five {
    bottom: 19%;
    left: 11%;
    width: 180px;
    opacity: 0;
    --ea-trace-rotate: 14deg;
    animation-delay: -8.2s;
}

[data-slot='elias'] .ea-wind-trace-six {
    right: 32%;
    bottom: 9%;
    width: 92px;
    opacity: 0;
    --ea-trace-rotate: -4deg;
    --ea-trace-direction: -1;
    animation-delay: -4.6s;
}

[data-slot='elias'] .ea-wrap {
    position: relative;
    z-index: 1;
    width: min(calc(100% - 40px), 1440px);
    margin-inline: auto;
}

[data-slot='elias'] .ea-nav-wrap {
    padding-top: 19px;
}

[data-slot='elias'] .ea-nav {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    grid-template-areas: 'left brand right';
    align-items: center;
    min-height: 52px;
}

[data-slot='elias'] .ea-brand {
    grid-area: brand;
    color: var(--ea-accent);
    font-family: var(--ea-display);
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -.06em;
}

[data-slot='elias'] .ea-nav-links {
    display: flex;
    align-items: center;
    gap: clamp(18px, 3vw, 54px);
}

[data-slot='elias'] .ea-nav-links-left {
    grid-area: left;
    justify-self: end;
    margin-right: clamp(20px, 4vw, 72px);
}

[data-slot='elias'] .ea-nav-links-right {
    grid-area: right;
    margin-left: clamp(20px, 4vw, 72px);
}

[data-slot='elias'] .ea-nav-links a,
[data-slot='elias'] .ea-status {
    color: var(--ea-muted);
    font-family: var(--ea-mono);
    font-size: 10px;
    letter-spacing: .07em;
    text-transform: uppercase;
    transition: color 180ms ease;
}

[data-slot='elias'] .ea-nav-links a:hover,
[data-slot='elias'] .ea-nav-links a[aria-current='page'] {
    color: var(--ea-accent);
}

[data-slot='elias'] .ea-status {
    display: none;
}

[data-slot='elias'] .ea-status i {
    display: inline-block;
    width: 6px;
    height: 6px;
    margin-right: 7px;
    border-radius: 50%;
    background: var(--ea-accent);
}

[data-slot='elias'] .ea-status b {
    color: var(--ea-accent);
    font-weight: 400;
}

[data-slot='elias'] .ea-cta {
    display: inline-flex;
    grid-area: right;
    justify-self: end;
    align-items: center;
    gap: 12px;
    min-height: 42px;
    padding: 4px 4px 4px 17px;
    border: 1px solid color-mix(in srgb, var(--ea-ink) 34%, transparent);
    border-radius: 999px;
    color: var(--ea-ink);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: .05em;
    text-transform: uppercase;
    transition: color 220ms ease, background-color 220ms ease, border-color 220ms ease;
}

[data-slot='elias'] .ea-cta:hover {
    border-color: var(--ea-accent);
    background: var(--ea-accent);
    color: var(--ea-accent-foreground);
}

[data-slot='elias'] .ea-cta-mark {
    display: grid;
    width: 32px;
    height: 32px;
    place-items: center;
    border-radius: 50%;
    background: var(--ea-accent);
    color: var(--ea-accent-foreground);
}

[data-slot='elias'] .ea-stage {
    padding-block: clamp(96px, 13vh, 156px) 34px;
}

    [data-slot='elias'] .ea-canvas {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        grid-template-areas: 'figure' 'intro' 'letter' 'book' 'socials';
        gap: 38px;
    }

    [data-slot='elias'] .ea-canvas--no-letter {
        grid-template-areas: 'figure' 'intro' 'socials';
    }

[data-slot='elias'] .ea-figure {
    position: relative;
    grid-area: figure;
    min-height: 310px;
    container-type: inline-size;
}

[data-slot='elias'] .ea-decorative-lines {
    position: absolute;
    top: 13%;
    right: -4%;
    z-index: 0;
    width: 48%;
    height: 58%;
    pointer-events: none;
    opacity: .72;
}

[data-slot='elias'] .ea-decorative-line {
    position: absolute;
    right: 0;
    display: block;
    height: 1px;
    background: linear-gradient(
        90deg,
        transparent,
        color-mix(in srgb, var(--ea-accent) 55%, transparent) 18%,
        var(--ea-accent)
    );
    transform-origin: right center;
    animation: ea-line-drift 8s cubic-bezier(.37, 0, .63, 1) infinite alternate;
}

[data-slot='elias'] .ea-decorative-line-one {
    top: 18%;
    width: 84%;
}

[data-slot='elias'] .ea-decorative-line-two {
    top: 45%;
    width: 58%;
    opacity: .7;
    animation-delay: -2.4s;
}

[data-slot='elias'] .ea-decorative-line-three {
    top: 72%;
    width: 100%;
    opacity: .5;
    animation-delay: -4.8s;
}

[data-slot='elias'] .ea-name {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    color: var(--ea-ink);
    font-family: var(--ea-display);
    font-size: clamp(4.5rem, 19vw, 12rem);
    font-weight: 700;
    letter-spacing: -.105em;
    line-height: .78;
    text-transform: uppercase;
}

[data-slot='elias'] .ea-name-first {
    color: var(--ea-accent);
}

[data-slot='elias'] .ea-name-last {
    align-self: flex-end;
}

[data-slot='elias'] .ea-name-typewriter {
    display: flex;
    min-height: 1em;
    flex-direction: column;
    align-items: flex-start;
    color: var(--ea-accent);
    font-size: clamp(2.4rem, 9vw, 8rem);
    letter-spacing: -.095em;
    white-space: nowrap;
}

[data-slot='elias'] .ea-name-typewriter-line {
    display: block;
    min-height: 1em;
}

[data-slot='elias'] .ea-name-typewriter-line:nth-child(2) {
    margin-left: .09em;
}

[data-slot='elias'] .ea-name-typewriter-line:nth-child(3) {
    margin-left: .02em;
}

[data-slot='elias'] .ea-name-caret {
    display: inline-block;
    width: 0.06em;
    height: .74em;
    margin-left: .08em;
    background: currentColor;
    animation: ea-caret-blink 900ms steps(1) infinite;
}

[data-slot='elias'] .ea-figure-paper {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 66%;
    height: 58%;
    border-radius: 10px 10px 0 0;
    background: var(--ea-surface-muted);
}

[data-slot='elias'] .ea-portrait {
    position: absolute;
    z-index: 2;
    bottom: 0;
    left: 3%;
    width: auto;
    height: 82%;
    max-width: 60%;
    object-fit: contain;
    object-position: bottom;
    filter: saturate(.78) contrast(1.06);
}

[data-slot='elias'] .ea-intro {
    grid-area: intro;
    max-width: 340px;
}

[data-slot='elias'] .ea-kicker {
    margin-bottom: 16px;
    color: var(--ea-accent);
    font-family: var(--ea-mono);
    font-size: 10px;
    letter-spacing: .13em;
    text-transform: uppercase;
}

[data-slot='elias'] .ea-intro h1 {
    margin: 0;
    color: var(--ea-ink);
    font-family: var(--ea-display);
    font-size: clamp(1.7rem, 4vw, 2.55rem);
    font-weight: 500;
    letter-spacing: -.06em;
    line-height: 1.04;
}

[data-slot='elias'] .ea-intro h1 span {
    display: block;
}

[data-slot='elias'] .ea-rule {
    width: 52px;
    height: 2px;
    margin-block: 24px;
    background: var(--ea-accent);
}

[data-slot='elias'] .ea-description {
    max-width: 300px;
    color: var(--ea-muted);
    font-size: 14px;
    line-height: 1.65;
}

[data-slot='elias'] .ea-letter {
    grid-area: letter;
}

[data-slot='elias'] .ea-letter-paper {
    display: flex;
    min-height: 300px;
    flex-direction: column;
    padding: 23px;
    border: 1px solid var(--ea-line);
    background: color-mix(in srgb, var(--ea-surface) 94%, var(--ea-accent) 6%);
    box-shadow: 0 18px 42px -32px var(--ea-ink);
}

[data-slot='elias'] .ea-letter-head,
[data-slot='elias'] .ea-letter-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

[data-slot='elias'] .ea-letter-head p,
[data-slot='elias'] .ea-letter-footer {
    color: var(--ea-muted);
    font-family: var(--ea-mono);
    font-size: 10px;
    letter-spacing: .1em;
    text-transform: uppercase;
}

[data-slot='elias'] .ea-stamp {
    display: grid;
    width: 64px;
    height: 64px;
    flex: 0 0 auto;
    place-items: center;
    border: 1px solid var(--ea-accent);
    border-radius: 50%;
    color: var(--ea-accent);
    font-family: var(--ea-mono);
    font-size: 9px;
    letter-spacing: .08em;
    text-align: center;
    text-transform: uppercase;
    transform: rotate(9deg);
    transition: background-color 180ms ease, color 180ms ease, transform 180ms ease;
}

[data-slot='elias'] .ea-stamp.is-ready {
    background: var(--ea-accent);
    color: var(--ea-accent-foreground);
    transform: rotate(0deg);
}

[data-slot='elias'] .ea-letter-greeting,
[data-slot='elias'] .ea-letter-message {
    color: var(--ea-ink);
    font-family: var(--ea-mono);
    font-size: 15px;
    line-height: 1.7;
}

[data-slot='elias'] .ea-letter-greeting {
    margin-top: 25px;
}

[data-slot='elias'] .ea-letter-message {
    flex: 1;
    margin-top: 3px;
}

[data-slot='elias'] .ea-letter-footer {
    padding-top: 22px;
    border-top: 1px solid var(--ea-line);
}

[data-slot='elias'] .ea-caret {
    display: inline-block;
    width: .55em;
    height: 1.1em;
    margin-left: 3px;
    background: var(--ea-accent);
    vertical-align: -.2em;
    animation: ea-caret 900ms steps(2, jump-none) infinite;
}

[data-slot='elias'] .ea-book {
    grid-area: book;
}

[data-slot='elias'] .ea-book-frame {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 1.55;
    overflow: hidden;
    border: 0;
    border-radius: 10px;
    background: var(--ea-surface-muted);
    cursor: pointer;
    perspective: 900px;
}

[data-slot='elias'] .ea-book-slot {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
}

[data-slot='elias'] .ea-book-object {
    position: relative;
    width: 30%;
    height: 76%;
    transform-style: preserve-3d;
}

[data-slot='elias'] .ea-book-cover,
[data-slot='elias'] .ea-book-page,
[data-slot='elias'] .ea-book-spine {
    position: absolute;
    inset: 0;
    display: block;
    overflow: hidden;
    backface-visibility: hidden;
}

[data-slot='elias'] .ea-book-cover {
    z-index: 2;
    padding: 12% 10% 9%;
    border-radius: 3px 6px 6px 3px;
    background: var(--ea-cover, var(--ea-accent));
    color: var(--ea-cover-type, var(--ea-ink));
    transform: translateZ(8px);
}

[data-slot='elias'] .ea-book-art {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}

[data-slot='elias'] .ea-book-cover-title {
    position: relative;
    display: block;
    color: var(--ea-cover-type, var(--ea-ink));
    font-family: var(--ea-display);
    font-size: clamp(13px, 2.8cqw, 28px);
    font-weight: 700;
    letter-spacing: -.06em;
    line-height: .92;
    text-transform: uppercase;
}

[data-slot='elias'] .ea-book-cover-title span {
    display: block;
}

[data-slot='elias'] .ea-book-page {
    display: flex;
    z-index: 1;
    flex-direction: column;
    justify-content: center;
    padding: 12%;
    background: #fffdf8;
    color: #342b38;
    transform: translateZ(3px);
}

[data-slot='elias'] .ea-book-page-copy {
    font-size: 8px;
    line-height: 1.4;
}

[data-slot='elias'] .ea-book-page-folio {
    position: absolute;
    right: 12%;
    bottom: 8%;
    font-family: var(--ea-mono);
    font-size: 8px;
}

[data-slot='elias'] .ea-book-spine {
    left: -9px;
    width: 18px;
    background: var(--ea-spine, var(--ea-accent));
    color: var(--ea-cover-type, var(--ea-ink));
    font-family: var(--ea-mono);
    font-size: 7px;
    letter-spacing: .06em;
    text-transform: uppercase;
    transform: rotateY(-90deg);
    transform-origin: right center;
}

[data-slot='elias'] .ea-book-cue {
    position: absolute;
    right: 14px;
    bottom: 14px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: var(--ea-muted);
    font-family: var(--ea-mono);
    font-size: 9px;
    letter-spacing: .08em;
    text-transform: uppercase;
}

[data-slot='elias'] .ea-book-caption {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 12px;
}

[data-slot='elias'] .ea-book-caption strong,
[data-slot='elias'] .ea-book-caption small {
    display: block;
}

[data-slot='elias'] .ea-book-caption strong {
    color: var(--ea-ink);
    font-size: 13px;
    font-weight: 600;
}

[data-slot='elias'] .ea-book-caption small {
    margin-top: 4px;
    color: var(--ea-muted);
    font-family: var(--ea-mono);
    font-size: 9px;
    letter-spacing: .05em;
    text-transform: uppercase;
}

[data-slot='elias'] .ea-book-caption a {
    display: grid;
    width: 30px;
    height: 30px;
    place-items: center;
    border-radius: 50%;
    background: var(--ea-accent);
    color: var(--ea-accent-foreground);
    transition: transform 180ms ease;
}

[data-slot='elias'] .ea-book-caption a:hover {
    transform: translate(2px, -2px);
}

[data-slot='elias'] .ea-socials {
    display: flex;
    grid-area: socials;
    flex-wrap: wrap;
    gap: 18px;
    padding-top: 4px;
    list-style: none;
}

[data-slot='elias'] .ea-socials a {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: var(--ea-muted);
    font-family: var(--ea-mono);
    font-size: 10px;
    text-transform: uppercase;
    transition: color 180ms ease;
}

[data-slot='elias'] .ea-socials a:hover {
    color: var(--ea-accent);
}

[data-slot='elias'] .ea-scroll-note {
    display: flex;
    align-items: center;
    gap: 10px;
    width: min(calc(100% - 40px), 1440px);
    margin: 0 auto;
    padding-block: 16px 22px;
    border-top: 1px solid var(--ea-line);
    color: var(--ea-muted);
    font-family: var(--ea-mono);
    font-size: 9px;
    letter-spacing: .07em;
    text-transform: uppercase;
}

[data-slot='elias'] .ea-scroll-note svg {
    color: var(--ea-accent);
}

@keyframes ea-caret {
    50% { opacity: 0; }
}

@keyframes ea-line-drift {
    from {
        opacity: .35;
        transform: translate3d(-18px, 5px, 0) scaleX(.9);
    }
    to {
        opacity: 1;
        transform: translate3d(8px, -5px, 0) scaleX(1);
    }
}

@keyframes ea-wind-drift {
    0% {
        opacity: 0;
        transform: translate3d(-24px, 8px, 0) rotate(-13deg) scaleX(.9);
    }
    50% {
        opacity: .7;
        transform: translate3d(18px, -7px, 0) rotate(-9deg) scaleX(1);
    }
    100% {
        opacity: 0;
        transform: translate3d(52px, 12px, 0) rotate(-5deg) scaleX(1.06);
    }
}

@keyframes ea-leaf-drift {
    0% {
        opacity: 0;
        transform: translate3d(-70px, -34px, 0) rotate(18deg);
    }
    50% {
        opacity: .86;
        transform: translate3d(36px, 12px, 0) rotate(76deg);
    }
    100% {
        opacity: 0;
        transform: translate3d(130px, 74px, 0) rotate(132deg);
    }
}

@keyframes ea-caret-blink {
    50% {
        opacity: 0;
    }
}

@keyframes ea-wind-trace-drift {
    0% {
        opacity: 0;
        transform: translate3d(-42px, 9px, 0)
            rotate(var(--ea-trace-rotate))
            scaleX(calc(.76 * var(--ea-trace-direction)));
    }
    45% {
        opacity: .78;
        transform: translate3d(18px, -7px, 0)
            rotate(var(--ea-trace-rotate))
            scaleX(var(--ea-trace-direction));
    }
    100% {
        opacity: 0;
        transform: translate3d(78px, 14px, 0)
            rotate(var(--ea-trace-rotate))
            scaleX(calc(1.08 * var(--ea-trace-direction)));
    }
}

@media (min-width: 640px) {
    [data-slot='elias'] .ea-wrap,
    [data-slot='elias'] .ea-scroll-note {
        width: min(calc(100% - 64px), 1440px);
    }

    [data-slot='elias'] .ea-canvas {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        grid-template-areas: 'figure figure' 'intro book' 'letter letter' 'socials socials';
        column-gap: 34px;
    }

    [data-slot='elias'] .ea-canvas--no-letter {
        grid-template-areas: 'figure figure' 'intro book' 'socials socials';
    }

    [data-slot='elias'] .ea-figure {
        min-height: 370px;
    }

    [data-slot='elias'] .ea-letter-paper {
        min-height: 330px;
        padding: 30px;
    }

    [data-slot='elias'] .ea-book-page-copy {
        font-size: 10px;
    }
}

@media (min-width: 1024px) {
    [data-slot='elias'] .ea-wrap,
    [data-slot='elias'] .ea-scroll-note {
        width: min(calc(100% - 96px), 1440px);
    }

    [data-slot='elias'] .ea-status {
        display: block;
        grid-area: left;
        justify-self: start;
    }

    [data-slot='elias'] .ea-nav {
        grid-template-columns: 1fr auto 1fr;
    }

    [data-slot='elias'] .ea-stage {
        padding-top: clamp(104px, 12vh, 168px);
    }

    [data-slot='elias'] .ea-canvas {
        grid-template-columns: .62fr .38fr;
        grid-template-rows: auto auto auto;
        grid-template-areas: 'figure book' 'intro letter' 'socials letter';
        align-items: start;
        gap: 34px 54px;
    }

    [data-slot='elias'] .ea-canvas--no-letter {
        grid-template-areas: 'figure figure' 'intro intro' 'socials socials';
    }

    [data-slot='elias'] .ea-figure {
        min-height: clamp(350px, 45vh, 510px);
    }

    [data-slot='elias'] .ea-name {
        font-size: clamp(7rem, 13.4vw, 12.5rem);
    }

    [data-slot='elias'] .ea-portrait {
        left: 11%;
        height: 92%;
        max-width: 50%;
    }

    [data-slot='elias'] .ea-intro {
        max-width: 300px;
    }

    [data-slot='elias'] .ea-letter {
        margin-top: -42px;
    }

    [data-slot='elias'] .ea-letter-paper {
        min-height: 360px;
    }
}

@media (min-width: 1280px) {
    [data-slot='elias'] .ea-status {
        display: inline-flex;
    }
}

@media (prefers-reduced-motion: reduce) {
    [data-slot='elias'] .ea-caret {
        animation: none;
    }

    [data-slot='elias'] .ea-name-caret,
    [data-slot='elias'] .ea-wind-stroke,
    [data-slot='elias'] .ea-leaf,
    [data-slot='elias'] .ea-wind-trace {
        animation: none;
    }

    [data-slot='elias'] .ea-decorative-line {
        animation: none;
        opacity: .7;
        transform: none;
    }
}

@media (max-width: 639px) {
    [data-slot='elias'] .ea-nav {
        grid-template-areas: 'brand right';
        grid-template-columns: 1fr auto;
    }

    [data-slot='elias'] .ea-nav-links,
    [data-slot='elias'] .ea-status {
        display: none;
    }

    [data-slot='elias'] .ea-brand {
        justify-self: start;
    }
}
`;

export default Elias;
