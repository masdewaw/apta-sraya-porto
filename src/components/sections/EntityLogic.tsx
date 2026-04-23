import { motion } from 'framer-motion';
import { User, Briefcase, GitBranch } from 'lucide-react';

export default function EntityLogic() {
  return (
    <section id="entity-logic" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Arsitektur Berpusat Pada Manusia</h2>
          <p className="text-muted-foreground text-lg">
            Sraya memperkenalkan paradigma baru dalam sistem HRIS. "Setiap Employee adalah Profile, tapi tidak semua Profile adalah Employee."
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto h-[400px] flex items-center justify-center">
          {/* Connection Lines */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <svg className="w-full h-full absolute" style={{ zIndex: 0 }}>
               <motion.path 
                 initial={{ pathLength: 0, opacity: 0 }}
                 whileInView={{ pathLength: 1, opacity: 0.3 }}
                 transition={{ duration: 1.5, delay: 0.5 }}
                 viewport={{ once: true }}
                 d="M 25% 50% L 75% 50%" 
                 stroke="#7B1E26" 
                 strokeWidth="3"
                 strokeDasharray="8 8"
                 fill="none" 
               />
             </svg>
          </div>

          <div className="w-full flex justify-between items-center relative z-10 px-8">
            
            {/* Profile Entity */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
              className="w-[280px] bg-white rounded-2xl shadow-xl border border-slate-100 p-8 text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <User className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Profile</h3>
              <p className="text-sm text-slate-500 mb-4">Entitas Induk</p>
              <ul className="text-left text-sm space-y-2 text-slate-600">
                <li>✓ Identitas Pribadi</li>
                <li>✓ Riwayat Hidup</li>
                <li>✓ Dokumen Legal</li>
                <li>✓ Keluarga</li>
              </ul>
            </motion.div>

            {/* Logical Operator */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="w-16 h-16 bg-white rounded-full shadow-lg border border-slate-100 flex items-center justify-center z-20"
            >
              <GitBranch className="w-6 h-6 text-primary" />
            </motion.div>

            {/* Employee Entity */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.3 }}
              className="w-[280px] bg-white rounded-2xl shadow-xl border border-primary/20 p-8 text-center ring-1 ring-primary/10"
            >
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/30">
                <Briefcase className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-primary">Employee</h3>
              <p className="text-sm text-slate-500 mb-4">Entitas Turunan</p>
              <ul className="text-left text-sm space-y-2 text-slate-600">
                <li>✓ Kontrak Kerja</li>
                <li>✓ Posisi & Jabatan</li>
                <li>✓ Kehadiran (Attendance)</li>
                <li>✓ Penggajian (Payroll)</li>
              </ul>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
