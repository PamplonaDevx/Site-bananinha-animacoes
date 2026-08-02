# 🤡 Bananinha Animações — Landing Page

> Site institucional desenvolvido para um cliente real do ramo de animação de festas infantis no Rio de Janeiro, substituindo um site antigo com problemas de responsividade e visual desatualizado por uma experiência moderna, animada e mobile-first.

**🔗 Demo ao vivo:** [site-bananinha-animacoes-wsan.vercel.app](https://site-bananinha-animacoes-wsan.vercel.app/)
**📸 Instagram do cliente:** [@bananinhaanimacoes](https://instagram.com/bananinhaanimacoes)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white)
![Deploy](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

---

## 📌 Sobre o projeto

Este é um projeto **real, encomendado por um cliente pagante** (não um tutorial ou clone) — o Palhaço Bananinha, buffet/animador de festas infantis no Rio de Janeiro. O cliente já possuía um site, mas desatualizado, com problemas de responsividade e um visual que não refletia a qualidade do serviço.

O objetivo do projeto foi reconstruir o site do zero com:

- **Identidade visual moderna e chamativa**, com fotos reais do palhaço (em vez de ícones cartoon genéricos), reforçando a proposta de personagens vivos e realistas;
- **Animações fluidas** para transmitir a energia e a alegria de uma festa infantil;
- **Responsividade completa**, corrigindo o principal problema do site anterior;
- **Foco em conversão**, apresentando de forma clara os pacotes de animação e valores, facilitando o contato do cliente final com o buffet.

Este projeto integra meu portfólio como desenvolvedor e teve como critério de sucesso não apenas "funcionar", mas **atender a necessidade real de um negócio local**, algo que considero mais representativo da minha capacidade técnica do que projetos apenas de estudo.

---

## ✨ Funcionalidades

- 🎪 **Hero animado** de abertura, com apresentação imediata da proposta de valor do buffet;
- 💰 **Seção de pacotes de animação**, com preços e o que está incluso em cada plano;
- 🎭 **Tabela de personagens avulsos** disponíveis para contratação;
- 📱 **Design 100% responsivo**, testado em mobile, tablet e desktop;
- 🎬 **Micro-interações e transições animadas** com Framer Motion, aplicadas de forma consistente pela página;
- 🔍 **SEO e Open Graph configurados** (meta tags de título, descrição e imagem de compartilhamento), para que o link do site tenha uma prévia de qualidade ao ser compartilhado no WhatsApp/redes sociais;
- 📞 **Chamada para ação direcionada ao contato/orçamento** do buffet.

---

## 🛠️ Tecnologias utilizadas

| Categoria | Tecnologia |
|---|---|
| Linguagem | TypeScript |
| Biblioteca UI | React 19 |
| Build tool | Vite 8 |
| Estilização | Tailwind CSS 4 |
| Animações | Framer Motion |
| Lint | Oxlint |
| Deploy | Vercel |

### Por que essas escolhas?

- **Vite** foi escolhido pela velocidade de desenvolvimento (HMR quase instantâneo), essencial em um projeto com muito ajuste fino de UI/animação junto ao cliente;
- **TypeScript** garante tipagem estática, reduzindo bugs em tempo de desenvolvimento e deixando o código mais fácil de manter e evoluir (por exemplo, ao adicionar o painel administrativo futuramente);
- **Tailwind CSS** permitiu construir uma interface consistente e responsiva rapidamente, sem sacrificar a possibilidade de customização de um design não genérico;
- **Framer Motion** foi a escolha para as animações por oferecer uma API declarativa que se integra bem ao modelo de componentes do React, mantendo o código de animação legível.

---

## 📁 Estrutura do projeto

```
Site-bananinha-animacoes/
├── public/          # Assets estáticos (imagens, favicon, og-cover, etc.)
├── src/             # Código-fonte da aplicação (componentes, estilos, lógica)
├── index.html        # Ponto de entrada da aplicação
├── vite.config.ts     # Configuração do Vite
├── tsconfig*.json     # Configuração do TypeScript
├── .oxlintrc.json     # Regras de lint
└── package.json
```

---

## 🚀 Como rodar o projeto localmente

```bash
# Clone o repositório
git clone https://github.com/PamplonaDevx/Site-bananinha-animacoes.git

# Acesse a pasta do projeto
cd Site-bananinha-animacoes

# Instale as dependências
npm install

# Rode em ambiente de desenvolvimento
npm run dev

# Gere o build de produção
npm run build

# Visualize o build de produção localmente
npm run preview
```

---

## 🗺️ Roadmap

Próximas evoluções planejadas para o projeto:

- [ ] Painel administrativo para o cliente gerenciar agenda e locais das festas sem depender do desenvolvedor;
- [ ] Elementos 3D na seção de abertura (animais/personagens);
- [ ] Integração direta com WhatsApp Business API para orçamentos;
- [ ] Testes automatizados de componentes.

---

## 🎓 Contexto de aprendizado

Este projeto foi desenvolvido durante meus estudos em Análise e Desenvolvimento de Sistemas, como parte da construção do meu portfólio prático. Ele me permitiu treinar, em um cenário com prazo e cliente reais:

- Tradução de necessidades de negócio (visual desatualizado, baixa responsividade, falta de clareza nos preços) em requisitos técnicos;
- Organização de um projeto React + TypeScript do zero, com foco em performance e manutenibilidade;
- Aplicação prática de animações e responsividade em um produto voltado a usuário final, não apenas a outros desenvolvedores.

---

## 👤 Autor

Desenvolvido por **[Bernardo Pamplona]**
📎 LinkedIn: [www.linkedin.com/in/pamplonadev]
💻 GitHub: [@PamplonaDevx](https://github.com/PamplonaDevx)

---

<p align="center">Feito com 🍌 e muito café.</p>
