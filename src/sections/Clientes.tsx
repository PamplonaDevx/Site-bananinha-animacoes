import { motion } from 'framer-motion'

const clients = [
  { name: 'Petrobrás', desc: 'Animação' },
  { name: 'Sesc', desc: 'Animação' },
  { name: 'Light', desc: 'Animação' },
  { name: 'Prefeitura Municipal da Paraíba', desc: 'Campanha Zé Gotinha' },
  { name: 'Base Aérea', desc: 'Papai Noel' },
  { name: 'PMRJ', desc: 'Animação' },
]

export default function Clientes() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-800 mb-2">
            Trabalhamos para empresas
          </h2>
          <p className="text-slate-500 font-medium text-sm sm:text-base">
            Clientes que já confiaram no Bananinha Animações
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {clients.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="px-4 py-3 sm:px-5 sm:py-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl border border-yellow-100 text-center min-w-[140px] sm:min-w-[160px]"
            >
              <p className="font-bold text-slate-800 text-xs sm:text-sm md:text-base">
                {client.name}
              </p>
              {client.desc && (
                <p className="text-[11px] sm:text-xs text-orange-600 font-medium mt-0.5">
                  {client.desc}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}