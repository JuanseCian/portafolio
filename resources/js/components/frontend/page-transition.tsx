import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';

export default function PageTransition() {
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let timeout: number | undefined;
        const removeStart = router.on('start', () => {
            window.clearTimeout(timeout);
            setIsActive(true);
        });
        const removeFinish = router.on('finish', () => {
            timeout = window.setTimeout(() => setIsActive(false), 180);
        });

        return () => {
            window.clearTimeout(timeout);
            removeStart();
            removeFinish();
        };
    }, []);

    return (
        <div
            className={`frontend-page-transition ${isActive ? 'is-active' : ''}`}
            aria-hidden="true"
        />
    );
}
