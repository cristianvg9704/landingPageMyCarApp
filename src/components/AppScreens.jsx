import { useLanguage } from '../i18n/LanguageContext'
import inicio from '../assets/screens/inicio.jpg'
import viaje from '../assets/screens/viaje.jpg'
import registrar from '../assets/screens/registrar.jpg'
import finanzas from '../assets/screens/finanzas.jpg'
import alertas from '../assets/screens/alertas.jpg'
import ajustesOscuro from '../assets/screens/ajustes-oscuro.jpg'

// Mismo orden que t.screens.items
const images = [inicio, viaje, registrar, finanzas, alertas, ajustesOscuro]

const AppScreens = () => {
  const { t } = useLanguage()
  const tr = t.screens

  return (
    <section id="pantallas" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{tr.title}</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">{tr.subtitle}</p>
      </div>

      <ul
        className="flex gap-8 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 pb-6 lg:grid lg:grid-cols-3 lg:gap-x-12 lg:gap-y-14 lg:overflow-visible lg:max-w-4xl lg:mx-auto lg:justify-items-center"
        aria-label={tr.title}
      >
        {tr.items.map((item, i) => (
          <li key={item.title} className="snap-center shrink-0 w-60 text-center">
            <div className="rounded-[2.5rem] border-[10px] border-gray-900 bg-gray-900 shadow-xl overflow-hidden">
              <img
                src={images[i]}
                alt={item.alt}
                width="540"
                height="1169"
                loading="lazy"
                decoding="async"
                className="block w-full h-auto rounded-[1.9rem]"
              />
            </div>
            <h3 className="mt-5 text-lg font-bold text-gray-900">{item.title}</h3>
            <p className="mt-1 text-sm text-gray-600">{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default AppScreens
