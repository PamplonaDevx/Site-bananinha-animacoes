import { motion } from 'framer-motion'

// Troque os imports pelos arquivos reais das suas fotos
import timaoPumba from '../assets/Personagens/Timao-pumba.png'
import sonic from '../assets/personagens/Sonic.png'
import patrulha from '../assets/personagens/Patrulha-canina.png'
import mario from '../assets/personagens/Mario.png'
import buzz from '../assets/personagens/buzz.png'
import divertidamente from '../assets/personagens/Divertidamente .png'
import bita from '../assets/personagens/Bita.png'
import stitch from '../assets/personagens/Stitch.png'
import marchaUrso from '../assets/personagens/Marcha-urso.png'

const themes = [
  { name: 'Timão e Pumba', image: timaoPumba, position: 'center' },
  { name: 'Sonic', image: sonic, position: 'center' },
  { name: 'Patrulha Canina', image: patrulha, position: 'center' },
  { name: 'Mario', image: mario, position: 'center' },
  { name: 'Buzz Lightyear', image: buzz, position: 'top' },      // prioriza o rosto
  { name: 'Divertida Mente', image: divertidamente, position: 'center' },
  { name: 'Mundo Bita', image: bita, position: 'top' },          // prioriza o chapéu/rosto
  { name: 'Stitch', image: stitch, position: 'center' },
  { name: 'Marcha e o Urso', image: marchaUrso, position: 'center' },
]

export default function Personagens() {
  return (
    <section id="personagens" className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-yellow-100 text-yellow-800 font-bold text-sm rounded-full mb-5">
            Personagens
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 mb-4">
            Temas que fazem a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              festa acontecer
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Personagens vivos para encantar a criançada. Consulte a disponibilidade do tema da sua festa.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-5">
          {themes.map((theme, i) => (
            <motion.div
              key={theme.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all bg-slate-50"
            >
              <div className="aspect-square overflow-hidden">
                <img
  src={theme.image}
  alt={theme.name}
  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
    theme.position === 'top'
      ? 'object-top'
      : theme.position === 'bottom'
      ? 'object-bottom'
      : 'object-center'
  }`}
  loading="lazy"
/>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                <p className="text-white font-bold text-sm sm:text-base text-center">
                  {theme.name}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10 sm:mt-12"
        >
          <p className="text-slate-500 text-sm sm:text-base mb-4">
            E muitos outros personagens disponíveis sob consulta.
          </p>
          <a
            href="https://wa.me/5521998268568?text=Olá! Quero consultar os personagens disponíveis para minha festa."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-7 py-3.5 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-full shadow-lg shadow-orange-500/30"
          >
            Consultar personagens
          </a>
        </motion.div>
      </div>
    </section>
  )
}