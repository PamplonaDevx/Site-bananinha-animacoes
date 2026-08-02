import { motion } from 'framer-motion'

const cards = [
  {
    title: 'História',
    text: 'Rogério deu vida ao Palhaço Bananinha quando tinha 8 anos de idade. Aos 9 anos, na festa de São Sebastião em Cruz das Armas, João Pessoa, começou a apresentar-se profissionalmente.',
    bg: 'from-yellow-50 to-orange-50',
    border: 'border-yellow-100',
  },
  {
    title: 'Personalidade',
    text: 'O Palhaço Bananinha tem como maior realização fazer as pessoas sorrirem. Sempre foi extrovertido e desde pequeno gosta de fazer suas palhaçadas. Depois do primeiro convite, recebeu vários outros e passou a se apresentar em clubes e cidades do interior da Paraíba, como Solânea e Bananeiras. Também atuou em campanhas de vacinação infantil. Morou um tempo em Israel, mas as saudades o trouxeram de volta ao Rio de Janeiro.',
    bg: 'from-orange-50 to-pink-50',
    border: 'border-orange-100',
  },
  {
    title: 'Objetivo',
    text: 'O Bananinha não faz apenas as crianças sorrirem, mas também os adultos, que na hora da apresentação tornam-se crianças outra vez. No Rio, atuou em shows no Largo da Carioca, como Papai Noel, no Aniversário do Cristo Redentor, na Petrobrás, em creches e associações de bairros — inclusive chegando de helicóptero em São João de Meriti. Hoje tem centenas de clientes no Rio e no Brasil, fazendo seu trabalho com dedicação, satisfação e amor.',
    bg: 'from-pink-50 to-yellow-50',
    border: 'border-pink-100',
  },
]

export default function Sobre() {
  return (
    <section id="sobre" className="py-14 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 bg-yellow-100 text-yellow-800 font-bold text-xs sm:text-sm rounded-full mb-4">
            Conheça o artista
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black text-slate-800 mb-3">
            A história do{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">
              Bananinha
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className={`bg-gradient-to-br ${card.bg} rounded-2xl sm:rounded-3xl p-5 sm:p-7 border ${card.border} shadow-sm`}
            >
              <h3 className="text-lg sm:text-xl font-black text-slate-800 mb-3">{card.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}