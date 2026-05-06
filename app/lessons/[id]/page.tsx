"use client";

import { useEffect, useState, use } from "react";
import { Lesson, getLessonById } from "@/lib/lessons";
import Navbar from "@/components/Navbar";
import Quiz from "@/components/Quiz";
import Link from "next/link";

export default function LessonDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [mode, setMode] = useState<"study" | "quiz" | "result">("study");
  const [score, setScore] = useState(0);

  useEffect(() => {
    getLessonById(id).then((data) => {
      if (data) setLesson(data);
    });
  }, [id]);

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const handleQuizComplete = (finalScore: number) => {
    setScore(finalScore);
    setMode("result");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow max-w-4xl mx-auto w-full px-4 py-12">
        <div className="mb-8 flex items-center gap-4">
          <Link href="/lessons" className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <h1 className="text-3xl font-bold font-outfit">{lesson.title}</h1>
            <p className="text-foreground/60">{lesson.level} • {lesson.category}</p>
          </div>
        </div>

        {mode === "study" && (
          <div className="space-y-12 animate-in fade-in duration-500">
            {/* Vocabulary Section */}
            <section>
              <h2 className="text-2xl font-bold font-outfit mb-6 flex items-center gap-2">
                <span>📚</span> Vocabulario
              </h2>
              <div className="grid gap-4">
                {lesson.vocabulary.map((item, idx) => (
                  <div key={idx} className="card-premium flex items-center justify-between group">
                    <div>
                      <p className="text-xl font-bold text-primary mb-1">{item.quechua}</p>
                      <p className="text-foreground/60">{item.spanish}</p>
                      {item.pronunciation && (
                        <p className="text-xs text-secondary mt-2 italic">Pronunciación: {item.pronunciation}</p>
                      )}
                    </div>
                    <button className="w-12 h-12 rounded-full bg-primary/5 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Cultural Notes */}
            <section className="bg-secondary/5 rounded-3xl p-8 border border-secondary/10">
              <h2 className="text-2xl font-bold font-outfit mb-4 flex items-center gap-2">
                <span>🏔️</span> Perspectivas Culturales
              </h2>
              <p className="text-lg leading-relaxed text-foreground/80 italic">
                &quot;{lesson.culturalNotes}&quot;
              </p>
            </section>

            <button
              onClick={() => setMode("quiz")}
              className="w-full btn-primary py-5 text-xl shadow-xl"
            >
              Empezar Cuestionario
            </button>
          </div>
        )}

        {mode === "quiz" && (
          <div className="animate-in slide-in-from-right-8 duration-500">
            <Quiz questions={lesson.quiz} onComplete={handleQuizComplete} />
          </div>
        )}

        {mode === "result" && (
          <div className="text-center py-12 animate-in zoom-in duration-500">
            <div className="text-8xl mb-6">🎉</div>
            <h2 className="text-4xl font-bold font-outfit mb-4">¡Lección Completada!</h2>
            <p className="text-xl text-foreground/60 mb-8">
              Puntuación: {score} de {lesson.quiz.length} puntos.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => setMode("study")}
                className="px-8 py-4 rounded-2xl border-2 border-border font-bold hover:bg-zinc-50 transition-colors"
              >
                Repasar Lección
              </button>
              <Link href="/dashboard" className="btn-primary px-8">
                Ir al Panel
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
