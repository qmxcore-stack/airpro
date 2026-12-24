import { motion } from "motion/react";
import { MessageCircle, MapPin, Wind } from "lucide-react";
import { ReliableImage } from "./ReliableImage";
import logoWebp from "../assets/images/airpro-logo.webp";
import logoPng from "../assets/images/airpro-logo.png";

export function Contact() {
  return (
    <>
      <section id="contact" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Coverage Area Full Width */}
          <div className="bg-white rounded-[2rem] p-8 md:p-12 text-slate-900 flex flex-col relative overflow-hidden shadow-sm border border-slate-200">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <MapPin className="w-64 h-64" />
            </div>

            <div className="relative z-10 flex-1">
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="h-px bg-blue-200 w-12 hidden md:block"></div>
                <p className="text-blue-600 font-bold tracking-widest uppercase text-sm">KAWASAN SERVIS</p>
                <div className="h-px bg-blue-200 w-12 hidden md:block"></div>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-center text-slate-900 tracking-tight">Kami Datang Ke Kawasan KL & Selangor</h2>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="text-center flex flex-col items-center">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 border-b border-slate-100 pb-3 flex items-center justify-center gap-2 w-full text-center">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    Kuala Lumpur
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm mt-4 text-center">
                    Bangsar • Bukit Jalil • Bukit Bintang • Kepong • Pudu • Sentul • Setapak • Setiawangsa • Sri Petaling • Sungai Besi • OUG • Wangsa Maju dan kawasan sekitar.
                  </p>
                </div>
                
                <div className="text-center flex flex-col items-center">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 border-b border-slate-100 pb-3 flex items-center justify-center gap-2 w-full text-center">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    Petaling Jaya & Sekitarnya
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm mt-4 text-center">
                    Ara Damansara • Bandar Sunway • Bandar Utama • Damansara • Kelana Jaya • Kota Damansara • Mutiara Damansara • Mont Kiara • Sri Hartamas • Tropicana • TTDI dan kawasan sekitar.
                  </p>
                </div>

                <div className="text-center flex flex-col items-center">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 border-b border-slate-100 pb-3 flex items-center justify-center gap-2 w-full text-center">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    Selangor
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm mt-4 text-center">
                    Cheras • Balakong • Ampang • Batu Caves • Kajang • Bangi • Semenyih • Seri Kembangan • Puchong • Klang • Shah Alam • Setia Alam • Subang Jaya dan kawasan sekitar.
                  </p>
                </div>
                
                <div className="text-center flex flex-col items-center">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center justify-center gap-2 border-b border-slate-100 pb-3 w-full text-center">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    Putrajaya & Cyberjaya
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm mt-4 text-center">
                    Presint 1 hingga 20 • Cyberjaya Flagship Zone dan kawasan sekitar.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-slate-100 text-sm text-slate-500 italic text-center relative z-10">
              Kalau kawasan anda tak tersenarai, boleh tanya kami. Ada kawasan yang masih boleh kami datang bergantung kepada lokasi dan jadual.
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-50/50 text-slate-900 py-12 border-t border-blue-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-blue-200/50 via-blue-50/50 to-blue-50/50"></div>
        
        <div className="container mx-auto px-4 text-center max-w-4xl relative z-10 flex flex-col items-center">
          <div className="flex items-center justify-center mb-4">
            <ReliableImage
              src={logoPng}
              webpSrc={logoWebp}
              alt="AirPro Logo"
              width={480}
              height={320}
              className="h-16 md:h-24 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
              fallbackContent={
                <span className="text-3xl font-black text-[#0a4aa8] tracking-tight">AirPro</span>
              }
            />
          </div>
          <p className="text-slate-600 font-semibold tracking-widest uppercase text-sm mb-8">Pasang • Servis • Baiki Aircond</p>
          <p className="text-slate-600 text-sm">© {new Date().getFullYear()} AirPro. Hak cipta terpelihara.</p>
        </div>
      </footer>
    </>
  );
}
