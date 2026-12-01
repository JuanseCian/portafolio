import { Link } from '@inertiajs/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAppearance } from '@/hooks/use-appearance';
import { useSiteLanguage } from '@/components/frontend/site-language';

const navigation = {
    es: [
        { label: 'Perfil', href: '#nosotros' },
        { label: 'Trabajo', href: '#proyectos' },
        { label: 'Servicios', href: '#servicios' },
        { label: 'Contacto', href: '#contacto' },
    ],
    en: [
        { label: 'Profile', href: '#nosotros' },
        { label: 'Work', href: '#proyectos' },
        { label: 'Services', href: '#servicios' },
        { label: 'Contact', href: '#contacto' },
    ],
} as const;

const labels = {
    es: {
        openMenu: 'Abrir menú',
        closeMenu: 'Cerrar menú',
        lightMode: 'Activar modo claro',
        changeTheme: 'Cambiar tema',
        language: 'Idioma',
        contact: 'Hablemos',
    },
    en: {
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        lightMode: 'Enable light mode',
        changeTheme: 'Change theme',
        language: 'Language',
        contact: 'Let’s talk',
    },
} as const;

export default function SiteHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isHydrated, setIsHydrated] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const { language, setLanguage } = useSiteLanguage();
    const copy = labels[language];
    const items = navigation[language];

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 24);

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!isMenuOpen) {
            document.body.style.overflow = '';
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsMenuOpen(false);
            }
        };

        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isMenuOpen]);

    const toggleAppearance = () => {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    };

    const toggleLanguage = () => {
        setLanguage(language === 'es' ? 'en' : 'es');
    };

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 border-b ${
                isScrolled
                    ? 'border-border/80 bg-background/90 backdrop-blur-md'
                    : 'border-transparent bg-transparent'
            }`}
        >
            <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
                <Link
                    href="/"
                    className="group flex items-center rounded-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                    aria-label="Juan Segundo Cian, inicio"
                >
                    <span className="font-display text-base font-semibold tracking-[-0.04em]">
                        Juan Segundo Cian
                    </span>
                </Link>

                <nav
                    className="hidden items-center gap-7 lg:flex"
                    aria-label={
                        language === 'es'
                            ? 'Navegación principal'
                            : 'Main navigation'
                    }
                >
                    {items.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="rounded-sm px-1 py-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="hidden items-center gap-2 lg:flex">
                    <button
                        type="button"
                        onClick={toggleLanguage}
                        className="rounded-sm px-2 py-2 font-mono text-[10px] font-semibold tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                        aria-label={`${copy.language}: ${language === 'es' ? 'English' : 'Español'}`}
                    >
                        {language === 'es' ? 'EN' : 'ES'}
                    </button>
                    <button
                        type="button"
                        onClick={toggleAppearance}
                        className="flex h-10 w-10 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                        aria-label={
                            isHydrated && resolvedAppearance === 'dark'
                                ? copy.lightMode
                                : copy.changeTheme
                        }
                    >
                        {isHydrated && resolvedAppearance === 'dark' ? (
                            <Sun
                                aria-hidden="true"
                                size={17}
                                strokeWidth={1.7}
                            />
                        ) : (
                            <Moon
                                aria-hidden="true"
                                size={17}
                                strokeWidth={1.7}
                            />
                        )}
                    </button>
                    <a
                        href="#contacto"
                        className="inline-flex h-10 items-center gap-2 bg-accent px-4 text-sm font-semibold text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                    >
                        {copy.contact}
                    </a>
                </div>

                <button
                    type="button"
                    onClick={() => setIsMenuOpen((open) => !open)}
                    className="flex h-11 w-11 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none lg:hidden"
                    aria-label={isMenuOpen ? copy.closeMenu : copy.openMenu}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                >
                    {isMenuOpen ? (
                        <X aria-hidden="true" size={21} strokeWidth={1.6} />
                    ) : (
                        <Menu aria-hidden="true" size={21} strokeWidth={1.6} />
                    )}
                </button>
            </div>

            <div
                id="mobile-navigation"
                className={`fixed inset-0 top-[76px] z-40 bg-background px-5 py-8 transition-[opacity,visibility] duration-300 lg:hidden ${
                    isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
                }`}
                aria-hidden={!isMenuOpen}
            >
                <nav
                    className="flex flex-col"
                    aria-label={
                        language === 'es'
                            ? 'Navegación móvil'
                            : 'Mobile navigation'
                    }
                >
                    {items.map((item, index) => (
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center justify-between border-b border-border py-5 font-display text-3xl tracking-[-0.04em] transition-colors duration-200 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                        >
                            <span>{item.label}</span>
                            <span className="frontend-mono text-xs text-muted-foreground">
                                0{index + 1}
                            </span>
                        </a>
                    ))}
                </nav>
                <div className="mt-8 flex items-center justify-between gap-3">
                    <button
                        type="button"
                        onClick={toggleLanguage}
                        className="inline-flex h-12 items-center border border-border px-4 font-mono text-xs font-semibold tracking-[0.1em] text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                    >
                        {language === 'es' ? 'EN' : 'ES'}
                    </button>
                    <a
                        href="#contacto"
                        onClick={() => setIsMenuOpen(false)}
                        className="inline-flex h-12 flex-1 items-center justify-center bg-accent px-5 text-sm font-semibold text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                    >
                        {copy.contact}
                    </a>
                    <button
                        type="button"
                        onClick={toggleAppearance}
                        className="flex h-12 w-12 items-center justify-center border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                        aria-label={copy.changeTheme}
                    >
                        {isHydrated && resolvedAppearance === 'dark' ? (
                            <Sun aria-hidden="true" size={17} />
                        ) : (
                            <Moon aria-hidden="true" size={17} />
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
}
