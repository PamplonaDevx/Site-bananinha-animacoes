import { motion } from 'framer-motion'

const benefits = [
  {
    title: 'Resposta rápida',
    text: 'Confirmamos disponibilidade pelo WhatsApp em poucos minutos.',
  },
  {
    title: 'Todo o Rio',
    text: 'Atendemos a capital e região metropolitana com pontualidade.',
  },
  {
    title: 'Reserve cedo',
    text: 'As melhores datas costumam encher com antecedência.',
  },
]

export default function Agenda() {
  return (
    <section id="agenda" className="py-14 sm:py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-50 via-orange-50/50 to-pink-50/30" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 bg-orange-100 text-orange-700 font-bold text-xs sm:text-sm rounded-full mb-4">
            Agenda
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black text-slate-800 mb-4">
            Consulte a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              disponibilidade
            </span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-xl mx-auto">
            As datas enchem rápido! Chame no WhatsApp e confira se o dia da sua festa ainda está livre.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 mb-8 sm:mb-12">
          {benefits.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 text-center border border-yellow-100 shadow-md"
            >
              <h3 className="font-black text-slate-800 text-base sm:text-lg mb-2">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="https://wa.me/5521998268568?text=Olá! Quero consultar a agenda do Bananinha."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 sm:px-10 py-3.5 sm:py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-sm sm:text-lg rounded-full shadow-lg shadow-orange-500/30 w-full sm:w-auto"
          >
            Consultar agenda no WhatsApp
          </a>
          <p className="mt-4 text-slate-500 text-xs sm:text-sm">
            Atendimento em todo o Rio de Janeiro
          </p>
        </motion.div>
      </div>
    </section>
  )
}