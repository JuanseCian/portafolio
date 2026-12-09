import { useEffect, useRef, useState } from 'react';
import { router } from '@inertiajs/react';

const PROJECT_TRANSITION_DURATION = 760;

export default function PageTransition() {
    const [isActive, setIsActive] = useState(false);
    const [isProjectTransition, setIsProjectTransition] = useState(false);
    const isProjectTransitionRef = useRef(false);

    useEffect(() => {
        let timeout: number | undefined;
        const removeStart = router.on('start', (event) => {
            window.clearTimeout(timeout);
            const isProjectVisit = new URL(
                event.detail.visit.url,
                window.location.origin,
            ).pathname.startsWith('/trabajos/');

            isProjectTransitionRef.current = isProjectVisit;
            setIsProjectTransition(isProjectVisit);
            setIsActive(true);
        });
        const removeFinish = router.on('finish', () => {
            timeout = window.setTimeout(
                () => setIsActive(false),
                isProjectTransitionRef.current
                    ? PROJECT_TRANSITION_DURATION
                    : 180,
            );
        });

        return () => {
            window.clearTimeout(timeout);
            removeStart();
            removeFinish();
        };
    }, []);

    return (
        <div
            className={`frontend-page-transition ${isActive ? 'is-active' : ''} ${isProjectTransition ? 'is-project' : ''}`}
            aria-hidden="true"
        >
            <span className="frontend-page-transition-wind frontend-page-transition-wind-one" />
            <span className="frontend-page-transition-wind frontend-page-transition-wind-two" />
            <span className="frontend-page-transition-wind frontend-page-transition-wind-three" />
        </div>
    );
}
