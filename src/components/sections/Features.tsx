import { motion } from 'framer-motion';
import { Fingerprint, Users2, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Fingerprint,
    title: 'Unified Profile',
    description: 'Satu profil sumber kebenaran untuk seluruh data personal Anda. Ubah data sekali, terbarui di semua sistem perusahaan.'
  },
  {
    icon: Users2,
    title: 'Family Enrollment',
    description: 'Mendaftarkan anggota keluarga (istri, anak, orang tua) secara langsung ke ekosistem untuk asuransi dan administrasi HR.'
  },
  {
    icon: ShieldCheck,
    title: 'Privasi Terjamin',
    description: 'Data karyawan dipisahkan secara tegas dari profil perusahaan, menjamin privasi Anda tetap utuh sekalipun status pekerjaan berubah.'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-shadow group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <item.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
