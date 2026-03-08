import { motion } from "motion/react";
import { Scale, Briefcase, Heart, Users, ShieldCheck, MessageCircle, Instagram, Facebook, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const WHATSAPP_URL = "https://wa.me/5511960441454?text=Olá,%20gostaria%20de%20agendar%20uma%20reunião%20com%20o%20escritório.";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className={`font-serif text-lg sm:text-xl md:text-2xl font-bold tracking-tight shrink-0 ${scrolled ? "text-navy-900" : "text-white"}`}>
            Advocacia <span className="text-gold-500">Reinaldo Conceição</span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            {["Início", "Sobre o Escritório", "Áreas de Atuação", "Contato"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                className={`text-sm font-medium hover:text-gold-500 transition-colors ${scrolled ? "text-navy-900" : "text-white"}`}
              >
                {item}
              </a>
            ))}
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold-500 hover:bg-gold-600 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-gold-500/20"
            >
              Agendar reunião
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-gold-500"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl py-6 px-4 flex flex-col space-y-4"
          >
            {["Início", "Sobre o Escritório", "Áreas de Atuação", "Contato"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                className="text-navy-900 text-lg font-medium border-b border-gray-100 pb-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold-500 text-white text-center py-3 rounded-lg font-bold"
            >
              Agendar reunião
            </a>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section id="início" className="relative min-h-screen flex items-center bg-hero-pattern pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-bold leading-[1.1] mb-8">
              Defendendo seus direitos com <span className="text-gold-500 italic">seriedade, estratégia</span> e compromisso.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-12 leading-relaxed max-w-2xl">
              O escritório Advocacia Reinaldo Conceição atua com dedicação nas áreas Trabalhista, Previdenciária (INSS), Família e Sucessões e Direito do Consumidor, oferecendo atendimento humanizado e soluções jurídicas eficientes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl"
              >
                <MessageCircle size={20} />
                Agendar reunião no WhatsApp
              </a>
              <a 
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm px-8 py-4 rounded-lg font-bold text-lg transition-all"
              >
                Falar com um advogado
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sobre o Escritório */}
      <section id="sobre-o-escritório" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-gold-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
                alt="Advogado Reinaldo Conceição" 
                className="rounded-lg shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-gold-500"></div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center"
            >
              <h2 className="text-gold-500 font-semibold uppercase tracking-widest mb-4">Institucional</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-navy-900 mb-8 leading-tight">Compromisso com a Justiça e Ética Profissional</h3>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  O escritório Advocacia Reinaldo Conceição foi criado com o objetivo de oferecer atendimento jurídico sério, transparente e eficiente.
                </p>
                <p>
                  Com atuação focada na defesa dos direitos dos clientes, o escritório trabalha com dedicação em cada caso, buscando sempre as melhores estratégias jurídicas e o melhor resultado possível.
                </p>
                <p>
                  Cada cliente é atendido com atenção, ética e comprometimento, porque entendemos que por trás de cada processo existe uma história que merece respeito.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Áreas de Atuação */}
      <section id="áreas-de-atuação" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-gold-500 font-semibold uppercase tracking-widest mb-4">Especialidades</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-navy-900">Nossas Áreas de Atuação</h3>
            <p className="mt-4 text-gray-600">Oferecemos suporte jurídico especializado para garantir a proteção dos seus direitos em diversas esferas.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Direito Trabalhista",
                desc: "Defesa dos direitos do trabalhador em casos como demissão injusta, verbas rescisórias, horas extras, assédio e outros conflitos.",
                icon: <Briefcase className="text-gold-500" size={32} />
              },
              {
                title: "Direito Previdenciário",
                desc: "Atuação em aposentadorias, revisões de benefícios, auxílio-doença, pensão por morte e demais benefícios do INSS.",
                icon: <ShieldCheck className="text-gold-500" size={32} />
              },
              {
                title: "Família e Sucessões",
                desc: "Atendimento em divórcios, pensão alimentícia, guarda de filhos, inventários e planejamento sucessório.",
                icon: <Heart className="text-gold-500" size={32} />
              },
              {
                title: "Direito do Consumidor",
                desc: "Defesa contra cobranças indevidas, problemas com empresas, produtos defeituosos e violações de direitos.",
                icon: <Scale className="text-gold-500" size={32} />
              }
            ].map((area, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all border-b-4 border-transparent hover:border-gold-500 group"
              >
                <div className="mb-6 bg-gray-50 w-16 h-16 flex items-center justify-center rounded-lg group-hover:bg-gold-500/10 transition-colors">
                  {area.icon}
                </div>
                <h4 className="text-xl font-bold text-navy-900 mb-4 leading-tight">{area.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{area.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Confiança */}
      <section className="py-24 bg-navy-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold-500/5 skew-x-12 transform translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-gold-500 font-semibold uppercase tracking-widest mb-4">Diferencial</h2>
              <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">Atendimento Humano e Estratégico</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Nosso compromisso é oferecer um atendimento jurídico claro, responsável e próximo do cliente. Cada caso é analisado com atenção para que possamos apresentar a melhor estratégia jurídica possível.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-gold-500/20 p-2 rounded-lg">
                    <Users className="text-gold-500" size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-lg">Foco no Cliente</h5>
                    <p className="text-gray-400 text-sm">Entendemos suas necessidades para oferecer soluções personalizadas.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-gold-500/20 p-2 rounded-lg">
                    <ShieldCheck className="text-gold-500" size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-lg">Segurança Jurídica</h5>
                    <p className="text-gray-400 text-sm">Nosso objetivo é que o cliente se sinta seguro durante todo o processo.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800" 
                alt="Reunião Jurídica" 
                className="rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-gold-500 p-8 rounded-xl hidden lg:block">
                <p className="text-4xl font-bold text-navy-900">100%</p>
                <p className="text-navy-900 font-semibold">Comprometimento</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chamada para Ação */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-3xl p-12 md:p-20 shadow-inner border border-gray-100"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">Precisa de orientação jurídica?</h2>
            <p className="text-xl text-gray-600 mb-10">
              Entre em contato com o escritório e agende uma conversa para entender como podemos ajudar no seu caso.
            </p>
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-600 text-white px-10 py-5 rounded-full font-bold text-xl transition-all shadow-xl hover:shadow-gold-500/30 transform hover:-translate-y-1"
            >
              <MessageCircle size={24} />
              Agendar reunião pelo WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-navy-900 pt-20 pb-10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div>
              <div className="font-serif text-2xl font-bold mb-6">
                Advocacia <span className="text-gold-500">Reinaldo Conceição</span>
              </div>
              <p className="text-gray-400 mb-8">
                Atendimento jurídico especializado com foco em resultados e transparência.
              </p>
              <div className="flex space-x-4">
                <a href="https://instagram.com/advreinaldoconceicao" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-gold-500 p-3 rounded-full transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="https://facebook.com/advreinaldoconceicao" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-gold-500 p-3 rounded-full transition-colors">
                  <Facebook size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 border-b border-gold-500/30 pb-2 inline-block">Links Rápidos</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#início" className="hover:text-gold-500 transition-colors">Início</a></li>
                <li><a href="#sobre-o-escritório" className="hover:text-gold-500 transition-colors">Sobre o Escritório</a></li>
                <li><a href="#áreas-de-atuação" className="hover:text-gold-500 transition-colors">Áreas de Atuação</a></li>
                <li><a href={WHATSAPP_URL} className="hover:text-gold-500 transition-colors">Agendar Atendimento</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 border-b border-gold-500/30 pb-2 inline-block">Contato</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3">
                  <MessageCircle size={18} className="text-gold-500" />
                  <span>(11) 96044-1454</span>
                </li>
                <li>
                  <a 
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gold-500 text-navy-900 px-6 py-3 rounded-lg font-bold hover:bg-gold-600 transition-all mt-4"
                  >
                    Falar no WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Advocacia Reinaldo Conceição. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
