import { motion } from "motion/react";

const process = [
  { num: "01", title: "Tengok Keadaan Unit", desc: "Kami periksa unit indoor dan outdoor serta keadaan keseluruhan sistem." },
  { num: "02", title: "Cari Punca", desc: "Daripada keadaan aircond, kami cuba kenal pasti apa yang menyebabkan masalah tersebut." },
  { num: "03", title: "Terangkan Kepada Customer", desc: "Kami terangkan apa yang kami jumpa dan apa pilihan yang ada." },
  { num: "04", title: "Customer Buat Keputusan", desc: "Kalau perlu repair, kami akan terangkan dahulu. Kalau belum perlu, tak perlu paksa." },
  { num: "05", title: "Buat Kerja Yang Diperlukan", desc: "Bila customer dah setuju, barulah kerja servis atau repair dilakukan." }
];

export function Pricing() {
  return (
    <>
      {/* Harga */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">HARGA</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Beberapa Harga Asas Untuk Rujukan</h2>
            <p className="text-slate-600 text-lg">Kami letakkan beberapa harga supaya anda ada gambaran awal sebelum bertanya.</p>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr className="bg-slate-100/50">
                  <th className="py-5 px-6 font-bold text-slate-900 border-b border-slate-200 uppercase text-xs tracking-wider text-center">Servis</th>
                  <th className="py-5 px-6 font-bold text-slate-900 border-b border-slate-200 text-center uppercase text-xs tracking-wider">Harga</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-5 px-6 text-center">General Cleaning — Wall Mounted</td>
                  <td className="py-5 px-6 text-center font-semibold">RM120/unit</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-5 px-6 text-center">General Cleaning — Cassette/Ceiling</td>
                  <td className="py-5 px-6 text-center font-semibold">RM180/unit</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-5 px-6 text-center">Chemical Cleaning — Wall Mounted</td>
                  <td className="py-5 px-6 text-center font-semibold">RM180/unit</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-5 px-6 text-center">Chemical Cleaning — Cassette/Ceiling</td>
                  <td className="py-5 px-6 text-center font-semibold">RM350/unit</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-5 px-6 text-center">Installation — 1.0 HP</td>
                  <td className="py-5 px-6 text-center font-semibold">RM280</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-5 px-6 text-center">Installation — 1.5 HP</td>
                  <td className="py-5 px-6 text-center font-semibold">RM300</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-5 px-6 text-center">Installation — 2.0 HP</td>
                  <td className="py-5 px-6 text-center font-semibold">RM350</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="py-5 px-6 text-center">Troubleshooting</td>
                  <td className="py-5 px-6 text-center font-semibold">Dari RM80</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
