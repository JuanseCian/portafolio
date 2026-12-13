import { useEffect, useRef, useState } from 'react';
import {
    registerAppearanceTransition,
    type Appearance,
} from '@/hooks/use-appearance';
import { gsap } from '@/lib/motion';

export default function ThemeTransition() {
    const topPanelRef = useRef<HTMLSpanElement>(null);
    const bottomPanelRef = useRef<HTMLSpanElement>(null);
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
                    const slash = slashRef.current;

                    if (!topPanel || !bottomPanel || !slash) {
                        commit();
                        setIsActive(false);
                        return;
                    }

                    gsap.set([topPanel, bottomPanel], {
                        yPercent: 0,
                        scaleY: 0,
                    });
                    gsap.set(slash, { scaleX: 0, opacity: 0 });

                    timelineRef.current = gsap
                        .timeline({
                            onComplete: () => {
                                setIsActive(false);
                                timelineRef.current = null;
                            },
                        })
                        .to(slash, {
                            scaleX: 1,
                            opacity: 1,
                            duration: 0.22,
                            ease: 'power4.in',
                        })
                        .to(
                            [topPanel, bottomPanel],
                            {
                                scaleY: 1,
                                duration: 0.16,
                                ease: 'power3.in',
                            },
                            '<0.12',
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
        </div>
    );
}
