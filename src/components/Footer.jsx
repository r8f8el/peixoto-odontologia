import React, { useEffect, useState } from 'react';
import { clinicInfo as staticClinicInfo } from '../data/professionals';
import {
  Instagram,
  MapPin,
  Phone,
  Clock,
  Diamond,
  ArrowUpRight,
  Star,
  Navigation,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

const MAPS_PLACE_URL =
  'https://www.google.com/maps/place/Peixoto+Odontologia+%7C+Implantes+Dent%C3%A1rios+em+Caldas+Novas/@-17.7621652,-48.621455,17z/data=!3m1!4b1!4m6!3m5!1s0x94a731b49429c687:0xa10f77ffe860aef5!8m2!3d-17.7621652!4d-48.621455!16s%2Fg%2F11n08mgpyg';

const MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Peixoto+Odontologia+Implantes+Dent%C3%A1rios+em+Caldas+Novas&ll=-17.7621652,-48.621455&z=16&output=embed';

const GBP_SHARE_URL = 'https://share.google/lKc3VEvgtwUknYvgd';

const WHATSAPP_URL =
  'https://wa.me/5564993184545?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Peixoto%20Odontologia.';

const Footer = () => {
  const [clinicInfo, setClinicInfo] = useState({
    registration: staticClinicInfo.registration,
    responsible: staticClinicInfo.responsible,
    name: staticClinicInfo.name,
  });

  useEffect(() => {
    const fetchClinicInfo = async () => {
      const { data, error } = await supabase
        .from('site_content')
        .select('*')
        .in('key', ['clinic_registration', 'clinic_responsible', 'clinic_name']);
      if (!error && data?.length > 0) {
        const info = {};
        data.forEach((item) => {
          if (item.key === 'clinic_registration') info.registration = item.value;
          if (item.key === 'clinic_responsible') info.responsible = item.value;
          if (item.key === 'clinic_name') info.name = item.value;
        });
        setClinicInfo((prev) => ({ ...prev, ...info }));
      }
    };
    fetchClinicInfo();
  }, []);

  const navLinks = [
    { label: 'Sobre Nós', href: '#a-clinica' },
    { label: 'Tratamentos', href: '#tratamentos' },
    { label: 'Nossa Equipe', href: '#equipe' },
    { label: 'Avaliações', href: '#avaliacoes' },
  ];

  return (
    <footer
      id="contato"
      className="relative z-10 bg-gradient-to-b from-[#0F172A] via-[#0B1324] to-[#070D19] pt-24 pb-12 px-6 text-white overflow-hidden font-body"
    >
      {/* Top luminous accent border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />

      {/* Subtle architectural ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 w-[28rem] h-[28rem] rounded-full bg-secondary/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[24rem] h-[24rem] rounded-full bg-sky-400/10 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        {/* Pre-Footer Conversion Banner */}
        <div className="rounded-[2.25rem] bg-gradient-to-br from-white/[0.07] via-white/[0.03] to-secondary/15 border border-white/10 backdrop-blur-md p-8 md:p-12 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-400/10 border border-sky-300/20 text-sky-300 text-[11px] font-bold uppercase tracking-[0.2em]">
                <Diamond size={12} />
                Caldas Novas · Goiás
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-medium text-white tracking-tight leading-tight">
                Pronto para cuidar do seu{' '}
                <span className="text-sky-300 italic font-semibold">sorriso?</span>
              </h2>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                Agende sua avaliação com nossa equipe de especialistas, mestres e professores universitários.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-4 shrink-0">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-secondary hover:bg-sky-500 text-white px-8 py-4 rounded-2xl font-bold text-xs md:text-sm uppercase tracking-[0.18em] transition-all duration-300 shadow-lg shadow-secondary/30 hover:shadow-sky-500/30 hover:-translate-y-0.5 cursor-pointer"
              >
                <Phone size={18} />
                Agendar pelo WhatsApp
                <ArrowUpRight size={18} />
              </a>

              <a
                href={GBP_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-colors duration-300 text-xs text-slate-200 cursor-pointer"
              >
                <span className="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                  ))}
                </span>
                <span className="font-bold text-white">5,0</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-300">54 avaliações no Google</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Column 1: Brand & Opening Hours */}
          <div className="lg:col-span-4 space-y-6">
            <a
              href="#a-clinica"
              className="inline-flex items-center gap-4 group cursor-pointer"
            >
              <div className="bg-white p-3 rounded-2xl shadow-lg shadow-black/25 shrink-0 transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/assets/logo.png"
                  alt={clinicInfo.name}
                  className="h-14 w-auto object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-white tracking-tight leading-none">
                  {clinicInfo.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-sky-400 font-bold mt-2">
                  Mestres e Especialistas
                </p>
              </div>
            </a>

            <p className="text-slate-300 text-sm leading-relaxed">
              Odontologia clínica, estética e implantodontia de alta precisão, unindo ciência, tecnologia de ponta e acolhimento humano em cada consulta.
            </p>

            {/* Opening Hours Card */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-3.5">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
                <Clock size={15} />
                Horário de Atendimento
              </div>
              <dl className="space-y-2 text-sm">
                <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-slate-300">Segunda a Sexta</dt>
                  <dd className="font-semibold text-white">08h às 19h</dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-slate-300">Sábado</dt>
                  <dd className="font-semibold text-white">08h às 12h</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">Domingo</dt>
                  <dd className="text-slate-400">Fechado</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Column 2: Navigation & Social */}
          <div className="lg:col-span-3 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xs uppercase font-bold tracking-[0.25em] text-sky-400">
                Navegação
              </h3>
              <ul className="space-y-3 text-base">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors duration-200 group cursor-pointer"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400/40 group-hover:bg-sky-400 transition-colors" />
                      {link.label}
                      {link.external && (
                        <ArrowUpRight
                          size={14}
                          className="text-slate-500 group-hover:text-sky-400 transition-colors"
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs uppercase font-bold tracking-[0.25em] text-sky-400">
                Instagram
              </h3>
              <div className="space-y-2.5">
                <a
                  href="https://www.instagram.com/peixotodonto/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-sky-400/30 transition-all duration-300 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 group-hover:bg-secondary flex items-center justify-center text-sky-300 group-hover:text-white transition-colors shrink-0">
                    <Instagram size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      Clínica
                    </span>
                    <span className="block text-sm font-medium text-slate-200 group-hover:text-white truncate">
                      @peixotodonto
                    </span>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/dr.lucaspeixoto/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-sky-400/30 transition-all duration-300 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 group-hover:bg-secondary flex items-center justify-center text-sky-300 group-hover:text-white transition-colors shrink-0">
                    <Instagram size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      Dr. Lucas Peixoto
                    </span>
                    <span className="block text-sm font-medium text-slate-200 group-hover:text-white truncate">
                      @dr.lucaspeixoto
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Contact & Embedded Location Map */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs uppercase font-bold tracking-[0.25em] text-sky-400">
              Contato & Localização
            </h3>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-sky-400/30 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-secondary/20 border border-sky-400/20 group-hover:bg-secondary flex items-center justify-center text-sky-300 group-hover:text-white transition-colors shrink-0">
                  <Phone size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-sky-400">
                    WhatsApp
                  </span>
                  <span className="block text-base font-semibold text-white">
                    (64) 99318-4545
                  </span>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-slate-500 group-hover:text-sky-300 transition-colors shrink-0"
                />
              </a>

              <a
                href={MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-sky-400/30 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-secondary/20 border border-sky-400/20 group-hover:bg-secondary flex items-center justify-center text-sky-300 group-hover:text-white transition-colors shrink-0 mt-0.5">
                  <MapPin size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-sky-400">
                    Endereço
                  </span>
                  <span className="block text-sm text-slate-200 group-hover:text-white leading-relaxed">
                    Av. C (Av. do Fórum), Qd. 33, Lt. 27, Sala B
                    <br />
                    Itaguaí II, Caldas Novas - GO · CEP 75682-096
                  </span>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-slate-500 group-hover:text-sky-300 transition-colors shrink-0 mt-0.5"
                />
              </a>
            </div>

            {/* Embedded Google Maps Card */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-slate-900 h-48 shadow-lg group">
              <iframe
                title="Localização da Peixoto Odontologia no Google Maps"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 opacity-85 group-hover:opacity-100 transition-opacity duration-300"
              />
              <a
                href={MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0F172A]/90 hover:bg-secondary text-white text-xs font-semibold backdrop-blur-md border border-white/15 shadow-lg transition-colors duration-200 cursor-pointer"
              >
                <Navigation size={13} />
                Como chegar no Maps
              </a>
            </div>
          </div>
        </div>

        {/* Legal & Clinic Info Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-6 text-[11px] font-semibold tracking-[0.16em] uppercase text-slate-400 lg:pr-16">
          <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 items-center">
            <p className="flex items-center gap-2">
              <span className="text-sky-300 px-2 py-0.5 border border-sky-400/25 bg-sky-400/10 rounded-md">
                CLÍNICA
              </span>
              <span className="text-slate-300">{clinicInfo.registration}</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-slate-300 px-2 py-0.5 border border-white/15 bg-white/5 rounded-md">
                RT
              </span>
              <span className="text-slate-300">{clinicInfo.responsible}</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center lg:text-right">
            <p className="text-slate-400">
              © {new Date().getFullYear()} {clinicInfo.name.toUpperCase()}. Todos os direitos reservados.
            </p>
            <span className="hidden sm:inline text-slate-600" aria-hidden="true">·</span>
            <p className="text-slate-400">
              Desenvolvido por <span className="text-sky-300 font-bold">Aholic Design</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
