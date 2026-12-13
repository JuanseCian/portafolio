import { ArrowDown } from 'lucide-react';
import type { CSSProperties } from 'react';

export type RoninHeroAction = {
    label: string;
    href: string;
};

export type RoninHeroProps = {
    name: string;
    roles: string[];
    headline: string;
    description: string;
    primaryAction: RoninHeroAction;
    secondaryAction?: RoninHeroAction;
};

/**
 * Hero artwork: a misty field of tall grass. To use a different image, replace
 * these paths with a panoramic image of the same 2:1 framing, keeping the left
 * side dark and calm for the copy. The vector original lives at
 * /assets/img/hero/field-mist.svg.
 */
export const heroScene = {
    src: '/assets/img/hero/field-mist-2400.webp',
    srcSet: '/assets/img/hero/field-mist-1280.webp 1280w, /assets/img/hero/field-mist-2400.webp 2400w',
    sizes: '100vw',
    width: 2400,
    height: 1200,
} as const;

/** Gusts drawn across the scene, in a 1440×900 coordinate space. */
const windGusts = [
    {
        path: 'M-80 250C220 210 430 290 720 250S1180 200 1540 240',
        duration: 9,
        delay: 0,
    },
    {
        path: 'M-80 420C260 380 520 450 820 410S1260 370 1540 400',
        duration: 11,
        delay: -4,
    },
    {
        path: 'M-80 560C200 530 480 590 760 555S1220 510 1540 545',
        duration: 8,
        delay: -2.5,
    },
    {
        path: 'M-80 690C300 660 560 720 880 680S1300 650 1540 675',
        duration: 12,
        delay: -7,
    },
    {
        path: 'M-80 340C240 310 470 370 760 335S1240 300 1540 330',
        duration: 14,
        delay: -10,
    },
];

type Leaf = {
    top: number;
    size: number;
    duration: number;
    delay: number;
    fall: number;
    opacity: number;
    tone: 'pale' | 'ash' | 'rust';
};

/** Leaves crossing the hero with the wind. Negative delays keep some already in view on load. */
const leaves: Leaf[] = [
    {
        top: 12,
        size: 24,
        duration: 19,
        delay: -3,
        fall: 26,
        opacity: 0.67,
        tone: 'pale',
    },
    {
        top: 24,
        size: 17,
        duration: 23,
        delay: -14,
        fall: 18,
        opacity: 0.57,
        tone: 'ash',
    },
    {
        top: 6,
        size: 27,
        duration: 26,
        delay: -9,
        fall: 34,
        opacity: 0.62,
        tone: 'rust',
    },
    {
        top: 38,
        size: 19,
        duration: 17,
        delay: -6,
        fall: 22,
        opacity: 0.62,
        tone: 'pale',
    },
    {
        top: 30,
        size: 22,
        duration: 21,
        delay: -17,
        fall: 30,
        opacity: 0.52,
        tone: 'ash',
    },
    {
        top: 52,
        size: 15,
        duration: 16,
        delay: -1,
        fall: 16,
        opacity: 0.57,
        tone: 'pale',
    },
    {
        top: 18,
        size: 20,
        duration: 24,
        delay: -20,
        fall: 28,
        opacity: 0.57,
        tone: 'rust',
    },
    {
        top: 46,
        size: 26,
        duration: 20,
        delay: -12,
        fall: 20,
        opacity: 0.62,
        tone: 'ash',
    },
    {
        top: 60,
        size: 17,
        duration: 18,
        delay: -8,
        fall: 14,
        opacity: 0.52,
        tone: 'pale',
    },
    {
        top: 2,
        size: 19,
        duration: 22,
        delay: -16,
        fall: 38,
        opacity: 0.52,
        tone: 'pale',
    },
    {
        top: 34,
        size: 15,
        duration: 15,
        delay: -11,
        fall: 24,
        opacity: 0.47,
        tone: 'ash',
    },
];

function HeroWeather() {
    return (
        <div className="ronin-hero__weather" aria-hidden="true">
            <svg
                className="ronin-hero__wind"
                viewBox="0 0 1440 900"
                preserveAspectRatio="none"
            >
                {windGusts.map((gust) => (
                    <path
                        key={gust.path}
                        d={gust.path}
                        pathLength={1000}
                        style={
                            {
                                '--gust-duration': `${gust.duration}s`,
                                '--gust-delay': `${gust.delay}s`,
                            } as CSSProperties
                        }
                    />
                ))}
            </svg>
            {leaves.map((leaf, index) => (
                <span
                    key={index}
                    className={`ronin-hero__leaf ronin-hero__leaf--${leaf.tone}`}
                    style={
                        {
                            '--leaf-top': `${leaf.top}%`,
                            '--leaf-size': `${leaf.size}px`,
                            '--leaf-duration': `${leaf.duration}s`,
                            '--leaf-delay': `${leaf.delay}s`,
                            '--leaf-fall': `${leaf.fall}vh`,
                            '--leaf-opacity': leaf.opacity,
                        } as CSSProperties
                    }
                >
                    <span />
                </span>
            ))}
        </div>
    );
}

export default function RoninHero({
    name,
    roles,
    headline,
    description,
    primaryAction,
    secondaryAction,
}: RoninHeroProps) {
    return (
        <section
            id="top"
            className="ronin-hero frontend-ink"
            aria-labelledby="hero-heading"
            data-hero-dark
        >
            <div className="ronin-hero__content">
                <div className="ronin-hero__text">
                    <p className="ronin-hero__kicker">{roles.join(' · ')}</p>
                    <h1 id="hero-heading">
                        <span className="ronin-hero__name">{name}</span>
                        <span className="sr-only">. </span>
                        <span className="ronin-hero__headline">{headline}</span>
                    </h1>
                    <p className="ronin-hero__description">{description}</p>
                    <div className="ronin-hero__actions">
                        <a
                            href={primaryAction.href}
                            className="ronin-button ronin-button--primary"
                        >
                            {primaryAction.label}
                            <ArrowDown aria-hidden="true" size={17} />
                        </a>
                        {secondaryAction && (
                            <a
                                href={secondaryAction.href}
                                className="ronin-button ronin-button--ghost"
                            >
                                {secondaryAction.label}
                            </a>
                        )}
                    </div>
                </div>
            </div>

            <div className="ronin-hero__scene" aria-hidden="true">
                <img
                    src={heroScene.src}
                    srcSet={heroScene.srcSet}
                    sizes={heroScene.sizes}
                    width={heroScene.width}
                    height={heroScene.height}
                    alt=""
                    fetchPriority="high"
                    decoding="async"
                />
                <span className="ronin-hero__mist ronin-hero__mist--one" />
                <span className="ronin-hero__mist ronin-hero__mist--two" />
            </div>

            <HeroWeather />
        </section>
    );
}
