import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Contato() {
  const [form, setForm] = useState({
    nome: '',
    telefone: '',
    data: '',
    mensagem: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `Olá! Quero contratar o Bananinha Animações.%0A%0A*Nome:* ${form.nome}%0A*Telefone:* ${form.telefone}%0A*Data da festa:* ${form.data}%0A*Mensagem:* ${form.mensagem}`
    window.open(`https://wa.me/5521998268568?text=${text}`, '_blank')
  }

  return (
    <section id="contato" className="py-14 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 bg-orange-100 text-orange-700 font-bold text-xs sm:text-sm rounded-full mb-4">
              Vamos conversar
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black text-slate-800 mb-4 sm:mb-6 leading-tight">
              Pronto para tornar sua festa{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
                inesquecível
              </span>
              ?
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed">
              Preencha o formulário ou chame direto no WhatsApp. Respondemos rapidinho
              para combinar todos os detalhes da sua festa!
            </p>

            <div className="space-y-3 sm:space-y-4">
              <a
                href="https://wa.me/5521998268568"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-green-50 border border-green-200 hover:border-green-400 transition-all"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-green-500 flex items-center justify-center text-white shrink-0">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm sm:text-base">WhatsApp</p>
                  <p className="text-xs sm:text-sm text-slate-500">(21) 99826-8568</p>
                </div>
              </a>

              <div className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-yellow-50 border border-yellow-200">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-yellow-400 flex items-center justify-center text-sm font-bold text-white shrink-0">
                  RJ
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm sm:text-base">Atendimento</p>
                  <p className="text-xs sm:text-sm text-slate-500">Todo o Rio de Janeiro</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-yellow-200 shadow-xl"
          >
            <div className="space-y-4 sm:space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Nome</label>
                <input
                  type="text"
                  name="nome"
                  value={form.nome}
                  onChange={handleChange}
                  required
                  placeholder="Seu nome"
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl border-2 border-slate-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none bg-white text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">WhatsApp</label>
                <input
                  type="tel"
                  name="telefone"
                  value={form.telefone}
                  onChange={handleChange}
                  required
                  placeholder="(21) 99999-9999"
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl border-2 border-slate-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none bg-white text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Data da festa</label>
                <input
                  type="date"
                  name="data"
                  value={form.data}
                  onChange={handleChange}
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl border-2 border-slate-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none bg-white text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Mensagem</label>
                <textarea
                  name="mensagem"
                  value={form.mensagem}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Conte um pouco sobre a festa..."
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl border-2 border-slate-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none bg-white resize-none text-sm sm:text-base"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 sm:py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-sm sm:text-lg rounded-full shadow-lg shadow-orange-500/30"
              >
                Enviar pelo WhatsApp
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}