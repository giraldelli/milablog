import React from 'react';
import { Award, BookOpen, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <span className="font-typewriter text-brand-orange uppercase tracking-widest text-sm block mb-4">Quem sou eu</span>
        <h1 className="font-alte text-5xl md:text-6xl text-brand-brown mb-8">Camila Maria da Silva</h1>
        <div className="w-full h-[1px] bg-brand-brown/20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Profile Image & Quick Stats */}
        <div className="lg:col-span-5 space-y-8 flex flex-col items-center">
          <div className="relative aspect-[3/4] w-full max-w-md mx-auto">
            <div className="absolute inset-0 bg-brand-brown/10 organic-shape translate-x-4 translate-y-4"></div>
            <img 
              src="https://i.imgur.com/JDzusPV.jpeg" 
              alt="Camila Maria" 
              className="relative w-full h-full object-cover rounded-3xl shadow-lg z-10"
            />
          </div>
          
          {/* Quote below image */}
          <div className="max-w-sm text-center px-4">
              <p className="font-typewriter text-xs text-brand-brown/70 italic leading-relaxed">
                "O caminho do objeto até a criança e da criança até o objeto passa através de outra pessoa."
              </p>
              <p className="font-alte text-[10px] text-brand-orange mt-2 uppercase tracking-widest font-bold">— Lev Vygotsky</p>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full max-w-md">
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-brown/5 text-center">
                <Heart className="mx-auto text-brand-pink mb-3" size={24} />
                <h3 className="font-alte text-brand-brown font-bold text-lg">Empatia</h3>
                <p className="font-typewriter text-xs text-gray-600">Escuta ativa e sem julgamentos</p>
             </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-brown/5 text-center">
                <Award className="mx-auto text-brand-yellow mb-3" size={24} />
                <h3 className="font-alte text-brand-brown font-bold text-lg">CRP 18/7840</h3>
                <p className="font-typewriter text-xs text-gray-600">Registro profissional ativo</p>
             </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="lg:col-span-7 space-y-8 lg:pl-10">
          <h2 className="font-alte text-3xl text-brand-brown">Uma trajetória de escuta e construção.</h2>
          
          <div className="prose prose-lg text-brand-brown/80 font-typewriter space-y-4">
            <p>
              Sou psicóloga formada pela Universidade Federal de Mato Grosso. Atualmente, integro o Programa de Pós-Graduação em Saúde Coletiva como mestranda e sou pós-graduanda em Neuropsicologia pela Viver Mais Psicologia.
            </p>
            <p>
              Ao longo da minha formação, direcionei meu percurso para o entrelaçamento entre saúde e educação, compreendendo esses campos como práticas indissociáveis na promoção do desenvolvimento humano em sua dimensão integral.
            </p>
            <p>
              Nesse caminho, venho me dedicando à construção de projetos, ações formativas e assessorias institucionais, com atuação junto a uma empresa da área da educação, orientada por uma perspectiva ética, contextual e comprometida com o cuidado e o impacto social.
            </p>
          </div>

          <div className="bg-brand-cream border-l-4 border-brand-orange p-8 rounded-r-xl my-8">
            <h3 className="font-alte text-xl text-brand-brown mb-4 flex items-center gap-2">
              <BookOpen size={20} className="text-brand-orange"/> Formação Acadêmica
            </h3>
            <ul className="space-y-4 font-typewriter text-sm text-brand-brown">
              <li>• Graduação em Psicologia - Universidade Federal de Mato Grosso (UFMT)</li>
              <li>• Mestranda no Programa de Pós-Graduação em Saúde Coletiva (UFMT)</li>
              <li>• Pós-graduanda em Neuropsicologia - Viver Mais Psicologia</li>
            </ul>
          </div>

          <p className="font-alte text-xl text-brand-pink italic">
            "Meu objetivo é caminhar ao seu lado, ajudando a desemaranhar os nós da vida cotidiana para tecer novos sentidos."
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;