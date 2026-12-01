export default function SignatureLogo({
    className = '',
}: {
    className?: string;
}) {
    return (
        <div
            className={`relative aspect-[1.85] w-full max-w-[300px] ${className}`}
            role="img"
            aria-label="Juanse Cian"
            data-motion-logo
        >
            <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 font-display text-[clamp(2rem,8vw,3.5rem)] leading-none font-medium tracking-[-0.08em]">
                Juanse Cian
            </span>
            <svg
                className="absolute inset-0 h-full w-full overflow-visible"
                viewBox="0 0 370 200"
                fill="none"
                aria-hidden="true"
            >
                <path
                    data-logo-trace
                    d="M42 123C56 69 107 31 151 42C178 49 173 77 153 92C126 112 80 119 58 105"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="text-accent"
                />
                <path
                    data-logo-trace
                    d="M190 54C215 99 226 145 245 150C264 154 292 81 333 45"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="text-accent"
                />
            </svg>
        </div>
    );
}
