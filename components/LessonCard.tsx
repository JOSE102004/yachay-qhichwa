import Link from "next/link";
import { Lesson } from "@/lib/lessons";

interface LessonCardProps {
  lesson: Lesson;
}

export default function LessonCard({ lesson }: LessonCardProps) {
  const categoryColors = {
    Saludos: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    Números: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    Frases: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    Vocabulario: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  };

  return (
    <Link href={`/lessons/${lesson.id}`} className="group">
      <div className="card-premium h-full flex flex-col hover:border-primary transition-all">
        <div className="flex justify-between items-start mb-4">
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${categoryColors[lesson.category]}`}>
            {lesson.category}
          </span>
          <span className="text-xs font-medium text-foreground/50">
            {lesson.level}
          </span>
        </div>
        <h3 className="text-lg font-bold font-outfit mb-2 group-hover:text-primary transition-colors">
          {lesson.title}
        </h3>
        <p className="text-sm text-foreground/70 mb-4 flex-grow">
          {lesson.description}
        </p>
        <div className="flex items-center text-primary font-bold text-sm">
          Empezar Lección
          <svg
            className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
