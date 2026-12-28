import { createFileRoute } from '@tanstack/react-router'
import { Compass, HeartHandshake, Lightbulb, Target } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { LogoMark } from '@/components/Logo'
import { CallToAction } from '@/components/CallToAction'
import { useLang } from '@/i18n'

export const Route = createFileRoute('/about')({
  head: () => ({ meta: [{ title: t('About — Curio Solutions', 'Nosotros - Curio Solutions') }] }),
  component: AboutPage,
})

function AboutPage() {
  const { t, pick } = useLang()
  const values = [
    { icon: Lightbulb, title: t('Curiosity first', 'Curiosidad primero'), text: t('We ask a lot of questions. Understanding your business is how we find the right solution.', '¡Hacemos muchas preguntas! Nos ayuda a entender su negocio y a encontrar la solución precisa.')},
    { icon: Target, title: t('Measurable output', 'Resultados medibles'), text: t('We assess success in hours saved, customers won, and problems solved.', 'Evaluamos efectividad en horas ahorradas, clientes ganados, y problemas resueltos.')},
    { icon: HeartHandshake, title: t('We build partnership', 'Construimos una alianza'), text: t('Clear communication, honest timelines, and a team that picks up the phone.', 'Comunicación clara, cronogramas honestos, y un equipo a una llamada de distancia.')},
    { icon: Compass, title: t('Built to last', 'Hecho para que dure'), text: t('Simple, maintainable technology that grows with you instead of holding you back.', 'Tecnología simple y fácil de mantener, para que tu stack crezca con su negocio y no sea algo mas de lo que preocuparse.')},
  ]

  return (
    <>
      <PageHeader
        eyebrow={t("About us", "Sobre nosotros")}
        title={
          <>
            {t('Technology with a', 'Tecnología diseñada por')} <span className="text-brand">{t('curious mind', 'mentes curiosas')}</span>
          </>
        }
        intro={t("Curio Solutions was founded on a simple idea: every business deserves technology that fits the way it actually works", "Curio Solutions fue fundado con un proposito simple: que cada negocio obtenga crezca mediante las herramientas que necesite.")}
      />

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold">{t('Our story', 'Nuestra historia')}</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-ink-soft">
            <p>
              {t('Too many teams spend their days copying data between spreadsheets, wrestling with websites that don’t represent them, or bending their process around software that was never built for them.', 'Muchos equipos se pasan el día copiando datos entre hojas de cálculo, lidiando con sitios web hechos en masa, o navegando procesos con programas que no se adaptan.')}
            </p>
            <p>
              {t('We started Curio Solutions to change that. By combining workflow automation, thoughtful web design, and custom application development, we give businesses the tools to run more smoothly and show up better online.', 'Empezamos Curio Solutions para cambiar eso. Combinando poderosas herramientas de automatización, diseño web meticuloso y aplicaciones desarrolladas a medida, le damos a su negocio las herramientas que necesita para trabajar mas facilmente y tener mayor reconocimiento online.')}
            </p>
            <p>
              {t('Every engagement starts with listening. We get curious about how you work, then build exactly what you need — nothing more, nothing less.', 'Cada asociación empieza con escuchar. Usamos curiosidad y estrategia para entender su negocio y construir lo que necesita.')}
            </p>
          </div>
        </div>
        <div className="relative">
          <div className="bg-brand absolute -inset-4 rounded-[2.5rem] opacity-15 blur-2xl" />
          <div className="bg-brand relative flex aspect-square flex-col items-center justify-center rounded-[2rem] p-10 text-center text-white">
            <div className="rounded-3xl bg-white/15 p-4 backdrop-blur">
              <LogoMark size={96} />
            </div>
            <p className="mt-8 font-display text-2xl font-extrabold">{t('Curious by nature.', 'Curiosos por naturaleza.')}</p>
            <p className="font-display text-2xl font-extrabold text-white/80">{t('Practical by design.', 'Prácticos con nuestros diseño.')}</p>
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-center text-3xl font-extrabold">{t('What we value', 'Lo que valoramos')}</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl bg-white p-8">
                <span className="bg-brand inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  )
}
