import { motion } from "motion/react";
import { Search, MessageSquare, ShieldCheck, Wrench, CheckCircle2, Home, Settings2, Clock, CheckCircle, Wind, Droplets, CalendarCheck, Building2 } from "lucide-react";
import { ReliableImage } from "./ReliableImage";
import logoWebp from "../assets/images/airpro-logo.webp";
import logoPng from "../assets/images/airpro-logo.png";
import heroMobileWebp from "../assets/images/hero-mobile.webp";
import heroMobileJpg from "../assets/images/hero-mobile.jpg";
import heroDesktopWebp from "../assets/images/hero-desktop.webp";
import heroDesktopJpg from "../assets/images/hero-desktop.jpg";

// WhatsApp Icon
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const featureCards = [
  { icon: CheckCircle, title: "Pemeriksaan\nMenyeluruh", desc: "Kesan masalah\ndengan tepat." },
  { icon: MessageSquare, title: "Terangkan Masalah\nDengan Jelas", desc: "Kami explain punca\ndan pilihan terbaik." },
  { icon: ShieldCheck, title: "Servis Teliti &\nBerpengalaman", desc: "Kerja kemas,\ncepat dan selamat." },
];

const processSteps = [
  { num: "01", title: "SERVIS BIASA", desc: "Untuk aircond yang masih berfungsi tetapi sudah lama tak diservis atau mula rasa kurang sejuk.", icon: Wind },
  { num: "02", title: "REPAIR", desc: "Untuk aircond yang ada masalah dan perlukan pemeriksaan atau penggantian komponen.", icon: Wrench },
  { num: "03", title: "CHEMICAL CLEANING", desc: "Untuk unit yang sudah lama tidak dibersihkan atau mempunyai kotoran yang lebih banyak.", icon: Droplets },
  { num: "04", title: "PEMASANGAN AIRCOND", desc: "Perlukan aircond baru atau nak pindahkan unit sedia ada? Kami bantu dari pemasangan hingga pemeriksaan akhir, dengan kerja yang kemas dan pemasangan mengikut keadaan ruang anda.", icon: Settings2 },
  { num: "05", title: "MAINTENANCE", desc: "Untuk rumah atau premis yang mempunyai beberapa unit dan mahu menjaga keadaan aircond secara berkala.", icon: CalendarCheck },
  { num: "06", title: "COMMERCIAL AIRCOND", desc: "Kami juga mengendalikan kerja untuk pejabat, kedai, restoran dan premis perniagaan.", icon: Building2 },
];

export function Header() {
  return (
    <header className="sticky top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-xs">
      <div className="container mx-auto px-4 md:px-8 h-20 md:h-24 flex items-center justify-between">
        <div className="flex items-center">
          <ReliableImage
            src={logoPng}
            webpSrc={logoWebp}
            alt="AirPro Logo"
            width={480}
            height={320}
            priority
            pictureClassName="block md:hidden lg:block"
            className="h-16 md:h-20 w-auto object-contain"
            fallbackContent={
              <span className="text-2xl font-black text-[#0a4aa8] tracking-tight block md:hidden lg:block">
                AirPro
              </span>
            }
          />
        </div>
        <a href="https://wa.me/60172450285?text=Salam%20Saya%20nak%20check%20aircond" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-full text-base sm:text-lg font-bold transition-colors flex items-center gap-2 shadow-sm">
          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
          <span className="hidden sm:inline">WhatsApp</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="relative bg-[#f8f9fc] flex flex-col pt-0">
      
      {/* Banner Image - Full Size & Uncropped (Single responsive download via <picture>) */}
      <div className="w-full relative z-10 flex justify-center bg-[#f8f9fc]">
        <ReliableImage
          src={heroMobileJpg}
          sources={[
            {
              media: "(min-width: 768px)",
              srcSet: heroDesktopWebp,
              type: "image/webp",
              width: 1920,
              height: 1080,
            },
            {
              media: "(min-width: 768px)",
              srcSet: heroDesktopJpg,
              type: "image/jpeg",
              width: 1920,
              height: 1080,
            },
            {
              srcSet: heroMobileWebp,
              type: "image/webp",
              width: 941,
              height: 1672,
            },
          ]}
          alt="Banner AirPro"
          width={941}
          height={1672}
          priority
          pictureClassName="w-full block"
          className="w-full h-auto object-contain block"
          fallbackContent={
            <div className="w-full py-24 px-6 bg-gradient-to-b from-[#e8f0fe] to-[#f8f9fc] text-center">
              <p className="text-2xl md:text-4xl font-black text-[#0a4aa8]">AirPro — Servis &amp; Pemasangan Aircond</p>
            </div>
          }
        />
      </div>

      {/* Bottom Process Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative z-20 w-full flex flex-col"
      >
        <div className="bg-[#0a4aa8] w-full px-4 md:px-8 py-12 md:py-20 mt-0 relative z-10">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-10 max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-4 uppercase tracking-wide">Apa Service Yang Kami Tawarkan?</h2>
              <p className="text-blue-200/90 text-sm md:text-base leading-relaxed font-medium">
                Daripada servis biasa hingga pembaikan dan pemasangan, kami bantu uruskan pelbagai keperluan aircond untuk rumah dan premis perniagaan.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {processSteps.map((step, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 md:p-8 flex flex-col items-center text-center group hover:shadow-2xl transition-all border-b-4 border-[#0a4aa8]/10 hover:border-[#0a4aa8]">
                  <div className="bg-[#0a4aa8] text-white font-black text-2xl md:text-3xl h-14 w-14 rounded-full flex items-center justify-center shrink-0 mb-4 shadow-sm">
                    {step.num}
                  </div>
                  <h4 className="text-[#1a2b4b] font-black text-lg md:text-xl lg:text-2xl mb-3 text-center uppercase tracking-wide">{step.title}</h4>
                  <p className="text-slate-700 text-base md:text-lg leading-relaxed text-center">{step.desc}</p>
                </div>
              ))}
            </div>

            {/* Main WhatsApp Action Button */}
            <div className="text-center mb-8">
              <a 
                href="https://wa.me/60172450285?text=Salam%20Saya%20nak%20check%20aircond" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 md:px-12 py-4 md:py-5 rounded-full text-lg md:text-xl font-black transition-all shadow-xl hover:scale-105"
              >
                <WhatsAppIcon className="h-7 w-7 shrink-0" />
                <span>Tempah Servis Aircond Sekarang</span>
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-6 md:gap-12 pt-6 border-t border-white/10 text-white font-bold text-sm md:text-base">
              <div className="flex items-center gap-3">
                <Home className="h-5 w-5 opacity-80" />
                <span>UNTUK RUMAH & PREMIS</span>
              </div>
              <div className="flex items-center gap-3">
                <Settings2 className="h-5 w-5 opacity-80" />
                <span>SEMUA JENIS AIRCOND</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 opacity-80" />
                <span>SERVIS PANTAS & TERJADUAL</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
