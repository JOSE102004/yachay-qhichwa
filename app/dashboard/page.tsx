import Link from "next/link";
import Navbar from "@/components/Navbar";
import ProgressBar from "@/components/ProgressBar";
import LessonCard from "@/components/LessonCard";
import { getLessons } from "@/lib/lessons";

export default async function Dashboard() {
  const lessons = await getLessons();
  
  // Mock user data
  const user = {
    name: "Inti",
    xp: 450,
    level: "Basic",
    progress: 35,
    completedLessons: 2,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-12">
          <h1 className="text-4xl font-bold font-outfit mb-2">
            ¡Allin hamuy, {user.name}!
          </h1>
          <p className="text-lg text-foreground/60">
            Bienvenido de nuevo. Estás yendo muy bien en tu viaje de aprendizaje.
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Progress Overview */}
          <div className="lg:col-span-2 space-y-8">
            <div className="card-premium">
              <h2 className="text-xl font-bold font-outfit mb-6">Progreso Actual</h2>
              <div className="space-y-6">
                <ProgressBar progress={user.progress} label="Completado del curso" showValue />
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
                  <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10">
                    <span className="block text-2xl font-bold text-primary">{user.xp}</span>
                    <span className="text-xs font-bold uppercase text-primary/60 tracking-wider">XP Total</span>
                  </div>
                  <div className="bg-secondary/5 p-4 rounded-2xl border border-secondary/10">
                    <span className="block text-2xl font-bold text-secondary">{user.completedLessons}</span>
                    <span className="text-xs font-bold uppercase text-secondary/60 tracking-wider">Lecciones</span>
                  </div>
                  <div className="bg-accent/5 p-4 rounded-2xl border border-accent/10">
                    <span className="block text-2xl font-bold text-accent">{user.level}</span>
                    <span className="text-xs font-bold uppercase text-accent/60 tracking-wider">Nivel Actual</span>
                  </div>
                </div>
              </div>
            </div>

            <section>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold font-outfit">Recomendado para ti</h2>
                <Link href="/lessons" className="text-primary font-bold hover:underline">Ver todo</Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {lessons.slice(0, 2).map((lesson) => (
                  <LessonCard key={lesson.id} lesson={lesson} />
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <div className="bg-primary text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <h3 className="text-xl font-bold mb-4">¿Sabías que?</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                El Quechua fue el idioma principal del Imperio Inca y actualmente es hablado por más de 8 millones de personas en los Andes.
              </p>
              <button className="bg-white text-primary font-bold px-4 py-2 rounded-xl text-sm hover:bg-zinc-100 transition-colors">
                Saber más
              </button>
            </div>

            <div className="card-premium">
              <h3 className="text-lg font-bold font-outfit mb-4">Racha Diaria</h3>
              <div className="flex gap-2">
                {["L", "M", "M", "J", "V", "S", "D"].map((day, i) => (
                  <div 
                    key={i} 
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      i < 3 ? "bg-accent text-white" : "bg-border text-foreground/30"
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>
              <p className="text-sm mt-4 text-foreground/60">¡Racha de 3 días! Sigue así 🔥</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
