import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Instagram, Mail, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { BrandColor } from '../types';

const MANDALAS = [
  'https://i.imgur.com/npmQJYn.png', // Branco
  'https://i.imgur.com/foExkAK.png', // Vinho
  'https://i.imgur.com/zSUw5lo.png', // Laranja
  'https://i.imgur.com/zdS5BjB.png'  // Amarelo
];

const Footer: React.FC = () => {
  const location = useLocation();
  const [selectedMandala, setSelectedMandala] = useState(MANDALAS[3]); // Default to yellow

  useEffect(() => {
    // Pick a random mandala that isn't the current one to ensure visual change
    const otherMandalas = MANDALAS.filter(m => m !== selectedMandala);
    const randomMandala = otherMandalas[Math.floor(Math.random() * otherMandalas.length)];
    setSelectedMandala(randomMandala);
  }, [location.pathname]);

  return (
    <footer id="contact" className="bg-brand-brown text-brand-beige relative overflow-hidden mt-20">
       <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-paper-texture pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          
          {/* Brand Column */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <div className="bg-transparent p-0 rounded-full w-fit">
                 <Logo 
                  src={selectedMandala} 
                  color={BrandColor.Brown} 
                  showText={false} 
                  className="h-24 w-24 md:h-28 md:w-28 transition-all duration-700 hover:rotate-12" 
                 />
            </div>
            <h3 className="font-alte text-2xl text-brand-cream">Camila Maria</h3>
            <p className="font-typewriter text-sm opacity-80">
              Psicologia Histórico-Cultural<br/>
              CRP 18/7840
            </p>
          </div>

          {/* Contact Column */}
          <div className="text-center md:text-left space-y-4">
            <h4 className="font-alte text-xl text-brand-orange mb-4">Contato & Agendamento</h4>
            <a href="mailto:psicamilams@gmail.com" className="flex items-center justify-center md:justify-start gap-3 hover:text-brand-yellow transition-colors font-typewriter group">
              <div className="p-2 rounded-full bg-brand-cream/5 group-hover:bg-brand-orange/20 transition-colors">
                <Mail size={18} />
              </div>
              <span>psicamilams@gmail.com</span>
            </a>
             <a href="https://wa.me/5565992247242" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start gap-3 hover:text-brand-yellow transition-colors font-typewriter group">
              <div className="p-2 rounded-full bg-brand-cream/5 group-hover:bg-brand-orange/20 transition-colors">
                <MessageCircle size={18} />
              </div>
              <span>(65) 99224-7242</span>
            </a>
             <a href="https://www.instagram.com/psi.camilams/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start gap-3 hover:text-brand-yellow transition-colors font-typewriter group">
              <div className="p-2 rounded-full bg-brand-cream/5 group-hover:bg-brand-orange/20 transition-colors">
                <Instagram size={18} />
              </div>
              <span>@psi.camilams</span>
            </a>
          </div>

          {/* Inspirational Quote */}
          <div className="text-center md:text-right">
            <blockquote className="font-typewriter italic text-brand-cream/80 text-lg leading-relaxed relative">
              <span className="text-4xl text-brand-orange/20 absolute -top-4 -left-4 font-serif">"</span>
              Através dos outros, <br className="hidden md:block" /> nos tornamos nós mesmos.
            </blockquote>
            <cite className="block mt-4 font-alte text-sm text-brand-orange not-italic uppercase tracking-widest">— Lev Vygotsky</cite>
          </div>
        </div>

        <div className="border-t border-brand-beige/10 mt-12 pt-8 text-center font-typewriter text-xs opacity-60">
          © {new Date().getFullYear()} Camila Maria da Silva. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;