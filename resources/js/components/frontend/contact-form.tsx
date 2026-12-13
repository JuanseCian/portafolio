import { Form } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { store } from '@/actions/App/Http/Controllers/Frontend/ContactController';
import { useSiteLanguage } from '@/components/frontend/site-language';

const inputClassName =
    'w-full rounded-sm border border-foreground/35 bg-foreground/[0.04] px-4 py-3 text-sm text-foreground outline-none placeholder:text-foreground/40 focus:border-accent-ink focus:ring-2 focus:ring-accent-ink/30';

const copy = {
    es: {
        name: 'Nombre *',
        namePlaceholder: 'Tu nombre',
        company: 'Empresa',
        companyPlaceholder: 'Nombre de tu empresa',
        email: 'Email *',
        emailPlaceholder: 'vos@empresa.com',
        phone: 'Teléfono',
        phonePlaceholder: '+54 9...',
        service: '¿En qué puedo ayudarte? *',
        servicePlaceholder: 'Elegí una opción',
        services: [
            'Desarrollo web',
            'Software a medida',
            'E-commerce',
            'Automatizaciones e integraciones',
            'Diseño UX/UI',
            'Mantenimiento y soporte',
            'Otro',
        ],
        budget: 'Presupuesto',
        budgetDefault: 'Por definir',
        budgetDefined: 'Tengo un rango definido',
        budgetGuidance: 'Necesito orientación',
        message: 'Contame sobre tu proyecto *',
        messagePlaceholder:
            'Qué necesitás resolver, en qué estado está y qué te gustaría lograr...',
        privacy:
            'Uso estos datos solo para entender tu consulta y responderte por el canal indicado.',
        submit: 'Enviar consulta',
        sending: 'Enviando...',
        success: 'Recibí tu mensaje. Te voy a contactar pronto.',
    },
    en: {
        name: 'Name *',
        namePlaceholder: 'Your name',
        company: 'Company',
        companyPlaceholder: 'Your company name',
        email: 'Email *',
        emailPlaceholder: 'you@company.com',
        phone: 'Phone',
        phonePlaceholder: '+1...',
        service: 'How can I help? *',
        servicePlaceholder: 'Choose an option',
        services: [
            'Web development',
            'Custom software',
            'E-commerce',
            'Automation and integrations',
            'UX/UI design',
            'Maintenance and support',
            'Other',
        ],
        budget: 'Budget',
        budgetDefault: 'To be defined',
        budgetDefined: 'I have a range in mind',
        budgetGuidance: 'I need guidance',
        message: 'Tell me about your project *',
        messagePlaceholder:
            'What do you need to solve, what stage is it in and what would you like to achieve?',
        privacy:
            'I only use this information to understand your inquiry and reply through the indicated channel.',
        submit: 'Send inquiry',
        sending: 'Sending...',
        success: 'I received your message. I will get back to you soon.',
    },
} as const;

function FieldError({ message }: { message?: string }) {
    if (!message) {
        return null;
    }

    return (
        <p className="mt-2 text-xs text-destructive" role="alert">
            {message}
        </p>
    );
}

export default function ContactForm() {
    const { language } = useSiteLanguage();
    const labels = copy[language];

    return (
        <Form
            {...store.form()}
            className="grid gap-5 border-t border-border pt-6"
            options={{ preserveScroll: true }}
            resetOnSuccess
        >
            {({ errors, processing, recentlySuccessful }) => (
                <>
                    <input type="hidden" name="language" value={language} />
                    <div className="grid gap-5 sm:grid-cols-2">
                        <label className="text-sm font-medium">
                            {labels.name}
                            <input
                                name="name"
                                type="text"
                                autoComplete="name"
                                required
                                className={`${inputClassName} mt-2`}
                                placeholder={labels.namePlaceholder}
                                aria-invalid={Boolean(errors.name)}
                            />
                            <FieldError message={errors.name} />
                        </label>

                        <label className="text-sm font-medium">
                            {labels.company}
                            <input
                                name="company"
                                type="text"
                                autoComplete="organization"
                                className={`${inputClassName} mt-2`}
                                placeholder={labels.companyPlaceholder}
                                aria-invalid={Boolean(errors.company)}
                            />
                            <FieldError message={errors.company} />
                        </label>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <label className="text-sm font-medium">
                            {labels.email}
                            <input
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className={`${inputClassName} mt-2`}
                                placeholder={labels.emailPlaceholder}
                                aria-invalid={Boolean(errors.email)}
                            />
                            <FieldError message={errors.email} />
                        </label>

                        <label className="text-sm font-medium">
                            {labels.phone}
                            <input
                                name="phone"
                                type="tel"
                                autoComplete="tel"
                                className={`${inputClassName} mt-2`}
                                placeholder={labels.phonePlaceholder}
                                aria-invalid={Boolean(errors.phone)}
                            />
                            <FieldError message={errors.phone} />
                        </label>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <label className="text-sm font-medium">
                            {labels.service}
                            <select
                                name="service"
                                required
                                defaultValue=""
                                className={`${inputClassName} mt-2`}
                                aria-invalid={Boolean(errors.service)}
                            >
                                <option value="" disabled>
                                    {labels.servicePlaceholder}
                                </option>
                                {labels.services.map((service) => (
                                    <option key={service} value={service}>
                                        {service}
                                    </option>
                                ))}
                            </select>
                            <FieldError message={errors.service} />
                        </label>

                        <label className="text-sm font-medium">
                            {labels.budget}
                            <select
                                name="budget"
                                defaultValue=""
                                className={`${inputClassName} mt-2`}
                                aria-invalid={Boolean(errors.budget)}
                            >
                                <option value="">{labels.budgetDefault}</option>
                                <option value={labels.budgetDefined}>
                                    {labels.budgetDefined}
                                </option>
                                <option value={labels.budgetGuidance}>
                                    {labels.budgetGuidance}
                                </option>
                            </select>
                            <FieldError message={errors.budget} />
                        </label>
                    </div>

                    <label className="text-sm font-medium">
                        {labels.message}
                        <textarea
                            name="message"
                            required
                            minLength={20}
                            rows={6}
                            className={`${inputClassName} mt-2 resize-y`}
                            placeholder={labels.messagePlaceholder}
                            aria-invalid={Boolean(errors.message)}
                        />
                        <FieldError message={errors.message} />
                    </label>

                    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="max-w-sm text-xs leading-5 text-muted-foreground">
                            {labels.privacy}
                        </p>
                        <button
                            type="submit"
                            disabled={processing}
                            data-magnetic
                            className="inline-flex min-h-12 items-center gap-3 rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-[var(--cv-accent-hover)] focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-wait disabled:opacity-60"
                        >
                            {processing ? labels.sending : labels.submit}
                            <ArrowUpRight aria-hidden="true" size={17} />
                        </button>
                    </div>

                    {recentlySuccessful && (
                        <p
                            className="text-sm font-medium text-accent-ink"
                            role="status"
                        >
                            {labels.success}
                        </p>
                    )}
                </>
            )}
        </Form>
    );
}
