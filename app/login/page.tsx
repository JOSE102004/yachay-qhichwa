import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Login() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border-2 border-border shadow-xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-outfit text-primary mb-2">Bienvenido de nuevo</h1>
            <p className="text-foreground/60">Continúa tu viaje en el Quechua</p>
          </div>

          <form className="space-y-6">
            <div>
              <label className="block text-sm font-bold mb-2">Correo Electrónico</label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary outline-none transition-colors"
                placeholder="correo@ejemplo.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Contraseña</label>
              <input
                type="password"
                className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button type="button" className="w-full btn-primary">
              Iniciar Sesión
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-foreground/60">¿No tienes una cuenta? </span>
            <Link href="/register" className="text-primary font-bold hover:underline">
              Regístrate aquí
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
