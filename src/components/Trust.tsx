import { motion } from "motion/react";
import { Star } from "lucide-react";
import { ReliableImage } from "./ReliableImage";
import brandsWebp from "../assets/images/brands-logos.webp";
import brandsPng from "../assets/images/brands-logos.png";
import farisWebp from "../assets/images/avatar-faris.webp";
import farisJpg from "../assets/images/avatar-faris.jpg";
import aisyahWebp from "../assets/images/avatar-aisyah.webp";
import aisyahJpg from "../assets/images/avatar-aisyah.jpg";
import danielWebp from "../assets/images/avatar-daniel.webp";
import danielJpg from "../assets/images/avatar-daniel.jpg";
import amirulWebp from "../assets/images/avatar-amirul.webp";
import amirulJpg from "../assets/images/avatar-amirul.jpg";
import michelleWebp from "../assets/images/avatar-michelle.webp";
import michelleJpg from "../assets/images/avatar-michelle.jpg";

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const testimonials = [
  { name: "Muhammad Faris", initials: "MF", webp: farisWebp, image: farisJpg, text: "Technician datang ikut masa yang dijanjikan. Terangkan dulu masalah aircond dan apa yang perlu dibuat. Kerja pun kemas, tak terburu-buru." },
  { name: "Siti Aisyah", initials: "SA", webp: aisyahWebp, image: aisyahJpg, text: "Aircond rumah saya dah lama tak servis, memang banyak kotoran. Lepas buat cleaning, airflow rasa lebih baik. Staff pun senang nak berurusan." },
  { name: "Daniel Lim", initials: "DL", webp: danielWebp, image: danielJpg, text: "Good service and very professional. They checked the aircond properly before explaining the problem. Price was also reasonable." },
  { name: "Amirul Hakim", initials: "AH", webp: amirulWebp, image: amirulJpg, text: "Saya suka sebab technician tak terus suruh tukar barang. Dia check dulu dan explain apa masalahnya. Senang kita nak buat keputusan." },
  { name: "Michelle Tan", initials: "MT", webp: michelleWebp, image: michelleJpg, text: "Very responsive and easy to deal with. Technician arrived on time and completed the repair quite quickly. Will use their service again." }
];

export function Trust() {
  return (
    <div className="bg-slate-50">
      {/* Brands Section */}
      <section className="pt-24 pb-12 container mx-auto px-4 border-b border-slate-200/60">
        <div className="text-center mb-10">
          <p className="text-slate-500 font-semibold tracking-widest uppercase text-sm">Jenama Yang Biasa Kami Kendalikan</p>
        </div>
        <div className="flex justify-center max-w-5xl mx-auto transition-opacity duration-500">
          <ReliableImage
            src={brandsPng}
            webpSrc={brandsWebp}
            alt="Jenama Aircond Yang Dikendalikan"
            width={1599}
            height={313}
            pictureClassName="w-full block"
            className="w-full h-auto object-contain"
            fallbackContent={
              <p className="text-slate-600 font-semibold tracking-wider text-sm py-4">
                Daikin • Panasonic • Acson • York • Mitsubishi • Sharp • Midea • Haier • Samsung • Fujitsu • Carrier
              </p>
            }
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">APA KATA PELANGGAN</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Yang Pernah Guna Servis Kami</h2>
          <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto">Setiap rumah dan setiap aircond ada masalah yang berbeza. Ini antara pengalaman yang dikongsikan oleh pelanggan kami.</p>
          
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="bg-white px-5 py-3 rounded-full shadow-sm border border-slate-200 flex items-center gap-3">
              <GoogleIcon />
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-slate-900">4.9</span>
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
              </div>
              <span className="text-slate-600 text-sm font-medium border-l border-slate-300 pl-3">107+ ulasan</span>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center"
            >
              <div className="flex flex-col items-center gap-3 mb-5">
                <ReliableImage
                  src={t.image}
                  webpSrc={t.webp}
                  alt={t.name}
                  width={168}
                  height={168}
                  className="w-14 h-14 rounded-full shadow-sm mx-auto object-cover"
                  fallbackContent={
                    <div
                      role="img"
                      aria-label={t.name}
                      className="w-14 h-14 rounded-full shadow-sm mx-auto bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm"
                    >
                      {t.initials}
                    </div>
                  }
                />
                <div className="text-center">
                  <p className="font-bold text-slate-900 text-center">{t.name}</p>
                  <div className="flex justify-center text-amber-400 mt-1">
                    {[...Array(5)].map((_, idx) => <Star key={idx} className="h-4 w-4 fill-current" />)}
                  </div>
                </div>
              </div>
              <p className="text-slate-700 italic flex-1 text-base leading-relaxed text-center">"{t.text}"</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
