import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-48">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10">
            <div className="absolute top-0 left-10 w-64 h-64 bg-primary rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-7xl font-bold font-outfit tracking-tight mb-6">
              <span className="text-primary">Yachay</span> <span className="text-secondary">Qhichwa</span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/70 max-w-2xl mx-auto mb-10 leading-relaxed">
              Aprende Quechua de una manera interactiva y moderna. 
              Conéctate con la sabiduría ancestral de los Andes a través del lenguaje.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/register" className="btn-primary text-lg px-10">
                Empezar a aprender
              </Link>
              <Link 
                href="/lessons" 
                className="px-10 py-3 rounded-xl border-2 border-border font-bold hover:bg-white dark:hover:bg-zinc-800 transition-colors flex items-center justify-center"
              >
                Ver lecciones
              </Link>
            </div>

            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { label: "Interactivo", icon: "✨" },
                { label: "Cultural", icon: "🏔️" },
                { label: "Moderno", icon: "📱" },
                { label: "Gratis", icon: "🎁" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center">
                  <span className="text-4xl mb-2">{item.icon}</span>
                  <span className="font-bold text-sm text-foreground/60">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Culture Section */}
        <section className="bg-primary/5 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-6">
                  Preservando una herencia viva
                </h2>
                <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                  El Quechua es más que un idioma; es una forma de ver el mundo. 
                  Nuestra plataforma combina técnicas pedagógicas modernas con 
                  un contexto cultural auténtico para darte una comprensión profunda 
                  del Runa Simi.
                </p>
                <ul className="space-y-4">
                  {[
                    "Experiencia de aprendizaje gamificada",
                    "Guías de pronunciación nativa",
                    "Perspectivas culturales profundas",
                    "Sigue tu progreso diario",
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="font-medium">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative aspect-square rounded-3xl bg-primary/10 overflow-hidden border-8 border-white dark:border-zinc-800 shadow-2xl flex items-center justify-center text-8xl animate-float">
                🏔️
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white dark:bg-zinc-950 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-foreground/50 text-sm">
            © {new Date().getFullYear()} Yachay Qhichwa. Built with ❤️ for the Andean culture.
          </p>
        </div>
      </footer>
    </div>
  );
}
