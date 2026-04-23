import { motion } from 'framer-motion';
import { Atom, Server, ShieldCheck, Cpu } from 'lucide-react';

const techStack = [
  {
    name: 'React TypeScript',
    category: 'Dynamic Front-End Architecture',
    desc: 'Dibangun di atas ekosistem React modern dengan TypeScript strict-mode. Menjamin aplikasi berjalan tanpa cacat (bug-free) dengan interaksi pengguna yang instan bernuansa 60-FPS.',
    icon: Atom,
    color: 'text-cyan-600',
    bg: 'bg-cyan-50',
    border: 'border-cyan-100',
    features: ['Type-Safe', 'Komponen Modular', 'State Management Edge']
  },
  {
    name: 'Golang Microservices',
    category: 'High-Performance Back-End',
    desc: 'Semua pemrosesan data karyawan ditangani oleh arsitektur Golang. Didesain khusus untuk menyajikan konkurensi tingkat tinggi, latensi sub-milidetik, serta stabilitas enterprise absolut.',
    icon: Server,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    features: ['Ribuan Request/Detik', 'Goroutines', 'Keamanan Terenkripsi']
  },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-32 bg-slate-50/50 relative overflow-hidden border-t border-slate-100">
      {/* Background Ambient Glows for Light Mode */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] opacity-60 -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[100px] opacity-60 -z-10 pointer-events-none" />

      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-500 shadow-sm text-xs font-bold uppercase tracking-widest mb-6">
              <Cpu className="w-3.5 h-3.5" /> Arsitektur Kelas Dunia
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 tracking-tight"
          >
            Dibangun Tanpa <span className="text-primary">Kompromi.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
            className="text-center text-slate-500 text-lg max-w-2xl mx-auto"
          >
            Sraya meninggalkan tumpukan kode lama dan beralih menggunakan standar teknologi enterprise masa depan. Sangat cepat, stabil, dan aman.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {techStack.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.2 }}
              className="bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden group hover:border-primary/20 hover:shadow-2xl transition-all duration-300"
            >
              {/* Highlight gradient line on top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className={`w-16 h-16 rounded-2xl ${tech.bg} ${tech.border} border flex items-center justify-center mb-8`}>
                <tech.icon className={`w-8 h-8 ${tech.color}`} />
              </div>
              
              <h3 className="font-bold text-2xl text-slate-900 mb-2">{tech.name}</h3>
              <p className={`text-xs font-bold uppercase tracking-wider mb-6 ${tech.color}`}>
                {tech.category}
              </p>
              
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                {tech.desc}
              </p>

              <div className="space-y-3">
                {tech.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-700 text-sm font-medium">
                    <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center">
                      <ShieldCheck className="w-3 h-3 text-primary" />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
