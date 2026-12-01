import type { ReactNode } from 'react';
import MotionRuntime from '@/components/frontend/motion-runtime';
import SiteFooter from '@/components/frontend/site-footer';
import SiteHeader from '@/components/frontend/site-header';
import { SiteLanguageProvider } from '@/components/frontend/site-language';

export default function FrontendLayout({ children }: { children: ReactNode }) {
    return (
        <SiteLanguageProvider>
            <MotionRuntime>
                <div className="frontend-page min-h-screen bg-background text-foreground">
                    <a
                        href="#main-content"
                        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-accent-foreground"
                    >
                        Ir al contenido principal
                    </a>
                    <SiteHeader />
                    {children}
                    <SiteFooter />
                </div>
            </MotionRuntime>
        </SiteLanguageProvider>
    );
}
