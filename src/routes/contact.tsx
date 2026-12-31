import { createFileRoute } from '@tanstack/react-router'
import { Clock, Mail, MessageSquare } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { ContactForm } from '@/components/ContactForm'
import { useLang } from '@/i18n'

export const Route = createFileRoute('/contact')({
  validateSearch: (search: Record<string, unknown>): { service?: string } => ({
  service: typeof search.service === 'string' ? search.service : undefined,
  }),
  head: () => ({ meta: [{ title: 'Contact — Curio Solutions' }] }),
  component: ContactPage,
})  // keep your existing component name - 2) Your contact route file (probably src/routes/contact.tsx): add validateSearch to tell the router that the page accepts service. Keep everything else that's already there.


function ContactPage() {
  const { t, pick } = useLang()
  
  return (
    <>
      <PageHeader
        eyebrow={t("Contact us", "Contáctese con nosotros")}
        title={
          <>
            {t('Let’s build something', 'Construyamos algo')} <span className="text-brand">{t('great together', 'genial juntos')}</span>
          </>
        }
        intro={t("Tell us a little about your business and what you’d like to improve. We’ll follow up to schedule a free consultation."),("Díganos un poco sobre su negocio y qué le gustaría mejorar. Nos pondremos en contacto en breve para programar una consulta gratuita.")}
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[1fr_1.6fr]">
        <div className="space-y-5">
          {[
            { icon: MessageSquare, title: t('Free consultation', 'Consulta gratuita'), text: t('A no-pressure call to talk through your goals and options.', 'Una llamada sin presión alguna para hablar de sus objetivos y opciones.') },
            { icon: Clock, title: t('Quick replies', 'Respuesta rápida'), text: t('We respond to every inquiry within one business day.', 'Respondemos a todas sus consultas en solo un día laboral.') },
            { icon: Mail, title: t('Clear proposals', 'Propuestas claras'), text: t('You’ll get a written plan with scope, timeline, and pricing.', 'Obtendrá un plan claro con objetivos, un cronograma y un presupuesto.') },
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
        </div>
        <div class="whatsapp-contact-box" style="text-align: center; padding: 20px; border: 1px solid #ddd; border-radius: 8px; max-width: 320px; font-family: sans-serif;">
          <h3>Prefer WhatsApp?</h3>
          <p>Click the button on mobile or scan the QR code from your phone.</p>
        
          <!-- 1. Direct WhatsApp Link Button -->
          <a id="wa-link" href="#" target="_blank" rel="noopener noreferrer" 
             style="display: inline-block; background-color: #25D366; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; margin-bottom: 20px;">
            Message me on WhatsApp
          </a>
        
          <!-- 2. Container where the QR Code will appear -->
          <div id="wa-qrcode" style="display: flex; justify-content: center;"></div>
        </div>
        
        <!-- Lightweight QR Code Library (QRCode.js) -->
        <script src="https://cloudflare.com"></script>
        
        <script>
          {/* CUSTOMIZE THESE TWO LINES */}
          const phoneNumber = "5493329380813"; {/* Your number with country code (no +, spaces, or dashes) */}
          const message = {t("Hi! I was in the Curio Solutions website and this is what I need: ", "Hola! Entré a la página web de Curio Solutions y me gustaría hablar sobre lo que necesito: ";
        
          {/*  Automatically builds the properly encoded wa.me URL */ }
          const whatsappUrl = `https://wa.me{phoneNumber}?text=${encodeURIComponent(message)}`;
        
          {/* Assigns the URL to the button */ }
          document.getElementById("wa-link").href = whatsappUrl;
        
          {/* Generates the QR code inside the div */}
          new QRCode(document.getElementById("wa-qrcode"), {
            text: whatsappUrl,
            width: 160,
            height: 160,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
          });
        </script>
        <ContactForm />
      </section>
    </>
  )
}
