import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react';

export type SiteLanguage = 'es' | 'en';

type SiteLanguageContextValue = {
    language: SiteLanguage;
    setLanguage: (language: SiteLanguage) => void;
};

const SiteLanguageContext = createContext<SiteLanguageContextValue | null>(
    null,
);

export function SiteLanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<SiteLanguage>('es');

    useEffect(() => {
        const savedLanguage = window.localStorage.getItem('site-language');

        if (savedLanguage === 'en' || savedLanguage === 'es') {
            setLanguage(savedLanguage);
        }
    }, []);

    useEffect(() => {
        document.documentElement.lang = language;
        window.localStorage.setItem('site-language', language);
    }, [language]);

    return (
        <SiteLanguageContext.Provider value={{ language, setLanguage }}>
            {children}
        </SiteLanguageContext.Provider>
    );
}

export function useSiteLanguage(): SiteLanguageContextValue {
    const context = useContext(SiteLanguageContext);

    if (!context) {
        throw new Error(
            'useSiteLanguage must be used inside SiteLanguageProvider.',
        );
    }

    return context;
}
