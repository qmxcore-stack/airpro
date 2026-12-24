import { motion } from "motion/react";
import { ThermometerSun, Droplets, Volume2, Wind, PowerOff, ShieldCheck } from "lucide-react";
import { ReliableImage } from "./ReliableImage";
import problemTakSejukWebp from "../assets/images/problem-tak-sejuk.webp";
import problemTakSejukJpg from "../assets/images/problem-tak-sejuk.jpg";
import problemKeluarAirWebp from "../assets/images/problem-keluar-air.webp";
import problemKeluarAirJpg from "../assets/images/problem-keluar-air.jpg";
import problemBerbauWebp from "../assets/images/problem-berbau.webp";
import problemBerbauJpg from "../assets/images/problem-berbau.jpg";
import problemBunyiWebp from "../assets/images/problem-bunyi.webp";
import problemBunyiJpg from "../assets/images/problem-bunyi.jpg";
import problemTakHidupWebp from "../assets/images/problem-tak-hidup.webp";
import problemTakHidupJpg from "../assets/images/problem-tak-hidup.jpg";

// WhatsApp Icon
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const problems = [
  { icon: ThermometerSun, webp: problemTakSejukWebp, image: problemTakSejukJpg, title: "Aircond Dah Tak Sejuk", desc: "Kadang-kadang disebabkan kotoran, aliran udara yang kurang baik atau masalah pada komponen tertentu." },
  { icon: Droplets, webp: problemKeluarAirWebp, image: problemKeluarAirJpg, title: "Aircond Keluar Air", desc: "Punca biasa ialah saluran saliran tersumbat, coil kotor atau pemasangan yang tidak sempurna." },
  { icon: Wind, webp: problemBerbauWebp, image: problemBerbauJpg, title: "Aircond Berbau Kurang Menyenangkan", desc: "Bau hapak atau busuk biasanya berpunca daripada kotoran, habuk atau kulat pada filter dan coil." },
  { icon: Volume2, webp: problemBunyiWebp, image: problemBunyiJpg, title: "Aircond Bunyi Tidak Normal", desc: "Bunyi bising, ketukan atau geseran mungkin tanda komponen longgar atau masalah pada motor kipas." },
  { icon: PowerOff, webp: problemTakHidupWebp, image: problemTakHidupJpg, title: "Aircond Tak Hidup Atau Kerap Mati", desc: "Masalah pada suis, wiring, board atau sensor boleh menyebabkan aircond tak berfungsi dengan baik." },
];

export function ServicesInfo() {
  return (
    <>
      {/* Problems */}
      <section className="py-24 bg-white text-slate-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px bg-blue-200 w-12 hidden md:block"></div>
              <p className="text-blue-600 font-bold tracking-widest uppercase text-sm">KENAPA ORANG SERVIS AIRCOND?</p>
              <div className="h-px bg-blue-200 w-12 hidden md:block"></div>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tight">
              Aircond Anda Ada<br />Masalah <span className="text-blue-600">Macam Ni?</span>
            </h2>
            <p className="text-slate-600 text-lg md:text-xl max-w-lg mx-auto leading-relaxed">Kenali beberapa masalah aircond yang biasa berlaku sebelum ia jadi lebih serius.</p>
            <div className="h-1 w-12 bg-blue-600 rounded-full mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-12 justify-center">
            {problems.map((p, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className={`bg-white rounded-[2rem] border border-slate-100 shadow-[0_4px_30px_rgb(0,0,0,0.03)] overflow-hidden relative ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}
              >
                {/* Visual Area */}
                <div className="h-32 w-full flex items-center justify-center p-6 relative overflow-hidden bg-slate-50">
                  <ReliableImage
                    src={p.image}
                    webpSrc={p.webp}
                    alt={p.title}
                    width={800}
                    height={533}
                    className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80"
                    fallbackContent={
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-slate-100" aria-hidden="true" />
                    }
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
                  
                  {/* Icon Circle */}
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center border-4 border-white shadow-sm relative z-10 mx-auto">
                    <p.icon className="h-7 w-7" strokeWidth={1.5} />
                  </div>
                </div>
                
                <div className="p-6 md:p-8 pt-4 text-center flex flex-col items-center">
                  <div className="h-1.5 w-8 bg-blue-600 rounded-full mb-4 mx-auto"></div>
                  <h3 className="text-xl md:text-2xl font-bold mb-4 text-slate-900 leading-tight text-center">{p.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm md:text-base text-center">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Alert Banner */}
          <div className="bg-[#f4f7fe] rounded-[2rem] p-6 md:p-8 max-w-6xl mx-auto flex flex-col items-center text-center gap-6 md:gap-8 border border-blue-100">
            <div className="flex flex-col items-center text-center gap-4 flex-1 w-full">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex flex-shrink-0 items-center justify-center shadow-lg shadow-blue-600/30 mx-auto">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <div className="text-center">
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 text-center">Jangan Tunggu Sampai Teruk</h3>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed text-center max-w-xl mx-auto">Masalah kecil yang dibiarkan boleh sebabkan kerosakan lebih serius dan kos pembaikan yang lebih tinggi.</p>
              </div>
            </div>
            
            <div className="w-full max-w-md h-px bg-blue-200 my-1"></div>
            
            <div className="w-full flex flex-wrap justify-center items-center gap-4 text-center">
              {[
                "Periksa punca masalah",
                "Terangkan keadaan sebenar",
                "Cadang penyelesaian terbaik"
              ].map((text, i) => (
                <div key={i} className="flex items-center justify-center gap-2 bg-white px-4 py-2 rounded-full border border-blue-100 shadow-xs">
                  <div className="bg-blue-600 rounded-full p-1 text-white shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <span className="text-slate-700 font-medium text-sm md:text-base text-center">{text}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* WhatsApp Button */}
          <div className="mt-12 flex justify-center">
            <a href="https://wa.me/60172450285?text=Salam%20Saya%20nak%20check%20aircond" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-full font-bold transition-all hover:scale-105 shadow-lg shadow-green-500/25">
              <WhatsAppIcon className="h-6 w-6" />
              <span>WHATSAPP KAMI</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
