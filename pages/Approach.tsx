import React from 'react';

const Approach: React.FC = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-white">
      {/* Introduction */}
      <div className="max-w-4xl mx-auto px-6 mb-16">
        <h1 className="font-alte text-4xl md:text-5xl text-brand-brown mb-8 text-center">Abordagem Histórico-Cultural</h1>
        
        <div className="space-y-6 font-typewriter text-lg text-brand-brown/80 leading-relaxed text-center md:text-left bg-brand-cream/40 p-8 md:p-12 rounded-[40px] border border-brand-brown/5">
          <p className="font-bold text-brand-orange">Eu trabalho com a abordagem Histórico-Cultural.</p>
          
          <p>
            Nessa linha, compreendemos que nossas emoções, nosso comportamento e nossos pensamentos são fruto das relações sociais e das nossas experiências de aprendizagem, o que significa que nós podemos aprender a ser mais saudáveis também!
          </p>
          
          <p>
            Assim, o meu objetivo vai ser te ajudar a criar os recursos necessários para enfrentar os problemas que você está enfrentando hoje.
          </p>
        </div>
      </div>

      {/* Core Concepts */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {[
          {
            title: "Social",
            desc: "Nossas funções psicológicas superiores (pensamento, linguagem, memória) se originam nas relações interpessoais.",
            color: "bg-brand-orange"
          },
          {
            title: "Histórico",
            desc: "Somos seres históricos. Carregamos as marcas do nosso tempo e podemos transformar nossa própria história através da consciência.",
            color: "bg-brand-brown"
          },
          {
            title: "Cultural",
            desc: "A cultura nos molda e nos fornece as ferramentas simbólicas (como a linguagem) para interagir com o mundo.",
            color: "bg-brand-pink"
          }
        ].map((card, index) => (
          <div 
            key={index} 
            className="group relative overflow-hidden rounded-[40px] min-h-[320px] md:min-h-[380px] flex items-end p-8 md:p-10 transition-all duration-500 hover:-translate-y-3 cursor-default shadow-xl hover:shadow-2xl"
          >
            {/* Background Color */}
            <div className={`absolute inset-0 ${card.color} opacity-95 transition-opacity group-hover:opacity-100`}></div>
            
            {/* Texture Overlay */}
            <div className="absolute inset-0 bg-paper-texture opacity-20 mix-blend-overlay"></div>
            
            {/* Content */}
            <div className="relative z-10 text-brand-cream w-full">
              <span className="block font-typewriter text-xs uppercase tracking-[0.2em] opacity-70 mb-2">Conceito</span>
              <h3 className="font-alte text-3xl md:text-4xl mb-4 border-b border-white/20 pb-2 inline-block w-full">{card.title}</h3>
              <p className="font-typewriter text-sm md:text-base leading-relaxed opacity-90">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Vygotsky Section */}
      <div className="bg-brand-cream py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <div className="relative">
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-brand-yellow rounded-full blur-2xl opacity-40"></div>
              <h2 className="font-alte text-4xl md:text-5xl text-brand-brown mb-8">Por que essa abordagem?</h2>
              <div className="space-y-6 font-typewriter text-brand-brown/80 leading-relaxed text-lg">
                <p>
                  Diferente de visões que culpam exclusivamente o indivíduo por seu sofrimento, a Psicologia Histórico-Cultural nos convida a olhar para o todo.
                </p>
                <p>
                  Lev Vygotsky, principal expoente dessa teoria, nos ensinou que o desenvolvimento humano acontece primeiro nas relações com o outro e depois se torna parte de nós. Isso significa que a terapia é um poderoso instrumento para ressignificar vivências e potencializar novas formas de ser.
                </p>
              </div>
           </div>
           
           <div className="bg-white p-10 md:p-14 rounded-tl-[80px] rounded-br-[80px] shadow-2xl border border-brand-brown/5 relative">
              <div className="absolute top-8 right-12 text-brand-orange opacity-10">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H12.017V21H14.017ZM5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H7.017C6.46472 8 6.017 8.44772 6.017 9V12C6.017 12.5523 5.56929 13 5.017 13H3.017V21H5.017Z"/></svg>
              </div>
              <h3 className="font-alte text-2xl text-brand-orange mb-8 relative z-10">Na prática clínica:</h3>
              <ul className="space-y-6 font-typewriter text-brand-brown">
                <li className="flex gap-4 items-start">
                  <span className="w-2 h-2 rounded-full bg-brand-pink mt-2 flex-shrink-0"></span>
                  <span>Consideramos seu <strong>contexto real</strong>: família, trabalho e relações sociais.</span>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="w-2 h-2 rounded-full bg-brand-pink mt-2 flex-shrink-0"></span>
                  <span>Trabalhamos para ampliar sua <strong>autonomia</strong> e consciência crítica.</span>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="w-2 h-2 rounded-full bg-brand-pink mt-2 flex-shrink-0"></span>
                  <span>Entendemos a crise como uma <strong>possibilidade de movimento</strong> e mudança.</span>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="w-2 h-2 rounded-full bg-brand-pink mt-2 flex-shrink-0"></span>
                  <span>Acolhimento afetivo como solo fértil para o <strong>desenvolvimento psíquico</strong>.</span>
                </li>
              </ul>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Approach;