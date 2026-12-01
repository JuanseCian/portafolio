import { Link } from '@inertiajs/react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useSiteLanguage } from '@/components/frontend/site-language';

const copy = {
    es: {
        description: 'Técnico Superior en Análisis en Sistemas',
        navigation: 'Navegación',
        profile: 'Perfil',
        work: 'Trabajo',
        services: 'Servicios',
        contact: 'Contacto',
        next: 'Siguiente paso',
        nextLink: 'Hablemos de tu proyecto',
        rights: 'Todos los derechos reservados.',
        signature: 'Código con criterio.',
    },
    en: {
        description:
            'Technical consultant and web developer. I build digital solutions that organize operations, communicate clearly and move ideas forward.',
        navigation: 'Navigation',
        profile: 'Profile',
        work: 'Work',
        services: 'Services',
        contact: 'Contact',
        next: 'Next step',
        nextLink: 'Let’s talk about your project',
        rights: 'All rights reserved.',
        signature: 'Code with intention.',
    },
} as const;

export default function SiteFooter() {
    const { language } = useSiteLanguage();
    const labels = copy[language];

    return (
        <footer className="border-t border-border bg-muted/30">
            <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:px-12 lg:py-16">
                <div className="max-w-sm">
                    <Link
                        href="/"
                        className="inline-flex items-center font-display text-sm font-semibold focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                    >
                        Juan Segundo Cian
                    </Link>
                    <p className="mt-6 text-sm leading-6 text-muted-foreground">
                        {labels.description}
                    </p>
                    <a
                        href="mailto:juansegundocian@gmail.com"
                        className="frontend-mono mt-8 inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <Mail aria-hidden="true" size={14} />
                        juansegundocian@gmail.com
                    </a>
                </div>
                <div>
                    <p className="frontend-mono text-xs text-muted-foreground">
                        {labels.navigation}
                    </p>
                    <nav
                        className="mt-5 flex flex-col items-start gap-3 text-sm"
                        aria-label={labels.navigation}
                    >
                        <a href="#nosotros" className="footer-link">
                            {labels.profile}
                        </a>
                        <a href="#proyectos" className="footer-link">
                            {labels.work}
                        </a>
                        <a href="#servicios" className="footer-link">
                            {labels.services}
                        </a>
                        <a href="#contacto" className="footer-link">
                            {labels.contact}
                        </a>
                    </nav>
                </div>
                <div>
                    <p className="frontend-mono text-xs text-muted-foreground">
                        {labels.next}
                    </p>
                    <div className="mt-5 flex flex-col items-start gap-3">
                        <a
                            href="#contacto"
                            className="group inline-flex items-center gap-2 font-display text-lg font-medium tracking-[-0.03em] focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                        >
                            {labels.nextLink}
                            <ArrowUpRight
                                aria-hidden="true"
                                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                size={18}
                                strokeWidth={1.6}
                            />
                        </a>
                        <div className="flex gap-4 text-xs text-muted-foreground">
                            <a
                                href="https://www.linkedin.com/in/juan-cian-2ba4a9286/"
                                target="_blank"
                                rel="noreferrer"
                                className="footer-link"
                            >
                                LinkedIn
                            </a>
                            <a
                                href="https://www.instagram.com/cyv_dev/"
                                target="_blank"
                                rel="noreferrer"
                                className="footer-link"
                            >
                                Instagram
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mx-auto flex max-w-[1440px] flex-col gap-3 border-t border-border px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
                <span>
                    © {new Date().getFullYear()} Juan Segundo Cian.{' '}
                    {labels.rights}
                </span>
                <span className="frontend-mono">{labels.signature}</span>
            </div>
        </footer>
    );
}
