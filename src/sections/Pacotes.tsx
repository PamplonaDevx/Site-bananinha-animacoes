import { motion } from 'framer-motion'

const packages = [
  {
    name: 'Pacote 01',
    subtitle: 'Animação Completa',
    price: '850',
    medal: '🥉',
    gradient: 'from-amber-500 to-orange-600',
    bg: 'from-amber-50 to-orange-50',
    border: 'border-amber-300',
    features: [
      'Brincadeiras educativas',
      'Pintura artística infantil',
      'Escultura de bolas',
      'Roupa de chocolate',
      'Camarim para fotos',
      'Animação com adultos',
      'Brindes para as crianças',
      'Chuva de prata',
    ],
  },
  {
    name: 'Pacote 02',
    subtitle: 'Animação + Som e DJ',
    price: '1.200',
    medal: '🥈',
    gradient: 'from-slate-400 to-slate-600',
    bg: 'from-slate-50 to-gray-100',
    border: 'border-slate-300',
    features: [
      'Tudo do Pacote 01',
      'Chuva de prata no parabéns',
      '2 caixas de som JBL',
      'DJ profissional',
      'Playlist eclética (à escolha)',
    ],
  },
  {
    name: 'Pacote 03',
    subtitle: 'Animação + Som + Cenário',
    price: '1.490',
    medal: '🥇',
    gradient: 'from-yellow-400 to-amber-500',
    bg: 'from-yellow-50 to-amber-50',
    border: 'border-yellow-400',
    features: [
      'Tudo do Pacote 02',
      'Painel de LED',
      'Iluminação especial',
      'Máquina de fumaça',
      'Pista de dança',
      'Microfone',
    ],
  },
]

export default function Pacotes() {
  return (
    <section id="pacotes" className="py-14 sm:py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-50 via-orange-50/50 to-pink-50/30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 bg-orange-100 text-orange-700 font-bold text-xs sm:text-sm rounded-full mb-4">
            Orçamento
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black text-slate-800 mb-4">
            Nossos{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              Pacotes
            </span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-600">
            Escolha a opção ideal para sua festa. Personagens e detalhes podem ser combinados no orçamento.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 border-2 ${pkg.border} bg-gradient-to-br ${pkg.bg} shadow-lg flex flex-col`}
            >
              <div className="text-center mb-5">
                <span className="text-3xl sm:text-4xl mb-2 block">{pkg.medal}</span>
                <div className={`inline-block px-4 py-1.5 rounded-full bg-gradient-to-r ${pkg.gradient} text-white font-bold text-sm shadow-md mb-2`}>
                  {pkg.name}
                </div>
                <p className="text-slate-600 font-semibold text-sm mb-3">{pkg.subtitle}</p>
                <p className="text-3xl sm:text-4xl font-black text-slate-800">
                  R$ {pkg.price}
                </p>
              </div>

              <ul className="space-y-2.5 mb-6 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-slate-700">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold mt-0.5">
                      ✓
                    </span>
                    <span className="text-sm font-medium leading-snug">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/5521998268568?text=Olá! Tenho interesse no ${pkg.name} - ${pkg.subtitle}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center py-3 rounded-full font-bold bg-white border-2 border-slate-200 text-slate-700 hover:border-orange-400 hover:bg-orange-50 transition-all text-sm sm:text-base"
              >
                Solicitar este pacote
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 sm:mt-14 max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-yellow-100 shadow-md p-5 sm:p-8">
            <h3 className="text-lg sm:text-xl font-black text-slate-800 mb-4 text-center">
              Personagens vivos
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { qtd: '1', valor: '500' },
                { qtd: '2', valor: '900' },
                { qtd: '3', valor: '1.200' },
                { qtd: '4', valor: '1.400' },
              ].map((item) => (
                <div
                  key={item.qtd}
                  className="text-center rounded-xl bg-yellow-50 border border-yellow-100 px-3 py-3"
                >
                  <p className="text-xs text-slate-500 font-medium mb-1">
                    {item.qtd === '1' ? '1 personagem' : `${item.qtd} personagens`}
                  </p>
                  <p className="font-black text-slate-800 text-sm sm:text-base">
                    R$ {item.valor}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm text-slate-600 text-center sm:text-left">
              <p>
                <span className="font-bold text-slate-800">Permanência:</span> o tempo de permanência do personagem é de até 2 horas consecutivas, incluindo apresentação musical.
              </p>
              <p>
                <span className="font-bold text-slate-800">Deslocamento:</span> taxa já inclusa.
              </p>
              <p>
                <span className="font-bold text-slate-800">Pagamento:</span> R$ 200 de reserva via Pix e o restante no dia do evento (espécie, Pix ou cartão).
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}