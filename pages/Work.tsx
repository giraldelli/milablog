import React, { useState } from 'react';
import { Briefcase, Heart, GraduationCap, ChevronRight, Image as ImageIcon, Globe, Mic, Newspaper } from 'lucide-react';

const OptimizedGalleryImage: React.FC<{ url: string; title: string; color: string }> = ({ url, title, color }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Placeholder Background while loading */}
      {!loaded && (
        <div className={`absolute inset-0 ${color} opacity-20 animate-pulse`} />
      )}
      <img 
        src={url} 
        alt={title} 
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-1000 ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'} group-hover:scale-110`}
      />
    </div>
  );
};

const Work: React.FC = () => {
  const galleryItems = [
    {
      url: "https://i.imgur.com/mQzFezK.jpeg",
      title: "Encontros Formativos",
      color: "bg-brand-orange"
    },
    {
      url: "https://i.imgur.com/qWP4NPY.jpeg",
      title: "Espaços de Escuta",
      color: "bg-brand-pink"
    },
    {
      url: "https://i.imgur.com/tYPmP85.jpeg",
      title: "Práticas Coletivas",
      color: "bg-brand-yellow"
    },
    {
      url: "https://i.imgur.com/40DzYwq.jpeg",
      title: "Territórios",
      color: "bg-brand-brown"
    },
    {
      url: "https://i.imgur.com/YSm3aSq.jpeg",
      title: "Mediação Cultural",
      color: "bg-brand-orange"
    }
  ];

  const statesOfOperation = [
    { name: "Mato Grosso", color: "bg-brand-orange" },
    { name: "São Paulo", color: "bg-brand-pink" },
    { name: "Santa Catarina", color: "bg-brand-yellow" }
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen bg-brand-cream/30">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-24">
          <span className="font-typewriter text-brand-orange uppercase tracking-widest text-sm mb-4 block">Serviços & Atuação</span>
          <h1 className="font-alte text-4xl md:text-6xl text-brand-brown mb-6">Trabalho e Aspirações</h1>
          <div className="w-24 h-1 bg-brand-orange mx-auto rounded-full"></div>
        </div>

        {/* Section 1: Consultoria */}
        <section className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/10 text-brand-orange font-alte text-sm mb-4">
              <Briefcase size={18} />
              <span>Institucional</span>
            </div>
            <h2 className="font-alte text-3xl md:text-4xl text-brand-brown leading-tight">
              Consultoria e desenvolvimento de projetos educacionais e sociais
            </h2>
            <p className="font-typewriter text-brand-brown/80 leading-relaxed text-lg">
              Elaboração e acompanhamento de ações personalizadas junto a instituições, fundamentadas em uma compreensão ampliada das práticas sociais, construídas nas relações, nos contextos e nos territórios. 
            </p>
            <p className="font-typewriter text-brand-brown/70 leading-relaxed">
              O trabalho é orientado pelo compromisso com o cuidado, a escuta e a equidade, visando à produção de impactos sociais positivos e sustentáveis.
            </p>
            <div className="pt-4">
              <a href="https://wa.me/5565992247242" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-alte text-brand-orange hover:gap-4 transition-all duration-300 group">
                Solicitar consultoria <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative h-[400px] lg:h-[500px]">
            <div className="absolute inset-0 bg-brand-orange/5 organic-shape -rotate-6 scale-110"></div>
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" 
              alt="Consultoria institucional" 
              loading="lazy"
              className="relative z-10 w-full h-full object-cover rounded-[60px] shadow-2xl"
            />
          </div>
        </section>

        {/* Section 2: Capacitação */}
        <section className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] lg:h-[500px]">
            <div className="absolute inset-0 bg-brand-brown/5 organic-shape-2 rotate-12 scale-110"></div>
            <img 
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800" 
              alt="Capacitação e palestras" 
              loading="lazy"
              className="relative z-10 w-full h-full object-cover rounded-[60px] shadow-2xl"
            />
          </div>
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-brown/10 text-brand-brown font-alte text-sm mb-4">
              <GraduationCap size={18} />
              <span>Educação</span>
            </div>
            <h2 className="font-alte text-3xl md:text-4xl text-brand-brown leading-tight">
              Capacitação de equipe e palestra
            </h2>
            <p className="font-typewriter text-brand-brown/80 leading-relaxed text-lg">
              Formações e encontros voltados ao aprimoramento de competências, ao fortalecimento do trabalho em equipe e à ampliação de conhecimentos em temas socioemocionais, relacionais e educacionais.
            </p>
            <p className="font-typewriter text-brand-brown/70 leading-relaxed">
              Encontros que promovem a reflexão crítica e a construção coletiva de saberes aplicados ao cotidiano institucional.
            </p>
            <div className="pt-4">
              <a href="https://wa.me/5565992247242" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-alte text-brand-brown hover:gap-4 transition-all duration-300 group">
                Agendar palestra <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </section>

        {/* Section 3: Acompanhamento */}
        <section className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-pink/10 text-brand-pink font-alte text-sm mb-4">
              <Heart size={18} />
              <span>Clínica no Território</span>
            </div>
            <h2 className="font-alte text-3xl md:text-4xl text-brand-brown leading-tight">
              Acompanhamento psicológico
            </h2>
            <p className="font-typewriter text-brand-brown/80 leading-relaxed text-lg">
              Prática de cuidado especializado que acontece no cotidiano, nos territórios que a pessoa habita e nas experiências da vida real. 
            </p>
            <p className="font-typewriter text-brand-brown/70 leading-relaxed">
              Meu trabalho se constrói no encontro, respeitando o tempo, os limites e as possibilidades de cada sujeito, reconhecendo que os processos terapêuticos não se dão apenas no espaço do consultório. No AT, caminhar junto é sustentar presença, vínculo e escuta, favorecendo a ampliação da autonomia, do pertencimento e de novos modos de existir no mundo.
            </p>
            <div className="pt-4">
              <a href="https://wa.me/5565992247242" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-alte text-brand-pink hover:gap-4 transition-all duration-300 group">
                Saber mais sobre AT <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative h-[400px] lg:h-[500px]">
            <div className="absolute inset-0 bg-brand-pink/5 organic-shape rotate-3 scale-110"></div>
            <img 
              src="https://soupetropolis.com/wp-content/uploads/2021/10/atendimento-psicologico.jpg" 
              alt="Acompanhamento terapêutico e cuidado no cotidiano" 
              loading="lazy"
              className="relative z-10 w-full h-full object-cover rounded-[60px] shadow-2xl"
            />
          </div>
        </section>

        {/* Online Presence Section */}
        <section className="mb-40">
          <div className="bg-brand-beige/20 border border-brand-brown/5 rounded-[60px] p-8 md:p-20 overflow-hidden relative text-center">
             <div className="max-w-4xl mx-auto space-y-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/10 text-brand-orange font-alte text-sm mb-4">
                  <Globe size={18} />
                  <span>Conexão Digital</span>
                </div>
                
                <h2 className="font-alte text-3xl md:text-5xl text-brand-brown leading-tight">
                  Terapia Online: Encontros que superam fronteiras
                </h2>
                
                <p className="font-typewriter text-brand-brown/80 text-xl leading-relaxed">
                  A tecnologia como ferramenta de mediação permite que o cuidado aconteça onde você estiver. Atendo pessoas em diversos municípios, levando a escuta ativa para além das barreiras geográficas.
                </p>

                <div className="space-y-6 pt-6">
                  <p className="font-typewriter font-bold text-brand-brown text-lg uppercase tracking-widest">
                    Estados com atuação frequente:
                  </p>
                  <div className="flex flex-wrap justify-center gap-6">
                    {statesOfOperation.map((state, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-sm border border-brand-brown/5">
                        <span className={`w-3 h-3 rounded-full ${state.color} animate-pulse`}></span>
                        <span className="font-alte text-brand-brown font-medium">{state.name}</span>
                      </div>
                    ))}
                    <div className="flex items-center gap-3 bg-brand-brown/5 px-6 py-3 rounded-full border border-brand-brown/10">
                      <span className="font-typewriter text-brand-brown/60 text-sm italic">Atendimento para todo o Brasil</span>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </section>

        {/* Symmetric & Aligned Gallery Section */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-yellow/10 text-brand-yellow font-alte text-sm mb-4">
              <ImageIcon size={18} />
              <span>Galeria de Vivências</span>
            </div>
            <h2 className="font-alte text-3xl md:text-5xl text-brand-brown mb-6">Registros de Encontros e Práticas</h2>
            <p className="font-typewriter text-brand-brown/70 max-w-2xl mx-auto text-lg">
              Fragmentos que ilustram o caminhar ético, técnico e afetivo nas diversas frentes de atuação.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-[40px] shadow-lg transition-all duration-700 hover:shadow-2xl aspect-[4/5] md:aspect-square lg:aspect-[4/5]"
              >
                {/* Optimized Gallery Image */}
                <OptimizedGalleryImage url={item.url} title={item.title} color={item.color} />
                
                {/* Overlay on Hover */}
                <div className={`absolute inset-0 ${item.color} opacity-0 group-hover:opacity-40 transition-opacity duration-500`}></div>
                
                {/* Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <span className="font-typewriter text-white/70 text-xs uppercase tracking-widest block mb-2">Registro</span>
                  <h3 className="font-alte text-white text-2xl">{item.title}</h3>
                </div>

                {/* Texture Overlay Always present */}
                <div className="absolute inset-0 bg-paper-texture opacity-5 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </section>

        {/* New Section: Projetos em construção */}
        <section className="mb-32 bg-brand-orange/5 rounded-[60px] p-8 md:p-16 border border-brand-orange/10 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
          
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/10 text-brand-orange font-alte text-sm mb-4">
                <Mic size={18} />
                <span>Podcast</span>
              </div>
              <h2 className="font-alte text-4xl md:text-5xl text-brand-brown mb-6">Projetos em construção</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 space-y-8">
                <h3 className="font-alte text-3xl text-brand-orange">PODCAST - Dá pra falar sobre isso?</h3>
                <div className="space-y-6 font-typewriter text-brand-brown/80 leading-relaxed text-lg">
                  <p>
                    Um espaço criado para compartilhar conhecimento e promover reflexões sobre a vida e sociedade. Uma das minhas preocupações, é levar discussões sérias e éticas sobre assuntos que estão no cotidiano das pessoas. 
                  </p>
                  <p>
                    Através do podcast, consigo estar próxima das pessoas que se interessam pelo meu trabalho e permitir que novas pessoas possam me conhecer.
                  </p>
                </div>
                <div className="pt-4">
                  <a 
                    href="https://open.spotify.com/show/0pJwNriwntzcjLBokC0etI?si=d8eb9f89d7064ff3&nd=1&dlsi=cfc64e3ea66f4a57" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-brand-brown text-brand-cream px-8 py-4 rounded-full font-alte hover:bg-brand-orange transition-all duration-300 shadow-md hover:shadow-xl group"
                  >
                    Ouvir no Spotify
                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

              <div className="order-1 lg:order-2 flex justify-center">
                <a 
                  href="https://open.spotify.com/show/0pJwNriwntzcjLBokC0etI?si=d8eb9f89d7064ff3&nd=1&dlsi=cfc64e3ea66f4a57" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="relative group transition-transform duration-500 hover:scale-105"
                >
                  <div className="absolute inset-0 bg-brand-orange/20 organic-shape rotate-6 scale-110 group-hover:rotate-12 transition-transform"></div>
                  <img 
                    src="https://i.imgur.com/ep9vzTz.png" 
                    alt="PODCAST - Dá pra falar sobre isso?" 
                    className="relative z-10 w-full max-w-[400px] aspect-square object-cover rounded-[40px] shadow-2xl animate-soft-float"
                  />
                  <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-brand-orange text-white p-4 rounded-full shadow-lg">
                      <Mic size={32} />
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* New Section: Na mídia ou produção pública */}
        <section className="mb-40">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-pink/10 text-brand-pink font-alte text-sm mb-4">
              <Newspaper size={18} />
              <span>Participação Pública</span>
            </div>
            <h2 className="font-alte text-4xl md:text-5xl text-brand-brown mb-6">Na mídia ou produção ou participação pública</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-[50px] p-10 md:p-16 shadow-xl border border-brand-brown/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-pink/5 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150"></div>
              
              <div className="space-y-8 relative z-10">
                <h3 className="font-alte text-2xl md:text-3xl text-brand-brown leading-tight border-l-4 border-brand-pink pl-6">
                  Violência nas escolas de MT chamaram atenção em 2025; psicóloga analisa fenômeno
                </h3>
                
                <p className="font-typewriter text-brand-brown/80 text-lg leading-relaxed">
                  Ao longo da minha atuação, contribuí com o debate público por meio da mídia. Em 2025, participei como psicóloga convidada da matéria “Violência nas escolas de MT chamaram atenção em 2025”, publicada pelo MídiaJur, analisando o fenômeno a partir de uma perspectiva psicossocial.
                </p>

                <div className="pt-4">
                  <a 
                    href="https://www.midiajur.com.br/geral/violencia-nas-escolas-de-mt-chamaram-atencao-em-2025-psicologa-analisa-fenomeno/76943" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex flex-col gap-2 group"
                  >
                    <span className="font-alte text-brand-pink text-xl flex items-center gap-2 group-hover:gap-4 transition-all">
                      Leia a matéria completa <ChevronRight size={24} />
                    </span>
                    <span className="font-typewriter text-brand-brown/50 text-sm italic">
                      Violência nas escolas de MT chamaram atenção em 2025; psicóloga analisa fenômeno | Midia Jur
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision / Final Quote Section */}
        <div className="bg-brand-brown text-brand-cream rounded-[60px] p-10 md:p-16 relative overflow-hidden shadow-2xl">
           <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/20 rounded-full blur-[100px] -ml-48 -mb-48"></div>
           <div className="absolute top-0 right-0 w-96 h-96 bg-brand-pink/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
           
           <div className="max-w-3xl mx-auto text-center relative z-10">
              <h2 className="font-alte text-3xl md:text-4xl mb-8">Uma Psicologia Comprometida</h2>
              <p className="font-typewriter text-lg md:text-xl italic leading-relaxed mb-10 text-brand-beige">
                "O que a criança pode fazer hoje com o auxílio dos outros, poderá fazer amanhã por si só."
              </p>
              <div className="w-16 h-1 bg-brand-orange mx-auto rounded-full mb-4"></div>
              <span className="font-typewriter text-brand-orange uppercase tracking-[0.3em] text-sm">— Lev Vygotsky</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Work;