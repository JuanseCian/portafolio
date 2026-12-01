import type { ReactNode } from 'react';

export default function Reveal({
    children,
    className = '',
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <div data-motion-reveal className={className}>
            {children}
        </div>
    );
}
