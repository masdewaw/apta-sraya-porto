import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download } from 'lucide-react';
import { Button } from '../ui/button';

export default function CVPreview() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setIsGenerated(true);
    }, 2000);
  };

  return (
    <section id="cv-generator" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 blur-3xl rounded-full" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Automated CV Generator</h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Ubah Profil Sraya Anda menjadi Curriculum Vitae profesional dalam satu klik. Sempurna untuk kebutuhan pendaftaran vendor, promosi, atau klien eksternal. Kami menyesuaikan *template* agar selalu elegan dan estetik.
              </p>
              
              <Button 
                size="lg" 
                onClick={handleGenerate}
                disabled={isGenerating}
                className="bg-white text-slate-900 hover:bg-slate-100 min-w-[200px]"
              >
                {isGenerating ? (
                  <span className="flex items-center gap-2">
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                      <FileText className="w-5 h-5" />
                    </motion.div>
                    Generating...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Coba Generate CV
                  </span>
                )}
              </Button>
            </motion.div>
          </div>
          
          <div className="flex-1 w-full max-w-lg">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[1/1.4] bg-white rounded-md p-6 shadow-2xl overflow-hidden"
            >
              {/* CV Mockup Data Content */}
              {isGenerated ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col text-slate-800">
                  <div className="flex justify-between items-start mb-6 border-b pb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-primary">Budi Santoso</h3>
                      <p className="text-sm font-medium text-slate-500">Senior HR Manager</p>
                      <p className="text-xs text-slate-400 mt-1">budi.santoso@example.com | +62 812-3456-7890</p>
                    </div>
                    <div className="w-16 h-16 rounded-full bg-slate-200 overflow-hidden border-2 border-primary/20">
                      <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Profile" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div>
                      <h4 className="text-sm font-bold border-b border-slate-100 pb-1 mb-2 text-primary">Pengalaman Kerja</h4>
                      <div className="mb-2">
                        <div className="flex justify-between items-baseline">
                          <p className="font-semibold text-sm">PT Teknologi Nusantara</p>
                          <span className="text-[10px] text-slate-500">2020 - Sekarang</span>
                        </div>
                        <p className="text-xs text-slate-600">Lead HR Business Partner</p>
                        <ul className="text-[10px] text-slate-500 list-disc ml-3 mt-1">
                          <li>Mengelola 500+ data karyawan menggunakan Sraya HRIS.</li>
                          <li>Meningkatkan efisiensi retensi talenta hingga 30%.</li>
                        </ul>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold border-b border-slate-100 pb-1 mb-2 text-primary">Keahlian</h4>
                      <div className="flex flex-wrap gap-1">
                        {['Talent Acquisition', 'Payroll', 'Performance Appraisal', 'Data Analytics'].map((skill, i) => (
                          <span key={i} className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="opacity-70 h-full flex flex-col">
                  <div className="flex justify-between items-start mb-8 text-slate-900">
                    <div>
                      <div className="w-32 h-6 bg-slate-200 rounded mb-2" />
                      <div className="w-24 h-4 bg-primary/20 rounded" />
                    </div>
                    <div className="w-16 h-16 bg-slate-200 rounded-full" />
                  </div>
                  
                  <div className="space-y-6 flex-1">
                    <div>
                      <div className="w-full h-px bg-slate-200 mb-4" />
                      <div className="w-20 h-4 bg-slate-200 rounded mb-3" />
                      <div className="w-full h-3 bg-slate-100 rounded mb-2" />
                      <div className="w-4/5 h-3 bg-slate-100 rounded mb-2" />
                      <div className="w-full h-3 bg-slate-100 rounded" />
                    </div>
                    <div>
                      <div className="w-full h-px bg-slate-200 mb-4" />
                      <div className="w-24 h-4 bg-slate-200 rounded mb-3" />
                      <div className="flex gap-4 mb-2">
                        <div className="w-1/4 h-3 bg-slate-100 rounded" />
                        <div className="w-3/4 h-3 bg-slate-100 rounded" />
                      </div>
                      <div className="flex gap-4">
                        <div className="w-1/4 h-3 bg-slate-100 rounded" />
                        <div className="w-3/4 h-3 bg-slate-100 rounded" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Laser Generation Scan Effect overlay */}
              {isGenerating && (
                <motion.div 
                  initial={{ top: '-10%' }}
                  animate={{ top: '110%' }}
                  transition={{ duration: 2, ease: 'linear' }}
                  className="absolute left-0 w-full h-[2px] bg-primary shadow-[0_0_20px_4px_rgba(123,30,38,0.5)] z-20 pointer-events-none" 
                />
              )}
              {isGenerating && (
                <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px] z-10" />
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
