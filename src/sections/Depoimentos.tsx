import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Ana Paula',
    role: 'Mãe do Lucas',
    text: 'O Bananinha transformou a festa do meu filho! Todos se divertiram muito. Super recomendo, profissional e carismático.',
    color: 'from-yellow-400 to-orange-400',
  },
  {
    name: 'Carlos Eduardo',
    role: 'Pai da Sofia',
    text: 'Contratei para o aniversário de 6 anos e foi um sucesso. Pontual, animado e interage com todo mundo. Vale cada centavo!',
    color: 'from-orange-400 to-red-400',
  },
  {
    name: 'Juliana Mendes',
    role: 'Mãe do Pedro',
    text: 'Além de animar as crianças, conquistou os adultos também. Saiu todo mundo feliz. Já indico para as amigas!',
    color: 'from-pink-400 to-rose-400',
  },
]

export default function Depoimentos() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-white via-yellow-50/40 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-4 py-1.5 bg-yellow-100 text-yellow-800 font-bold text-sm rounded-full mb-5">
            Depoimentos
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 mb-4">
            O que dizem sobre o{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              Bananinha
            </span>
          </h2>
          <p className="text-slate-600 text-lg">
            Histórias reais de festas que ficaram na memória
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl p-7 border border-slate-100 shadow-lg hover:shadow-xl transition-all relative"
            >
              {/* Aspas decorativas */}
              <div className="absolute top-5 right-6 text-5xl text-yellow-200 font-serif leading-none select-none">
                ”
              </div>

              {/* Estrelas */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, idx) => (
                  <span key={idx} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>

              <p className="text-slate-600 leading-relaxed mb-6 text-sm sm:text-base">
                “{item.text}”
              </p>

              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                  {item.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">{item.name}</p>
                  <p className="text-slate-400 text-xs">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}