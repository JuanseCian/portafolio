import { Head } from '@inertiajs/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
    useSiteLanguage,
    type SiteLanguage,
} from '@/components/frontend/site-language';
import ContactForm from '@/components/frontend/contact-form';
import ProjectPanels from '@/components/frontend/project-panels';
import Reveal from '@/components/frontend/reveal';
import Elias, { type EliasBook } from '@/components/ui/elias-author-hero';

type Project = {
    number: string;
    name: string;
    category: string;
    description: string;
    url: string;
    host: string;
    mark: string;
    logo: string;
};

type Service = {
    number: string;
    title: string;
    description: string;
};

type ProcessStep = {
    number: string;
    title: string;
    description: string;
};

type LocalizedPageCopy = {
    seo: {
        title: string;
        description: string;
    };
    hero: {
        roles: string[];
        headline: string[];
        description: string;
        books: EliasBook[];
        bookOpen: string;
        bookClose: string;
    };
    intro: {
        label: string;
        title: string;
        body: string;
    };
    projectsHeading: {
        label: string;
        title: string[];
        description: string;
        visit: string;
    };
    projects: Project[];
    servicesHeading: {
        label: string;
        title: string[];
        description: string;
    };
    services: Service[];
    process: {
        label: string;
        title: string;
        body: string;
        steps: ProcessStep[];
    };
    profile: {
        label: string;
        title: string;
        body: string;
        action: string;
        credentialsLabel: string;
        credentials: string[];
    };
    stack: {
        label: string;
        title: string;
        body: string;
    };
    faq: {
        label: string;
        title: string;
        items: Array<[string, string]>;
    };
    contact: {
        label: string;
        title: string;
        body: string;
        emailLabel: string;
    };
};

const makeBooks = (language: SiteLanguage): EliasBook[] => {
    if (language === 'en') {
        return [
            {
                label: '01 / Listen',
                title: 'Listen',
                coverLines: ['Understand', 'the context'],
                topics: ['Context', 'Priorities'],
                art: 'sunrise',
                colors: { cover: '#d8c7ff', type: '#241234', spine: '#a98bd5' },
                chapter: '01',
                chapterTitle: 'Context',
                text: 'The important part starts before the tool.',
            },
            {
                label: '02 / Organize',
                title: 'Organize',
                coverLines: ['Shape', 'the problem'],
                topics: ['Flows', 'Decisions'],
                art: 'lamp',
                colors: { cover: '#d7e3e1', type: '#17302c', spine: '#86b4ad' },
                chapter: '02',
                chapterTitle: 'Clarity',
                text: 'A visible structure makes progress possible.',
            },
            {
                label: '03 / Build',
                title: 'Build',
                coverLines: ['Make it', 'work'],
                topics: ['Product', 'Iteration'],
                art: 'path',
                colors: { cover: '#e5d8f5', type: '#28143d', spine: '#a98bd5' },
                chapter: '03',
                chapterTitle: 'Delivery',
                text: 'Technology matters when it finds its place.',
            },
            {
                label: '04 / Evolve',
                title: 'Evolve',
                coverLines: ['Keep', 'learning'],
                topics: ['Measure', 'Improve'],
                art: 'days',
                colors: { cover: '#d9e8f5', type: '#173047', spine: '#9fc1dc' },
                chapter: '04',
                chapterTitle: 'Continuity',
                text: 'Launch is the beginning of another conversation.',
            },
        ];
    }

    return [
        {
            label: '01 / Escuchar',
            title: 'Escuchar',
            coverLines: ['Entender', 'el contexto'],
            topics: ['Contexto', 'Prioridades'],
            art: 'sunrise',
            colors: { cover: '#d8c7ff', type: '#241234', spine: '#a98bd5' },
            chapter: '01',
            chapterTitle: 'Contexto',
            text: 'Lo importante empieza antes de la herramienta.',
        },
        {
            label: '02 / Ordenar',
            title: 'Ordenar',
            coverLines: ['Dar forma', 'al problema'],
            topics: ['Flujos', 'Decisiones'],
            art: 'lamp',
            colors: { cover: '#d7e3e1', type: '#17302c', spine: '#86b4ad' },
            chapter: '02',
            chapterTitle: 'Claridad',
            text: 'Una estructura visible permite avanzar.',
        },
        {
            label: '03 / Construir',
            title: 'Construir',
            coverLines: ['Hacer', 'que funcione'],
            topics: ['Producto', 'Iteración'],
            art: 'path',
            colors: { cover: '#e5d8f5', type: '#28143d', spine: '#a98bd5' },
            chapter: '03',
            chapterTitle: 'Entrega',
            text: 'La tecnología vale cuando encuentra su lugar.',
        },
        {
            label: '04 / Evolucionar',
            title: 'Evolucionar',
            coverLines: ['Seguir', 'aprendiendo'],
            topics: ['Medir', 'Mejorar'],
            art: 'days',
            colors: { cover: '#d9e8f5', type: '#173047', spine: '#9fc1dc' },
            chapter: '04',
            chapterTitle: 'Continuidad',
            text: 'El lanzamiento es el comienzo de otra conversación.',
        },
    ];
};

const copy: Record<SiteLanguage, LocalizedPageCopy> = {
    es: {
        seo: {
            title: 'Juan Segundo Cian — Consultor técnico y desarrollador web',
            description:
                'Juan Segundo Cian construye soluciones digitales para ordenar operaciones, comunicar mejor y hacer avanzar ideas.',
        },
        hero: {
            roles: [
                'Técnico Superior en Análisis en Sistemas',
                'Desarrollador Full Stack',
                'Sistemas digitales',
            ],
            headline: ['Construyo', 'claridad digital.'],
            description:
                'Soluciones digitales para comercios, emprendimientos y empresas que necesitan darse a conocer, ordenar su operación y registrar mejor lo que hacen.',
            books: makeBooks('es'),
            bookOpen: 'Abrir proceso',
            bookClose: 'Cerrar proceso',
        },
        intro: {
            label: '/ quién soy',
            title: 'No soy una empresa. Soy Juan Segundo Cian.',
            body: 'Trabajo cerca de las personas que tienen un problema concreto y necesitan convertirlo en una herramienta que puedan entender y usar. Pienso la estrategia, diseño la experiencia y construyo el sistema.',
        },
        projectsHeading: {
            label: '/ trabajo seleccionado / 01',
            title: ['Proyectos', 'que tienen uso real.'],
            description:
                'Dos proyectos públicos para ver cómo llevo una necesidad concreta a una experiencia digital clara.',
            visit: 'Ver proyecto',
        },
        projects: [
            {
                number: '01',
                name: 'Delicias SN',
                category: 'E-commerce / Pastelería artesanal',
                description:
                    'Catálogo digital para descubrir productos, encargar pedidos y coordinar celebraciones en San Nicolás.',
                url: 'https://deliciassn.com/',
                host: 'deliciassn.com',
                mark: 'Delicias',
                logo: '/assets/img/icono_delicias.webp',
            },
            {
                number: '02',
                name: 'Desarrollo Humano SN',
                category: 'Portal institucional / Gestión social',
                description:
                    'Portal institucional con acceso a sistemas de acompañamiento y gestión comunitaria.',
                url: 'https://desarrollohumanosn.com/',
                host: 'desarrollohumanosn.com',
                mark: 'Desarrollo humano',
                logo: '/assets/img/SN_icono.webp',
            },
        ],
        servicesHeading: {
            label: '/ lo que puedo hacer / 02',
            title: ['Una solución', 'a la medida del problema.'],
            description:
                'No parto de un paquete cerrado. Elijo el nivel justo de diseño y tecnología para que el resultado sea útil y sostenible.',
        },
        services: [
            {
                number: '01',
                title: 'Sitios web',
                description:
                    'Páginas personales, institucionales y landing pages que explican tu trabajo y ayudan a que te encuentren.',
            },
            {
                number: '02',
                title: 'Productos digitales',
                description:
                    'Aplicaciones y sistemas a medida para ordenar una operación, registrar movimientos y tomar mejores decisiones.',
            },
            {
                number: '03',
                title: 'Diseño UI/UX',
                description:
                    'Interfaces claras y flujos pensados para que las personas sepan qué hacer en cada paso.',
            },
            {
                number: '04',
                title: 'Automatización',
                description:
                    'Integraciones y procesos que reducen tareas repetidas y conectan las herramientas que ya usás.',
            },
        ],
        process: {
            label: '/ cómo trabajo / 03',
            title: 'Primero entiendo. Después construyo.',
            body: 'Cada proyecto empieza con una conversación honesta sobre el problema, el contexto y lo que realmente tiene que cambiar.',
            steps: [
                {
                    number: '01',
                    title: 'Entender',
                    description:
                        'Escucho la situación y hago visibles las prioridades.',
                },
                {
                    number: '02',
                    title: 'Proponer',
                    description:
                        'Traduzco el problema en un camino concreto y posible.',
                },
                {
                    number: '03',
                    title: 'Construir',
                    description:
                        'Diseño y desarrollo por partes, con feedback temprano.',
                },
                {
                    number: '04',
                    title: 'Acompañar',
                    description:
                        'Dejo una base clara para seguir mejorando después.',
                },
            ],
        },
        profile: {
            label: '/ sobre mí / 04',
            title: 'Código, sistemas y una mirada curiosa.',
            body: 'Tengo más de dos años de experiencia en desarrollo web Full Stack, trabajando con Laravel, React, MySQL y microservicios. Soy Analista en Sistemas y también me formé en Ethical Hacking. Me interesa entender cómo funcionan las cosas para poder construirlas mejor.',
            action: 'Hablemos de tu problema',
            credentialsLabel: 'Formación',
            credentials: [
                'Analista en Sistemas — ISFT 38',
                'Experto en Ethical Hacking — UTN Buenos Aires',
                'Laravel / React / MySQL / microservicios',
            ],
        },
        stack: {
            label: '/ herramientas / 05',
            title: 'La herramienta sigue al problema.',
            body: 'Trabajo con tecnologías que puedo explicar, sostener y adaptar a la realidad de cada proyecto.',
        },
        faq: {
            label: '/ preguntas',
            title: 'Antes de empezar.',
            items: [
                [
                    '¿Trabajás solo?',
                    'Sí. Eso significa que podés hablar directamente conmigo durante todo el proceso. Cuando el proyecto lo requiere, coordino colaboraciones puntuales.',
                ],
                [
                    '¿Podés trabajar sobre algo que ya existe?',
                    'Sí. Puedo revisar un sitio, sistema o proceso existente, ordenar los problemas y proponer mejoras por etapas.',
                ],
                [
                    '¿Qué necesitás para empezar?',
                    'Una conversación breve sobre qué querés mejorar, qué ya intentaste y qué tendría que pasar para que el proyecto valga la pena.',
                ],
            ],
        },
        contact: {
            label: '/ siguiente movimiento',
            title: 'Contame qué necesitás ordenar.',
            body: 'Si tenés una idea, un proceso que se volvió difícil de manejar o una presencia digital que necesita más claridad, escribime.',
            emailLabel: 'También podés escribirme directamente',
        },
    },
    en: {
        seo: {
            title: 'Juan Segundo Cian — Technical consultant and web developer',
            description:
                'Juan Segundo Cian builds digital solutions that organize operations, communicate clearly and move ideas forward.',
        },
        hero: {
            roles: ['Technical consultant', 'Full Stack', 'Digital systems'],
            headline: ['I build', 'digital clarity.'],
            description:
                'Digital solutions for shops, ventures and companies that need to be found, organize their operations and keep a clearer record of what they do.',
            books: makeBooks('en'),
            bookOpen: 'Open process',
            bookClose: 'Close process',
        },
        intro: {
            label: '/ who I am',
            title: 'I am not a company. I am Juan Segundo Cian.',
            body: 'I work close to people who have a concrete problem and need to turn it into a tool they can understand and use. I think through the strategy, design the experience and build the system.',
        },
        projectsHeading: {
            label: '/ selected work / 01',
            title: ['Projects', 'with real use.'],
            description:
                'Two public projects that show how I turn a concrete need into a clear digital experience.',
            visit: 'View project',
        },
        projects: [
            {
                number: '01',
                name: 'Delicias SN',
                category: 'E-commerce / Artisan bakery',
                description:
                    'Digital catalog to discover products, place orders and coordinate celebrations in San Nicolás.',
                url: 'https://deliciassn.com/',
                host: 'deliciassn.com',
                mark: 'Delicias',
                logo: '/assets/img/icono_delicias.webp',
            },
            {
                number: '02',
                name: 'Desarrollo Humano SN',
                category: 'Institutional portal / Social management',
                description:
                    'Institutional portal with access to community support and management systems.',
                url: 'https://desarrollohumanosn.com/',
                host: 'desarrollohumanosn.com',
                mark: 'Human development',
                logo: '/assets/img/SN_icono.webp',
            },
        ],
        servicesHeading: {
            label: '/ what I can do / 02',
            title: ['A solution', 'shaped by the problem.'],
            description:
                'I do not start from a fixed package. I choose the right level of design and technology so the result is useful and sustainable.',
        },
        services: [
            {
                number: '01',
                title: 'Websites',
                description:
                    'Personal, institutional and landing pages that explain your work and help people find you.',
            },
            {
                number: '02',
                title: 'Digital products',
                description:
                    'Custom applications and systems to organize operations, record activity and make better decisions.',
            },
            {
                number: '03',
                title: 'UI/UX design',
                description:
                    'Clear interfaces and flows that help people know what to do at every step.',
            },
            {
                number: '04',
                title: 'Automation',
                description:
                    'Integrations and processes that reduce repetitive work and connect the tools you already use.',
            },
        ],
        process: {
            label: '/ how I work / 03',
            title: 'First I understand. Then I build.',
            body: 'Every project starts with an honest conversation about the problem, the context and what truly needs to change.',
            steps: [
                {
                    number: '01',
                    title: 'Understand',
                    description:
                        'I listen to the situation and make priorities visible.',
                },
                {
                    number: '02',
                    title: 'Propose',
                    description:
                        'I turn the problem into a concrete, possible path.',
                },
                {
                    number: '03',
                    title: 'Build',
                    description:
                        'I design and develop in parts, with early feedback.',
                },
                {
                    number: '04',
                    title: 'Support',
                    description:
                        'I leave a clear base for the next improvements.',
                },
            ],
        },
        profile: {
            label: '/ about me / 04',
            title: 'Code, systems and a curious point of view.',
            body: 'I have more than two years of experience in Full Stack web development, working with Laravel, React, MySQL and microservices. I am a Systems Analyst and also trained in Ethical Hacking. I like understanding how things work so I can build them better.',
            action: 'Let’s talk about your problem',
            credentialsLabel: 'Background',
            credentials: [
                'Systems Analyst — ISFT 38',
                'Ethical Hacking Specialist — UTN Buenos Aires',
                'Laravel / React / MySQL / microservices',
            ],
        },
        stack: {
            label: '/ tools / 05',
            title: 'The tool follows the problem.',
            body: 'I work with technologies I can explain, maintain and adapt to the reality of each project.',
        },
        faq: {
            label: '/ questions',
            title: 'Before we start.',
            items: [
                [
                    'Do you work alone?',
                    'Yes. That means you can talk directly with me throughout the process. When a project needs it, I coordinate focused collaborations.',
                ],
                [
                    'Can you work on something that already exists?',
                    'Yes. I can review an existing site, system or process, organize the problems and propose improvements in stages.',
                ],
                [
                    'What do you need to get started?',
                    'A short conversation about what you want to improve, what you have tried and what would make the project worthwhile.',
                ],
            ],
        },
        contact: {
            label: '/ next move',
            title: 'Tell me what you need to organize.',
            body: 'If you have an idea, a process that became difficult to manage or a digital presence that needs more clarity, write to me.',
            emailLabel: 'You can also write to me directly',
        },
    },
};

const technologies = [
    'Laravel',
    'PHP',
    'React',
    'TypeScript',
    'MySQL',
    'Tailwind CSS',
    'Git',
    'n8n',
];

export default function Home() {
    const { language } = useSiteLanguage();
    const content = copy[language];

    return (
        <>
            <Head>
                <title>{content.seo.title}</title>
                <meta
                    head-key="description"
                    name="description"
                    content={content.seo.description}
                />
                <meta
                    head-key="theme-color"
                    name="theme-color"
                    content="#f5efff"
                />
            </Head>

            <main id="main-content" className="frontend-main overflow-clip">
                <div className="samurai-motion-system" aria-hidden="true">
                    <span className="samurai-system-line samurai-system-line-one" />
                    <span className="samurai-system-line samurai-system-line-two" />
                    <span className="samurai-system-line samurai-system-line-three" />
                    <span className="samurai-system-line samurai-system-line-four" />
                    <span className="samurai-system-leaf samurai-system-leaf-one" />
                    <span className="samurai-system-leaf samurai-system-leaf-two" />
                </div>
                <Elias
                    showNavbar={false}
                    nameCycle={[
                        'JUAN\nSEGUNDO\nCIAN',
                        'フアン\nセグンド\nシアン',
                    ]}
                    intro={{
                        roles: content.hero.roles,
                        headline: content.hero.headline,
                        description: content.hero.description,
                    }}
                />

                <section
                    className="border-b border-border"
                    aria-labelledby="intro-heading"
                >
                    <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.26fr_0.74fr] lg:gap-20 lg:px-12 lg:py-44">
                        <Reveal>
                            <p className="frontend-mono text-xs text-accent">
                                {content.intro.label}
                            </p>
                        </Reveal>
                        <Reveal>
                            <h2
                                id="intro-heading"
                                className="max-w-5xl font-display text-[clamp(2.6rem,6.1vw,7rem)] leading-[0.9] font-medium tracking-[-0.085em]"
                            >
                                {content.intro.title}
                            </h2>
                            <p className="mt-8 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                                {content.intro.body}
                            </p>
                        </Reveal>
                    </div>
                </section>

                <section
                    id="proyectos"
                    className="scroll-mt-24 border-b border-border"
                    aria-labelledby="work-heading"
                >
                    <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-44">
                        <Reveal className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="frontend-mono text-xs text-accent">
                                    {content.projectsHeading.label}
                                </p>
                                <h2
                                    id="work-heading"
                                    className="mt-5 max-w-3xl font-display text-[clamp(3rem,7.2vw,8rem)] leading-[0.82] font-medium tracking-[-0.1em]"
                                >
                                    {content.projectsHeading.title.map(
                                        (line) => (
                                            <span key={line} className="block">
                                                {line}
                                            </span>
                                        ),
                                    )}
                                </h2>
                            </div>
                            <p className="max-w-xs text-sm leading-6 text-muted-foreground">
                                {content.projectsHeading.description}
                            </p>
                        </Reveal>

                        <Reveal className="mt-14">
                            <ProjectPanels
                                projects={content.projects}
                                labels={{
                                    visit: content.projectsHeading.visit,
                                }}
                            />
                        </Reveal>
                    </div>
                </section>

                <section
                    id="servicios"
                    className="scroll-mt-24 border-b border-border"
                    aria-labelledby="services-heading"
                >
                    <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-44">
                        <Reveal className="grid gap-10 border-b border-border pb-12 lg:grid-cols-[0.7fr_0.3fr] lg:gap-20">
                            <div>
                                <p className="frontend-mono text-xs text-accent">
                                    {content.servicesHeading.label}
                                </p>
                                <h2
                                    id="services-heading"
                                    className="mt-5 max-w-4xl font-display text-[clamp(3rem,6.8vw,7rem)] leading-[0.84] font-medium tracking-[-0.095em]"
                                >
                                    {content.servicesHeading.title.map(
                                        (line) => (
                                            <span key={line} className="block">
                                                {line}
                                            </span>
                                        ),
                                    )}
                                </h2>
                            </div>
                            <p className="max-w-xs text-sm leading-6 text-muted-foreground lg:pt-12">
                                {content.servicesHeading.description}
                            </p>
                        </Reveal>
                        <div className="mt-2">
                            {content.services.map((service) => (
                                <a
                                    key={service.number}
                                    href="#contacto"
                                    data-motion-reveal
                                    className="group grid grid-cols-[42px_1fr_auto] items-start gap-4 border-b border-border py-7 transition-colors duration-200 hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none focus-visible:ring-inset sm:grid-cols-[72px_0.8fr_1fr_auto] sm:items-center sm:gap-6 sm:py-9"
                                >
                                    <span className="frontend-mono text-xs text-accent">
                                        {service.number}
                                    </span>
                                    <h3 className="font-display text-xl leading-tight tracking-[-0.05em] sm:text-3xl">
                                        {service.title}
                                    </h3>
                                    <p className="col-start-2 max-w-md text-sm leading-6 text-muted-foreground sm:col-start-auto">
                                        {service.description}
                                    </p>
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
                                        size={21}
                                        strokeWidth={1.5}
                                    />
                                </a>
                            ))}
                        </div>
                    </div>
                </section>

                <section
                    className="border-b border-border bg-muted"
                    aria-labelledby="method-heading"
                >
                    <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.46fr_0.54fr] lg:gap-24 lg:px-12 lg:py-44">
                        <Reveal>
                            <p className="frontend-mono text-xs text-accent">
                                {content.process.label}
                            </p>
                            <h2
                                id="method-heading"
                                className="mt-5 max-w-xl font-display text-[clamp(3rem,6vw,6.8rem)] leading-[0.84] font-medium tracking-[-0.095em]"
                            >
                                {content.process.title}
                            </h2>
                            <p className="mt-8 max-w-md text-sm leading-6 text-muted-foreground">
                                {content.process.body}
                            </p>
                        </Reveal>
                        <Reveal className="border-t border-border">
                            {content.process.steps.map((step) => (
                                <div
                                    key={step.number}
                                    className="grid grid-cols-[42px_0.8fr_1fr] gap-4 border-b border-border py-6 sm:grid-cols-[64px_0.8fr_1fr] sm:gap-6 sm:py-8"
                                >
                                    <span className="frontend-mono text-xs text-accent">
                                        {step.number}
                                    </span>
                                    <h3 className="font-display text-xl tracking-[-0.05em] sm:text-2xl">
                                        {step.title}
                                    </h3>
                                    <p className="col-start-2 text-sm leading-6 text-muted-foreground sm:col-start-auto">
                                        {step.description}
                                    </p>
                                </div>
                            ))}
                        </Reveal>
                    </div>
                </section>

                <section
                    id="nosotros"
                    className="scroll-mt-24 border-b border-border"
                    aria-labelledby="about-heading"
                >
                    <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.25fr_0.75fr] lg:gap-20 lg:px-12 lg:py-44">
                        <Reveal>
                            <p className="frontend-mono text-xs text-accent">
                                {content.profile.label}
                            </p>
                        </Reveal>
                        <Reveal>
                            <h2
                                id="about-heading"
                                className="max-w-5xl font-display text-[clamp(2.8rem,6vw,7rem)] leading-[0.88] font-medium tracking-[-0.09em]"
                            >
                                {content.profile.title}
                            </h2>
                            <p className="mt-8 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                                {content.profile.body}
                            </p>
                            <a
                                href="#contacto"
                                className="group mt-9 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-foreground transition-colors duration-200 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                            >
                                {content.profile.action}
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    size={17}
                                />
                            </a>
                            <div className="mt-14 grid gap-3 border-t border-border pt-5 sm:grid-cols-3">
                                <p className="frontend-mono text-[10px] tracking-[0.12em] text-accent uppercase">
                                    {content.profile.credentialsLabel}
                                </p>
                                <div className="grid gap-3 sm:col-span-2">
                                    {content.profile.credentials.map(
                                        (credential) => (
                                            <p
                                                key={credential}
                                                className="border-b border-border pb-3 text-sm text-muted-foreground"
                                            >
                                                {credential}
                                            </p>
                                        ),
                                    )}
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>

                <section
                    className="border-b border-border"
                    aria-labelledby="stack-heading"
                >
                    <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.25fr_0.75fr] lg:gap-20 lg:px-12 lg:py-36">
                        <Reveal>
                            <p className="frontend-mono text-xs text-accent">
                                {content.stack.label}
                            </p>
                            <h2
                                id="stack-heading"
                                className="mt-5 max-w-xs font-display text-4xl leading-[0.88] tracking-[-0.08em] sm:text-5xl"
                            >
                                {content.stack.title}
                            </h2>
                        </Reveal>
                        <Reveal className="flex flex-wrap content-start gap-3">
                            {technologies.map((technology) => (
                                <span
                                    key={technology}
                                    className="border border-border px-4 py-3 font-display text-lg tracking-[-0.04em] transition-colors duration-200 hover:border-accent hover:text-accent"
                                >
                                    {technology}
                                </span>
                            ))}
                            <p className="max-w-xl basis-full pt-5 text-sm leading-6 text-muted-foreground">
                                {content.stack.body}
                            </p>
                        </Reveal>
                    </div>
                </section>

                <section
                    className="border-b border-border"
                    aria-labelledby="faq-heading"
                >
                    <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.25fr_0.75fr] lg:gap-20 lg:px-12 lg:py-36">
                        <Reveal>
                            <p className="frontend-mono text-xs text-accent">
                                {content.faq.label}
                            </p>
                            <h2
                                id="faq-heading"
                                className="mt-5 max-w-xs font-display text-4xl leading-[0.86] tracking-[-0.08em] sm:text-5xl"
                            >
                                {content.faq.title}
                            </h2>
                        </Reveal>
                        <Reveal className="border-t border-border">
                            {content.faq.items.map(([question, answer]) => (
                                <details
                                    key={question}
                                    className="group border-b border-border"
                                >
                                    <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-5 py-5 font-display text-lg tracking-[-0.04em] transition-colors duration-200 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none focus-visible:ring-inset sm:text-2xl [&::-webkit-details-marker]:hidden">
                                        <span>{question}</span>
                                        <ChevronDown
                                            aria-hidden="true"
                                            className="shrink-0 transition-transform duration-200 group-open:rotate-180"
                                            size={20}
                                            strokeWidth={1.5}
                                        />
                                    </summary>
                                    <p className="max-w-2xl pr-8 pb-7 text-sm leading-6 text-muted-foreground">
                                        {answer}
                                    </p>
                                </details>
                            ))}
                        </Reveal>
                    </div>
                </section>

                <section
                    id="contacto"
                    className="relative isolate scroll-mt-24 overflow-hidden bg-muted"
                    aria-labelledby="contact-heading"
                >
                    <div
                        data-motion-parallax
                        className="frontend-gradient-orb pointer-events-none absolute top-[-20%] -right-32 h-[520px] w-[520px] rounded-full opacity-70"
                    />
                    <div className="frontend-grid pointer-events-none absolute inset-0 opacity-30" />
                    <div className="relative mx-auto grid max-w-[1440px] gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24 lg:px-12 lg:py-44">
                        <Reveal>
                            <p className="frontend-mono text-xs text-accent">
                                {content.contact.label}
                            </p>
                            <h2
                                id="contact-heading"
                                className="mt-5 max-w-3xl font-display text-[clamp(3.5rem,7.5vw,8.5rem)] leading-[0.78] font-medium tracking-[-0.1em]"
                            >
                                {content.contact.title}
                            </h2>
                            <p className="mt-8 max-w-md text-sm leading-6 text-muted-foreground">
                                {content.contact.body}
                            </p>
                            <div className="mt-8">
                                <span className="frontend-mono block text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                                    {content.contact.emailLabel}
                                </span>
                                <a
                                    href="mailto:juansegundocian@gmail.com"
                                    className="mt-2 inline-block font-display text-lg tracking-[-0.04em] transition-colors hover:text-accent"
                                >
                                    juansegundocian@gmail.com
                                </a>
                            </div>
                        </Reveal>
                        <Reveal>
                            <ContactForm />
                        </Reveal>
                    </div>
                </section>
            </main>
        </>
    );
}
