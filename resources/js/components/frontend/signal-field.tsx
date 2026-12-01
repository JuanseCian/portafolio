export default function SignalField() {
    return (
        <div className="relative min-h-[420px] overflow-hidden border border-border bg-muted/40 sm:min-h-[540px]">
            <div className="frontend-grid absolute inset-0 opacity-60" />
            <div className="signal-drift absolute inset-[10%]">
                <svg
                    className="h-full w-full"
                    viewBox="0 0 520 520"
                    fill="none"
                >
                    <g
                        className="text-accent"
                        stroke="currentColor"
                        strokeWidth="1"
                    >
                        <path
                            d="M40 350L155 180L280 300L435 115"
                            opacity=".8"
                        />
                        <path
                            d="M72 450L205 265L355 345L470 205"
                            opacity=".38"
                        />
                        <path
                            d="M145 35L155 180L355 345L400 490"
                            opacity=".34"
                        />
                        <path d="M280 300L435 115L470 205" opacity=".55" />
                    </g>
                    <g className="text-foreground" fill="currentColor">
                        <circle cx="40" cy="350" r="4" />
                        <circle cx="155" cy="180" r="7" />
                        <circle cx="280" cy="300" r="4" />
                        <circle cx="435" cy="115" r="9" />
                        <circle cx="72" cy="450" r="3" />
                        <circle cx="205" cy="265" r="4" />
                        <circle cx="355" cy="345" r="6" />
                        <circle cx="470" cy="205" r="3" />
                    </g>
                    <g className="signal-pulse text-accent" fill="currentColor">
                        <circle cx="155" cy="180" r="16" opacity=".12" />
                        <circle cx="435" cy="115" r="24" opacity=".1" />
                    </g>
                </svg>
            </div>
            <div className="frontend-mono absolute top-5 left-5 text-[10px] tracking-[0.16em] text-muted-foreground sm:top-7 sm:left-7">
                SIGNAL FIELD / 001
            </div>
            <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-5 sm:right-7 sm:bottom-7 sm:left-7">
                <div className="max-w-[180px]">
                    <p className="font-display text-lg leading-tight tracking-[-0.04em] text-foreground">
                        Ideas que encuentran forma.
                    </p>
                </div>
                <span className="frontend-mono text-[10px] text-muted-foreground">
                    JC / 24° 18′
                </span>
            </div>
        </div>
    );
}
