import Lenis from 'lenis';
import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion';

export default function MotionRuntime({ children }: { children: ReactNode }) {
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (
            window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            !window.matchMedia('(hover: hover)').matches
        ) {
            return;
        }

        const lenis = new Lenis({
            autoRaf: false,
            duration: 1.05,
            smoothWheel: true,
            anchors: true,
        });
        const onTick = (time: number) => lenis.raf(time * 1000);
        const onScroll = () => ScrollTrigger.update();
        const unsubscribe = lenis.on('scroll', onScroll);

        gsap.ticker.add(onTick);
        gsap.ticker.lagSmoothing(1000, 16);

        return () => {
            unsubscribe();
            gsap.ticker.remove(onTick);
            lenis.destroy();
        };
    }, []);

    useGSAP(
        () => {
            const media = gsap.matchMedia();

            media.add(
                {
                    reduceMotion: '(prefers-reduced-motion: reduce)',
                    desktop: '(min-width: 768px)',
                    finePointer: '(hover: hover) and (pointer: fine)',
                },
                ({ conditions }) => {
                    const desktop = conditions?.desktop ?? false;
                    const finePointer = conditions?.finePointer ?? false;
                    const reduceMotion = conditions?.reduceMotion ?? false;
                    const revealElements = gsap.utils.toArray<HTMLElement>(
                        '[data-motion-reveal]',
                    );
                    const heroLines = gsap.utils.toArray<HTMLElement>(
                        '[data-motion-hero-line]',
                    );
                    const logoTraces =
                        gsap.utils.toArray<SVGPathElement>('[data-logo-trace]');

                    if (reduceMotion) {
                        gsap.set(
                            [
                                ...revealElements,
                                ...heroLines,
                                ...logoTraces,
                                ...gsap.utils.toArray<HTMLElement>(
                                    '[data-motion-parallax]',
                                ),
                            ],
                            {
                                autoAlpha: 1,
                                clearProps: 'all',
                            },
                        );

                        return;
                    }

                    const intro = gsap.timeline({
                        defaults: {
                            duration: 0.7,
                            ease: 'power3.out',
                        },
                    });

                    logoTraces.forEach((path) => {
                        const length = path.getTotalLength();

                        gsap.set(path, {
                            strokeDasharray: length,
                            strokeDashoffset: length,
                        });
                    });

                    intro
                        .from('[data-motion-logo]', {
                            autoAlpha: 0,
                            scale: 0.96,
                            duration: 0.45,
                        })
                        .to(
                            logoTraces,
                            {
                                strokeDashoffset: 0,
                                duration: 0.9,
                                stagger: 0.12,
                                ease: 'power2.out',
                            },
                            '<0.05',
                        )
                        .from(
                            heroLines,
                            {
                                yPercent: 110,
                                duration: 0.75,
                                stagger: 0.08,
                            },
                            '-=0.45',
                        )
                        .from(
                            '[data-motion-hero-support]',
                            {
                                autoAlpha: 0,
                                y: 12,
                                duration: 0.45,
                            },
                            '-=0.45',
                        );

                    revealElements.forEach((element) => {
                        gsap.from(element, {
                            autoAlpha: 0,
                            y: 16,
                            duration: 0.45,
                            ease: 'power2.out',
                            scrollTrigger: {
                                trigger: element,
                                start: 'top 88%',
                                toggleActions: 'play none none reverse',
                            },
                        });
                    });

                    if (desktop) {
                        gsap.utils
                            .toArray<HTMLElement>('[data-motion-parallax]')
                            .forEach((element) => {
                                gsap.to(element, {
                                    yPercent: -8,
                                    ease: 'none',
                                    scrollTrigger: {
                                        trigger: element.closest('section'),
                                        start: 'top bottom',
                                        end: 'bottom top',
                                        scrub: 1,
                                    },
                                });
                            });
                    }

                    if (finePointer) {
                        const magneticElements =
                            gsap.utils.toArray<HTMLElement>('[data-magnetic]');
                        const cleanups = magneticElements.map((element) => {
                            const xTo = gsap.quickTo(element, 'x', {
                                duration: 0.35,
                                ease: 'power3.out',
                            });
                            const yTo = gsap.quickTo(element, 'y', {
                                duration: 0.35,
                                ease: 'power3.out',
                            });
                            const onPointerMove = (event: PointerEvent) => {
                                const bounds = element.getBoundingClientRect();

                                xTo(
                                    (event.clientX -
                                        bounds.left -
                                        bounds.width / 2) *
                                        0.18,
                                );
                                yTo(
                                    (event.clientY -
                                        bounds.top -
                                        bounds.height / 2) *
                                        0.18,
                                );
                            };
                            const onPointerLeave = () => {
                                xTo(0);
                                yTo(0);
                            };

                            element.addEventListener(
                                'pointermove',
                                onPointerMove,
                            );
                            element.addEventListener(
                                'pointerleave',
                                onPointerLeave,
                            );

                            return () => {
                                element.removeEventListener(
                                    'pointermove',
                                    onPointerMove,
                                );
                                element.removeEventListener(
                                    'pointerleave',
                                    onPointerLeave,
                                );
                            };
                        });

                        return () => cleanups.forEach((cleanup) => cleanup());
                    }
                },
                rootRef,
            );

            return () => media.revert();
        },
        { scope: rootRef },
    );

    return <div ref={rootRef}>{children}</div>;
}
