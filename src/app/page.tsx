import Navbar from "@/components/Navbar";
import { CheckCircle, GraduationCap, Users, Video } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="px-8 py-20 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-6 text-center lg:text-left">
          <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
            Kuasai Masa Depanmu dengan <span className="text-blue-600">BimbelCerdas</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Belajar lebih efektif dengan mentor berpengalaman, kurikulum terupdate, 
            dan metode interaktif yang dirancang khusus untuk kesuksesan akademismu.
          </p>
          <div className="flex gap-4 justify-center lg:justify-start">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition text-lg">
              Mulai Belajar Sekarang
            </button>
            <button className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition text-lg">
              Lihat Program
            </button>
          </div>
        </div>
        
        <div className="flex-1 w-full max-w-md bg-blue-100 h-80 rounded-3xl flex items-center justify-center relative">
           <GraduationCap size={120} className="text-blue-600 opacity-80" />
           <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-full"><CheckCircle className="text-green-600" /></div>
              <span className="font-semibold text-slate-800">10k+ Siswa Lulus PTN</span>
           </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Mengapa Memilih Kami?</h2>
            <p className="text-slate-500 mt-2">Solusi terbaik untuk peningkatan nilai raport dan ujian masuk perguruan tinggi.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Users className="text-blue-600" />}
              title="Mentor Ahli"
              desc="Diajar langsung oleh lulusan universitas ternama dengan metode yang mudah dimengerti."
            />
            <FeatureCard 
              icon={<Video className="text-blue-600" />}
              title="Kelas Interaktif"
              desc="Diskusi dua arah secara live dan rekaman materi yang bisa diakses kapan saja."
            />
            <FeatureCard 
              icon={<CheckCircle className="text-blue-600" />}
              title="Bank Soal Lengkap"
              desc="Ribuan latihan soal dengan pembahasan mendalam untuk mengasah kemampuanmu."
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:shadow-xl transition-all duration-300">
      <div className="mb-4 bg-white w-fit p-3 rounded-lg shadow-sm">{icon}</div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}