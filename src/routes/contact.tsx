import { createFileRoute } from '@tanstack/react-router'
import { Clock, Mail, MessageSquare } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { PageHeader } from '@/components/PageHeader'
import { ContactForm } from '@/components/ContactForm'
import { useLang } from '@/i18n'

export const Route = createFileRoute('/contact')({
  validateSearch: (search: Record<string, unknown>): { service?: string } => ({
    service: typeof search.service === 'string' ? search.service : undefined,
  }),
  head: () => ({ meta: [{ title: 'Contact — Curio Solutions' }] }),
  component: ContactPage,
})

function ContactPage() {
  const { t } = useLang()

  const phoneNumber = '5493329380813' // Replace with your exact 13-digit number (54 + 9 + area code + number)
  const message = t(
    'Hi! I was on the Curio Solutions website and this is what I need: ',
    '¡Hola! Entré a la página web de Curio Solutions y esto es lo que necesito: ',
  )
  
  const whatsappUrl = 'https://wa.me/' + phoneNumber + '?text=' + encodeURIComponent(message)

  return (
    <>
      <PageHeader
        eyebrow={t('Contact us', 'Contáctese con nosotros')}
        title={
          <>
            {t('Let’s build something', 'Construyamos algo')}{' '}
            <span className="text-brand">{t('great together', 'genial juntos')}</span>
          </>
        }
        intro={t(
          'Tell us a little about your business and what you’d like to improve. We’ll follow up to schedule a free consultation.',
          'Díganos un poco sobre su negocio y qué le gustaría mejorar. Nos pondremos en contacto en breve para programar una consulta gratuita.',
        )}
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[1fr_1.6fr]">
        <div className="space-y-5">
          {[
            {
              icon: MessageSquare,
              title: t('Free consultation', 'Consulta gratuita'),
              text: t(
                'A no-pressure call to talk through your goals and options.',
                'Una llamada sin presión alguna para hablar de sus objetivos y opciones.',
              ),
            },
            {
              icon: Clock,
              title: t('Quick replies', 'Respuesta rápida'),
              text: t(
                'We respond to every inquiry within one business day.',
                'Respondemos a todas sus consultas en solo un día laboral.',
              ),
            },
            {
              icon: Mail,
              title: t('Clear proposals', 'Propuestas claras'),
              text: t(
                'You’ll get a written plan with scope, timeline, and pricing.',
                'Obtendrá un plan claro con objetivos, un cronograma y un presupuesto.',
              ),
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 rounded-3xl border border-slate-200 p-6">
              <span className="bg-brand flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                <Icon size={20} />
              </span>
              <div>
                <h2 className="text-lg font-bold">{title}</h2>
                <p className="mt-1 text-sm text-ink-soft">{text}</p>
              </div>
            </div>
          ))}

          {/* WhatsApp Card styled to match the rest of your cards */}
          <div className="rounded-3xl border border-slate-200 p-6 text-center">
            <h2 className="text-lg font-bold">
              {t('Prefer WhatsApp?', '¿Prefiere WhatsApp?')}
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              {t(
                'Click the button on mobile or scan the QR code from your phone.',
                'Haga clic en el botón desde su celular o escanee el código QR.',
              )}
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
            >
              {t('Message us on WhatsApp', 'Escríbanos por WhatsApp')}
            </a>

            <div className="mt-5 flex justify-center">
              <QRCodeSVG value={whatsappUrl} size={150} />
            </div>
          </div>
        </div>

        <ContactForm />
      </section>
    </>
  )
}
