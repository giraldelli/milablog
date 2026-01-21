import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Background Decorative Elements */}
        <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-10 left-[-10%] w-[600px] h-[600px] bg-brand-yellow/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-8 animate-fade-in text-center md:text-left order-2 md:order-1">
             <div className="inline-block px-4 py-1 rounded-full border border-brand-brown/30 font-typewriter text-sm text-brand-brown/80 mb-2">
              Acolhimento & Transformação
            </div>
            <h1 className="font-alte text-5xl md:text-7xl text-brand-brown leading-tight">
              Psicologia para <br />
              <span className="text-brand-orange italic">ser</span> e <span className="text-brand-pink italic">pertencer</span>.
            </h1>
            <p className="font-typewriter text-lg text-brand-brown/80 leading-relaxed max-w-xl mx-auto md:mx-0">
              Sou cuiabana, latino-americana, e acredito na transformação pela via do diálogo, a partir de uma perspectiva comunitária e criativa. Entendo que, na minha atuação profissional, independentemente do contexto, meu trabalho se orienta pela promoção do desenvolvimento ao longo da vida, da infância à velhice, junto a pessoas, grupos e instituições.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <Link 
                to="/sobre" 
                className="px-8 py-4 bg-brand-brown text-brand-cream rounded-tr-3xl rounded-bl-3xl font-alte text-lg hover:bg-brand-orange transition-colors duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
              >
                Conheça meu trabalho
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/abordagem" 
                className="px-8 py-4 border border-brand-brown text-brand-brown rounded-tl-3xl rounded-br-3xl font-alte text-lg hover:bg-brand-brown/5 transition-colors duration-300 flex items-center justify-center"
              >
                Minha Abordagem
              </Link>
            </div>
          </div>

          {/* Hero Image/Graphic */}
          <div className="relative order-1 md:order-2 flex flex-col items-center">
             <div className="relative w-80 h-96 md:w-[450px] md:h-[550px]">
                {/* Abstract organic shape behind image */}
                <div className="absolute inset-0 bg-brand-yellow/20 organic-shape rotate-6"></div>
                <div className="absolute inset-4 bg-brand-pink/10 organic-shape-2 -rotate-3"></div>
                
                {/* Placeholder for Camila's Photo - Using a conceptual illustration placeholder */}
                <div className="absolute inset-8 overflow-hidden rounded-[50px] shadow-2xl bg-white/50 backdrop-blur-sm flex items-center justify-center border-4 border-white">
                   <img 
                    src="https://i.imgur.com/5ybx2jh.jpeg" 
                    alt="Espaço de atendimento acolhedor" 
                    className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                   />
                </div>
             </div>
             
             {/* Vygotsky Quote */}
             <div className="mt-8 max-w-xs text-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <p className="font-typewriter text-xs text-brand-brown/70 italic leading-relaxed">
                  "A aprendizagem é mais do que a aquisição de capacidade para pensar; é a aquisição de muitas capacidades especializadas para pensar sobre uma variedade de coisas."
                </p>
                <p className="font-alte text-[10px] text-brand-orange mt-2 uppercase tracking-widest font-bold">— Lev Vygotsky</p>
             </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-brand-brown/5 relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-alte text-3xl md:text-4xl text-brand-brown mb-8 leading-snug">
            "Não somos apenas o que herdamos,<br/> mas o que construímos juntos."
          </h2>
          <div className="w-24 h-1 bg-brand-orange mx-auto rounded-full"></div>
        </div>
      </section>
    </div>
  );
};

export default Home;