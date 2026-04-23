import { Globe, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#fcfdfd] border-t border-slate-100 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">Sraya</h2>
            <p className="text-sm text-slate-500 leading-relaxed font-medium mb-8 pr-4">
              Solusi integrasi HR masa depan. Membangun fondasi digital elegan untuk manajemen data personal dan profesional.
            </p>
            <div className="flex items-center gap-4 text-slate-400">
              <a href="https://apta.id" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Globe className="w-5 h-5" /></a>
              <a href="mailto:info@apta.id" className="hover:text-primary transition-colors"><Mail className="w-5 h-5" /></a>
              <a href="https://wa.me/628118622782" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Phone className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h3 className="text-xs font-bold text-slate-800 tracking-widest uppercase mb-6">Produk</h3>
            <ul className="space-y-4">
              <li><a href="#entity-logic" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors">Unified Profile</a></li>
              <li><a href="#features" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors">Ekosistem Karyawan</a></li>
              <li><a href="#cv-generator" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors">Generator CV</a></li>
              <li><a href="#tech-stack" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors">Arsitektur</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h3 className="text-xs font-bold text-slate-800 tracking-widest uppercase mb-6">Perusahaan</h3>
            <ul className="space-y-4">
              <li><a href="https://apta.id" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors">Tentang Kami</a></li>
              <li><a href="https://apta.id/about-us" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors">Karir</a></li>
              <li><a href="https://apta.id/blog" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors">Blog</a></li>
              <li><a href="https://apta.id/aptaworks-academy" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors">Aptaworks Academy</a></li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div>
            <h3 className="text-xs font-bold text-slate-800 tracking-widest uppercase mb-6">Bantuan</h3>
            <ul className="space-y-4">
              <li><a href="https://apta.id/about-us" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors">Pusat Bantuan</a></li>
              <li><a href="https://apta.id/our-services" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors">Layanan Kami</a></li>
              <li><a href="https://apta.id/about-us" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors">Kontak Support</a></li>
              <li><a href="https://apta.id/our-works" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors">Karya Kami</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">
            &copy; 2026 Sraya Inc. Semua hak dilindungi.
          </p>
          <div className="flex gap-6">
            <a href="https://id.linkedin.com/company/aptaworks" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-slate-400 hover:text-primary uppercase tracking-wide transition-colors">LinkedIn</a>
            <a href="https://www.instagram.com/aptaworks/" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-slate-400 hover:text-primary uppercase tracking-wide transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
