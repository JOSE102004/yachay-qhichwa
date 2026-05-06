import Navbar from "@/components/Navbar";
import LessonCard from "@/components/LessonCard";
import { getLessons } from "@/lib/lessons";

export default async function LessonsPage() {
  const lessons = await getLessons();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-12">
          <h1 className="text-4xl font-bold font-outfit mb-2">Lecciones de Quechua</h1>
          <p className="text-lg text-foreground/60">
            Elige una lección para comenzar tu viaje en el Runa Simi.
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
          
          {/* Coming Soon placeholders */}
          {[1, 2, 3].map((i) => (
            <div key={i} className="card-premium opacity-50 grayscale flex flex-col items-center justify-center border-dashed">
              <span className="text-4xl mb-2">🔒</span>
              <h3 className="font-bold">Próximamente</h3>
              <p className="text-xs">Nivel Bloqueado</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
