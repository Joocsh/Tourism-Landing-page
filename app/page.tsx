'use client';

import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  MoveRight, 
  Instagram, 
  Facebook, 
  Menu, 
  X, 
  Compass,
  Phone
} from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const expeditions = [
    {
      id: "01",
      name: "Cerro Negro",
      type: "Adrenalina Volcánica",
      desc: "Deslízate sobre la ceniza negra del volcán más joven y activo de la región.",
      img: "/cerro-negro.jpg",
      location: "León"
    },
    {
      id: "02",
      name: "Cañón de Somoto",
      type: "Geoturismo",
      desc: "Navega entre las paredes de piedra caliza más antiguas de Centroamérica.",
      img: "/canon-somoto.jpg",
      location: "Madriz"
    },
    {
      id: "03",
      name: "Corn Island",
      type: "Caribe Profundo",
      desc: "Buceo en arrecifes y la calma absoluta del azul caribeño.",
      img: "/corn-island.jpg",
      location: "RAAS"
    }
  ];

  const fullArchive = [
    { name: "Playa Majagua", tag: "Surf & Chill" },
    { name: "Roatán", tag: "Expedición Internacional" },
    { name: "Laguna de Perlas", tag: "Cultura Garífuna" },
    { name: "Cascada La Bujona", tag: "Ecoturismo" },
    { name: "Volcán Mombacho", tag: "Bosque Nuboso" },
    { name: "Macizo Peñas Blancas", tag: "Montaña Sagrada" },
    { name: "Flor de Caña Tour", tag: "Legado de Ron" }
  ];

  return (
    <div className="min-h-screen bg-[#0f110c] text-[#e0e2d9] font-sans selection:bg-[#d4ff00] selection:text-black">
      {/* Heavy Navigation */}
      <nav className="fixed w-full z-[100] mix-blend-difference py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 sm:w-10 h-8 sm:h-10 bg-[#d4ff00] flex items-center justify-center rounded-sm flex-shrink-0">
            <Compass className="text-black w-5 sm:w-6 h-5 sm:h-6" />
          </div>
          <span className="text-lg sm:text-xl md:text-2xl font-black tracking-tighter uppercase italic text-white">Nómadas</span>
        </div>
        
        <div className="hidden md:flex gap-8 lg:gap-12 text-[8px] sm:text-[9px] lg:text-[10px] font-bold uppercase tracking-[0.3em] lg:tracking-[0.4em]">
          <a href="#archivo" className="hover:text-[#d4ff00] transition-colors">El Archivo</a>
          <a href="#nosotros" className="hover:text-[#d4ff00] transition-colors">La Visión</a>
          <a href="#contacto" className="bg-white text-black px-4 lg:px-6 py-1.5 lg:py-2 rounded-sm hover:bg-[#d4ff00] transition-all text-[8px] lg:text-[10px]">Reservar</a>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(true)} aria-label="Abrir menú">
          <Menu size={28} className="sm:size-32" />
        </button>
      </nav>

      {/* Hero: Raw & Immersive */}
      <section className="relative min-h-screen flex flex-col justify-end pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 md:px-12 overflow-hidden pt-20 sm:pt-24">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542332213-31f87348057f?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover grayscale opacity-40"
            alt="Montañas de Nicaragua"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f110c] via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl">
          <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[15vw] font-black leading-[0.75] uppercase italic tracking-tighter mb-6 sm:mb-8 opacity-90">
            Tierra <br /> <span className="text-[#d4ff00]">Viva</span>
          </h2>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 sm:gap-12">
            <p className="max-w-md text-base sm:text-lg md:text-xl font-medium leading-relaxed sm:leading-tight text-slate-400">
              Nómadas Tour es la puerta a la Nicaragua que no aparece en los folletos convencionales. Cruda, salvaje y profundamente real.
            </p>
            <div className="flex gap-3 sm:gap-4">
              <button className="bg-[#d4ff00] text-black px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 font-black uppercase text-xs sm:text-sm md:text-base tracking-widest flex items-center gap-2 sm:gap-4 hover:scale-105 transition-transform whitespace-nowrap">
                Explorar Expediciones <MoveRight size={18} className="hidden sm:block" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Expeditions: Horizontal Scroll Style */}
      <section className="py-20 sm:py-32 md:py-40 bg-[#141611]">
        <div className="px-4 sm:px-6 md:px-12 mb-12 sm:mb-16 md:mb-20">
          <span className="text-[#d4ff00] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[9px] sm:text-xs block mb-3 sm:mb-4">Selección Principal</span>
          <h3 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black uppercase italic tracking-tighter">Nuestros Pilares</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-0">
          {expeditions.map((exp, i) => (
            <div key={i} className="group relative h-[400px] sm:h-[500px] md:h-[700px] border-r border-b sm:border-b-0 md:border-b-0 sm:border-r border-white/5 overflow-hidden">
              <img 
                src={exp.img || "/placeholder.svg"} 
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 grayscale-[50%] group-hover:grayscale-0 brightness-50 group-hover:brightness-100"
                alt={exp.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
              
              <div className="absolute bottom-6 sm:bottom-8 md:bottom-12 left-4 sm:left-6 md:left-10 right-4 sm:right-6 md:right-10">
                <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white/20 mb-2 sm:mb-3 md:mb-4 block italic">{exp.id}</span>
                <h4 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase italic tracking-tighter mb-2 sm:mb-3 md:mb-4">{exp.name}</h4>
                <p className="text-slate-400 text-xs sm:text-sm mb-4 sm:mb-6 md:mb-8 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 line-clamp-2">
                  {exp.desc}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[8px] sm:text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-[#d4ff00]">{exp.location}</span>
                  <button className="w-9 sm:w-10 md:w-12 h-9 sm:h-10 md:h-12 bg-white flex items-center justify-center text-black rounded-full transform rotate-45 group-hover:rotate-0 transition-transform flex-shrink-0">
                    <ArrowUpRight size={18} className="md:size-6" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Full Archive: Massive Text List */}
      <section id="archivo" className="py-20 sm:py-32 md:py-40 px-4 sm:px-6 md:px-12 bg-[#0f110c]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 sm:mb-16 md:mb-24 space-y-2 sm:space-y-3 md:space-y-4">
            <h3 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase italic tracking-tighter">Archivo de <br className="hidden sm:block" /> Expediciones</h3>
            <p className="text-slate-500 font-medium max-w-sm text-sm sm:text-base italic leading-relaxed sm:leading-tight">
              Diseñamos rutas personalizadas a los rincones más inaccesibles. Si está en el mapa, Nómadas te lleva.
            </p>
          </div>

          <div className="border-t border-white/10">
            {fullArchive.map((item, i) => (
              <div key={i} className="group border-b border-white/10 py-6 sm:py-8 md:py-12 flex flex-col md:flex-row md:items-center justify-between hover:bg-white/5 transition-colors px-2 sm:px-4">
                <div className="flex items-center gap-4 sm:gap-8 md:gap-12 mb-3 sm:mb-4 md:mb-0">
                  <span className="text-slate-700 font-black italic text-base sm:text-lg md:text-xl flex-shrink-0">0{i+4}</span>
                  <h5 className="text-xl sm:text-3xl md:text-4xl lg:text-6xl font-black uppercase italic tracking-tighter group-hover:text-[#d4ff00] transition-colors line-clamp-1 sm:line-clamp-none">
                    {item.name}
                  </h5>
                </div>
                <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
                  <span className="text-[8px] sm:text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-slate-500 whitespace-nowrap">{item.tag}</span>
                  <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all flex-shrink-0">
                    <ArrowUpRight size={16} className="md:size-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Vision / About */}
      <section id="nosotros" className="py-20 sm:py-32 md:py-40 bg-[#1a1c15] relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-20 lg:gap-24 items-center">
          <div className="space-y-6 sm:space-y-8 md:space-y-12 order-2 md:order-1">
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-black italic uppercase tracking-tighter leading-[0.85]">
              Cultura <br /> de <span className="text-[#d4ff00]">Exploración</span>
            </h2>
            <div className="space-y-4 sm:space-y-6 md:space-y-8 text-slate-400 text-sm sm:text-base md:text-lg lg:text-xl font-medium leading-relaxed sm:leading-relaxed md:leading-relaxed italic border-l-2 border-[#d4ff00] pl-4 sm:pl-6 md:pl-8">
              <p>"No somos una agencia de viajes. Somos un equipo de expedición. Creemos en la incomodidad necesaria para encontrar la belleza absoluta."</p>
              <p>Cada tour apoya directamente a las comunidades de Peñas Blancas, Somoto y el Caribe Sur, preservando la cultura local.</p>
            </div>
            <div className="flex gap-6 sm:gap-8 md:gap-12">
              <div className="text-center">
                <span className="block text-2xl sm:text-3xl md:text-4xl font-black text-white italic">120+</span>
                <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-widest text-slate-600">Rutas Trazadas</span>
              </div>
              <div className="text-center">
                <span className="block text-2xl sm:text-3xl md:text-4xl font-black text-white italic">12</span>
                <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-widest text-slate-600">Comunidades</span>
              </div>
            </div>
          </div>
          <div className="relative order-1 md:order-2">
            <img 
              src="https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&q=80&w=1000" 
              className="rounded-sm grayscale brightness-75 hover:grayscale-0 transition-all duration-1000 w-full"
              alt="Senderismo en Macizo Peñas Blancas"
            />
            <div className="absolute -bottom-6 sm:-bottom-8 md:-bottom-10 -left-6 sm:-left-8 md:-left-10 bg-[#d4ff00] text-black p-4 sm:p-6 md:p-10 font-black italic uppercase tracking-tighter text-lg sm:text-2xl md:text-3xl leading-tight">
              Nicaragua <br /> Real.
            </div>
          </div>
        </div>
      </section>

      {/* CTA: Final Boarding Call */}
      <footer id="contacto" className="bg-[#0f110c] pt-16 sm:pt-24 md:pt-32 lg:pt-40 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 md:px-12">
        <div className="border border-white/10 p-6 sm:p-8 md:p-16 lg:p-32 rounded-sm text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none select-none overflow-hidden whitespace-nowrap">
            <div className="text-8xl sm:text-[15rem] md:text-[20rem] font-black italic uppercase">NOMADAS • NOMADAS • NOMADAS</div>
          </div>
          
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[10vw] font-black italic uppercase tracking-tighter mb-8 sm:mb-12 md:mb-16 leading-tight relative z-10">
            ¿Próximo <br /> Paso?
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8 justify-center items-center relative z-10 flex-wrap">
            <a href="https://wa.me/50588880000" className="bg-white text-black px-6 sm:px-10 md:px-16 py-4 sm:py-6 md:py-8 font-black text-sm sm:text-base md:text-lg lg:text-xl uppercase tracking-widest hover:bg-[#d4ff00] transition-all flex items-center gap-3 sm:gap-4 md:gap-6 whitespace-nowrap">
              <Phone size={20} className="md:size-8" /> WhatsApp Directo
            </a>
            <div className="flex gap-3 sm:gap-4 md:gap-6">
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 border border-white/20 hover:border-[#d4ff00] flex items-center justify-center transition-all cursor-pointer">
                <Instagram size={24} className="sm:size-7 md:size-8" />
              </div>
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 border border-white/20 hover:border-[#d4ff00] flex items-center justify-center transition-all cursor-pointer">
                <Facebook size={24} className="sm:size-7 md:size-8" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-20 md:mt-32 lg:mt-40 flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-8 md:gap-10 border-t border-white/5 pt-8 sm:pt-10 md:pt-12 text-center sm:text-left">
          <div className="flex items-center gap-2 sm:gap-3">
             <span className="text-base sm:text-lg md:text-xl font-black tracking-tighter italic">NÓMADAS TOUR</span>
             <span className="text-[8px] sm:text-[9px] md:text-[10px] font-bold text-slate-700 uppercase tracking-widest">Adventure Collective</span>
          </div>
          <div className="flex gap-6 sm:gap-10 md:gap-12 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-600">
             <a href="#" className="hover:text-white transition-colors">Políticas</a>
             <a href="#" className="hover:text-white transition-colors">Guías</a>
             <a href="#" className="hover:text-white transition-colors">Seguridad</a>
          </div>
          <div className="text-slate-700 text-[8px] sm:text-[9px] font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase">
            © 2024 Nicaragua Explorer.
          </div>
        </div>
      </footer>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[200] bg-[#d4ff00] text-black p-4 sm:p-8 md:p-12 flex flex-col justify-between animate-in fade-in slide-in-from-bottom-5">
          <div className="flex justify-between items-center">
             <span className="text-lg sm:text-xl md:text-2xl font-black italic tracking-tighter">NÓMADAS</span>
             <button onClick={() => setIsMenuOpen(false)} aria-label="Cerrar menú"><X size={32} className="sm:size-40 md:size-48" /></button>
          </div>
          <div className="flex flex-col gap-4 sm:gap-6 md:gap-8 text-3xl sm:text-5xl md:text-6xl font-black italic uppercase tracking-tighter">
             <a href="#archivo" onClick={() => setIsMenuOpen(false)}>Archivo</a>
             <a href="#nosotros" onClick={() => setIsMenuOpen(false)}>Misión</a>
             <a href="#contacto" onClick={() => setIsMenuOpen(false)}>Reservar</a>
          </div>
          <div className="text-xs sm:text-sm font-black uppercase tracking-widest">Nicaragua 2024</div>
        </div>
      )}
    </div>
  );
}
