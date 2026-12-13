import type { SiteLanguage } from '@/components/frontend/site-language';

export type FrontendProject = {
    slug: string;
    number: string;
    name: string;
    category: string;
    description: string;
    url: string;
    host: string;
    mark: string;
    logo: string;
    screenshot: string;
    screenshotAlt: string;
};

export const frontendProjects: Record<SiteLanguage, FrontendProject[]> = {
    es: [
        {
            slug: 'delicias-sn',
            number: '01',
            name: 'Delicias SN',
            category: 'E-commerce / Pastelería artesanal',
            description:
                'Catálogo digital para descubrir productos, encargar pedidos y coordinar celebraciones en San Nicolás.',
            url: 'https://deliciassn.com/',
            host: 'deliciassn.com',
            mark: 'Delicias',
            logo: '/assets/img/icono_delicias.webp',
            screenshot: '/assets/img/projects/delicias-sn.webp',
            screenshotAlt: 'Captura de la portada de Delicias SN',
        },
        {
            slug: 'desarrollo-humano-sn',
            number: '02',
            name: 'Desarrollo Humano SN',
            category: 'Portal institucional / Gestión social',
            description:
                'Portal institucional con acceso a sistemas de acompañamiento y gestión comunitaria.',
            url: 'https://desarrollohumanosn.com/',
            host: 'desarrollohumanosn.com',
            mark: 'Desarrollo humano',
            logo: '/assets/img/SN_icono.webp',
            screenshot: '/assets/img/projects/desarrollo-humano-sn.webp',
            screenshotAlt: 'Captura de la portada de Desarrollo Humano SN',
        },
    ],
    en: [
        {
            slug: 'delicias-sn',
            number: '01',
            name: 'Delicias SN',
            category: 'E-commerce / Artisan bakery',
            description:
                'Digital catalog to discover products, place orders and coordinate celebrations in San Nicolás.',
            url: 'https://deliciassn.com/',
            host: 'deliciassn.com',
            mark: 'Delicias',
            logo: '/assets/img/icono_delicias.webp',
            screenshot: '/assets/img/projects/delicias-sn.webp',
            screenshotAlt: 'Screenshot of the Delicias SN home page',
        },
        {
            slug: 'desarrollo-humano-sn',
            number: '02',
            name: 'Desarrollo Humano SN',
            category: 'Institutional portal / Social management',
            description:
                'Institutional portal with access to community support and management systems.',
            url: 'https://desarrollohumanosn.com/',
            host: 'desarrollohumanosn.com',
            mark: 'Human development',
            logo: '/assets/img/SN_icono.webp',
            screenshot: '/assets/img/projects/desarrollo-humano-sn.webp',
            screenshotAlt: 'Screenshot of the Desarrollo Humano SN home page',
        },
    ],
};

export const frontendTechnologies = [
    'Laravel',
    'PHP',
    'React',
    'TypeScript',
    'MySQL',
    'Tailwind CSS',
    'Git',
    'n8n',
];
