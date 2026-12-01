import { useEffect, useRef, useState } from 'react';
import {
    registerAppearanceTransition,
    type Appearance,
} from '@/hooks/use-appearance';
import { gsap } from '@/lib/motion';

export default function ThemeTransition() {
    const topPanelRef = useRef<HTMLSpanElement>(null);
    const bottomPanelRef = useRef<HTMLSpanElement>(null);
    const katanaRef = useRef<HTMLSpanElement>(null);
    const slashRef = useRef<HTMLSpanElement>(null);
    const timelineRef = useRef<gsap.core.Timeline | null>(null);
    const frameRef = useRef<number | null>(null);
    const [isActive, setIsActive] = useState(false);
    const [target, setTarget] = useState<'light' | 'dark'>('dark');

    useEffect(() => {
        const unregister = registerAppearanceTransition(
            (mode: Appearance, commit) => {
                if (
                    window.matchMedia('(prefers-reduced-motion: reduce)')
                        .matches
                ) {
                    commit();
                    return;
                }

                timelineRef.current?.kill();

                if (frameRef.current !== null) {
                    window.cancelAnimationFrame(frameRef.current);
                }

                setTarget(mode === 'dark' ? 'dark' : 'light');
                setIsActive(true);

                frameRef.current = window.requestAnimationFrame(() => {
                    const topPanel = topPanelRef.current;
                    const bottomPanel = bottomPanelRef.current;
                    const katana = katanaRef.current;
                    const slash = slashRef.current;

                    if (!topPanel || !bottomPanel || !katana || !slash) {
                        commit();
                        setIsActive(false);
                        return;
                    }

                    const distance = Math.max(
                        window.innerWidth,
                        window.innerHeight,
                    );

                    gsap.set([topPanel, bottomPanel], {
                        yPercent: 0,
                        scaleY: 0,
                    });
                    gsap.set(katana, {
                        x: -distance * 0.85,
                        y: distance * 0.85,
                        opacity: 0,
                        scale: 0.88,
                    });
                    gsap.set(slash, { scaleX: 0, opacity: 0 });

                    timelineRef.current = gsap
                        .timeline({
                            onComplete: () => {
                                setIsActive(false);
                                timelineRef.current = null;
                            },
                        })
                        .to(katana, {
                            opacity: 1,
                            duration: 0.08,
                            ease: 'power2.out',
                        })
                        .to(katana, {
                            x: -distance * 0.1,
                            y: distance * 0.1,
                            duration: 0.34,
                            ease: 'power3.out',
                        })
                        .to(
                            slash,
                            {
                                scaleX: 1,
                                opacity: 1,
                                duration: 0.1,
                                ease: 'power4.in',
                            },
                            '<0.18',
                        )
                        .to(
                            katana,
                            {
                                x: distance * 0.95,
                                y: -distance * 0.95,
                                duration: 0.4,
                                ease: 'power4.in',
                            },
                            '+=0.02',
                        )
                        .to(
                            [topPanel, bottomPanel],
                            {
                                scaleY: 1,
                                duration: 0.16,
                                ease: 'power3.in',
                            },
                            '<0.03',
                        )
                        .add(commit, '<0.13')
                        .to(
                            slash,
                            {
                                scaleX: 0,
                                opacity: 0,
                                duration: 0.12,
                                ease: 'power2.out',
                            },
                            '<',
                        )
                        .to(
                            topPanel,
                            {
                                yPercent: -108,
                                duration: 0.48,
                                ease: 'power4.inOut',
                            },
                            '+=0.06',
                        )
                        .to(
                            bottomPanel,
                            {
                                yPercent: 108,
                                duration: 0.48,
                                ease: 'power4.inOut',
                            },
                            '<',
                        )
                        .to(
                            katana,
                            {
                                opacity: 0,
                                duration: 0.1,
                                ease: 'power2.out',
                            },
                            '<0.2',
                        );
                });
            },
        );

        return () => {
            unregister();
            timelineRef.current?.kill();

            if (frameRef.current !== null) {
                window.cancelAnimationFrame(frameRef.current);
            }
        };
    }, []);

    return (
        <div
            className={`theme-transition ${isActive ? 'is-active' : ''}`}
            data-theme-target={target}
            aria-hidden="true"
        >
            <span
                ref={topPanelRef}
                className="theme-transition__panel theme-transition__panel--top"
            />
            <span
                ref={bottomPanelRef}
                className="theme-transition__panel theme-transition__panel--bottom"
            />
            <span ref={slashRef} className="theme-transition__slash" />
            <span ref={katanaRef} className="theme-transition__katana">
                <svg
                    viewBox="0 0 600 150"
                    fill="none"
                    role="presentation"
                    aria-hidden="true"
                >
                    <defs>
                        <linearGradient
                            id="katana-metal"
                            x1="150"
                            y1="68"
                            x2="552"
                            y2="28"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop stopColor="#f7f2ff" />
                            <stop offset="0.22" stopColor="#bbc1d4" />
                            <stop offset="0.48" stopColor="#ffffff" />
                            <stop offset="0.82" stopColor="#c7b4df" />
                            <stop offset="1" stopColor="#ffffff" />
                        </linearGradient>
                        <linearGradient
                            id="katana-edge"
                            x1="164"
                            y1="76"
                            x2="548"
                            y2="27"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop stopColor="#a9afc2" />
                            <stop offset="0.45" stopColor="#ffffff" />
                            <stop offset="1" stopColor="#d8b4fe" />
                        </linearGradient>
                        <linearGradient
                            id="katana-wrap"
                            x1="42"
                            y1="45"
                            x2="143"
                            y2="92"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop stopColor="#34234f" />
                            <stop offset="0.55" stopColor="#160d25" />
                            <stop offset="1" stopColor="#4c2f6b" />
                        </linearGradient>
                        <filter
                            id="katana-glow"
                            x="-20%"
                            y="-80%"
                            width="140%"
                            height="260%"
                        >
                            <feGaussianBlur stdDeviation="5" />
                        </filter>
                    </defs>
                    <path
                        d="M157 56C275 49 411 31 549 19C559 18 563 23 553 29C420 50 285 69 157 79Z"
                        fill="#c084fc"
                        opacity="0.6"
                        filter="url(#katana-glow)"
                    />
                    <path
                        d="M157 56C275 49 411 31 549 19C559 18 563 23 553 29C420 50 285 69 157 79Z"
                        fill="url(#katana-metal)"
                    />
                    <path
                        d="M164 74C291 63 420 45 554 26"
                        stroke="url(#katana-edge)"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                    <path
                        d="M170 61C266 54 367 42 464 31"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        opacity="0.75"
                    />
                    <path
                        d="M146 48L163 52L158 82L141 87Z"
                        fill="#d8b4fe"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M137 38C147 39 154 43 160 49L154 89C146 94 138 95 130 93L135 67Z"
                        fill="#c084fc"
                        fillOpacity="0.16"
                        stroke="#d8b4fe"
                        strokeWidth="2"
                    />
                    <ellipse
                        cx="133"
                        cy="66"
                        rx="10"
                        ry="31"
                        transform="rotate(9 133 66)"
                        fill="#241c17"
                        stroke="#e9d5ff"
                        strokeWidth="2"
                    />
                    <ellipse
                        cx="133"
                        cy="66"
                        rx="4"
                        ry="23"
                        transform="rotate(9 133 66)"
                        stroke="#c084fc"
                        strokeWidth="1.5"
                        opacity="0.8"
                    />
                    <path
                        d="M38 48C61 45 92 47 128 55L124 82C91 88 62 84 39 77C31 71 31 55 38 48Z"
                        fill="url(#katana-wrap)"
                        stroke="#f5efff"
                        strokeWidth="2"
                    />
                    <path
                        d="M46 49L61 82M62 47L78 85M79 48L95 86M96 50L112 84M113 52L126 78"
                        stroke="#c084fc"
                        strokeWidth="5"
                        strokeLinecap="round"
                        opacity="0.9"
                    />
                    <path
                        d="M47 51L61 82M79 48L95 86M113 52L126 78"
                        stroke="#f5efff"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        opacity="0.8"
                    />
                    <path
                        d="M35 48C27 51 23 59 24 66C25 74 30 80 39 82L44 76L42 53Z"
                        fill="#181411"
                        stroke="#d8b4fe"
                        strokeWidth="2"
                    />
                    <circle cx="34" cy="65" r="3" fill="#c084fc" />
                    <path
                        d="M40 52C45 61 45 70 40 79"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        opacity="0.65"
                    />
                </svg>
            </span>
        </div>
    );
}
