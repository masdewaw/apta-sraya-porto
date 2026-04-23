import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { ArrowRight, LayoutDashboard, Users, UserCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background embellishments */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Memperkenalkan Sraya HRIS
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-6 leading-tight"
          >
            Satu Profil. <br />
            <span className="text-primary italic font-serif">Tak Terbatas</span> Potensinya.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.2 }}
            className="text-xl text-muted-foreground mb-10 leading-relaxed"
          >
            Platform HRIS pertama yang memisahkan identitas personal Anda dari status profesional. Milik Anda selamanya, dikelola dengan cara yang elegan.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" asChild className="w-full sm:w-auto shadow-xl shadow-primary/25 rounded-full px-8 transition-all hover:scale-[1.03] active:scale-95 duration-300">
              <a href="#entity-logic">
                Mulai Sekarang <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-8">
              Jadwalkan Demo
            </Button>
          </motion.div>
        </div>

        {/* Dashboard Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 60, damping: 25, delay: 0.4 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="rounded-2xl border border-border/50 bg-white/50 backdrop-blur-xl shadow-2xl p-2 md:p-4">
            <div className="rounded-xl border border-border bg-white overflow-hidden shadow-sm flex flex-col md:flex-row h-[400px] md:h-[600px]">
              {/* Sidebar */}
              <div className="hidden md:flex w-64 bg-slate-50 border-r border-border flex-col p-4">
                <div className="flex items-center gap-2 mb-8 px-2">
                  <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
                    <span className="text-white font-bold text-xs">S</span>
                  </div>
                  <span className="font-bold text-sm">Sraya Admin</span>
                </div>
                <div className="space-y-2">
                  {[
                    { icon: LayoutDashboard, label: 'Dashboard', active: true },
                    { icon: UserCircle, label: 'My Profile', active: false },
                    { icon: Users, label: 'Employees', active: false },
                  ].map((item, i) => (
                    <div key={i} className={`flex items-center gap-3 px-3 py-2 rounded-md ${item.active ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:bg-slate-100'}`}>
                      <item.icon className="h-4 w-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Main Content Area */}
              <div className="flex-1 p-6 bg-slate-50/50">
                <div className="h-8 w-48 bg-slate-200 rounded-md mb-6 animate-pulse"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-32 bg-white border border-slate-100 rounded-xl shadow-sm p-4">
                      <div className="h-4 w-20 bg-slate-100 rounded mb-4"></div>
                      <div className="h-8 w-16 bg-primary/10 rounded mb-2"></div>
                    </div>
                  ))}
                </div>
                <div className="h-64 bg-white border border-slate-100 rounded-xl shadow-sm"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
