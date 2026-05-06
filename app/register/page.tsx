import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Register() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border-2 border-border shadow-xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-outfit text-primary mb-2">Crear Cuenta</h1>
            <p className="text-foreground/60">Empieza a aprender Quechua hoy</p>
          </div>

          <form className="space-y-6">
            <div>
              <label className="block text-sm font-bold mb-2">Nombre Completo</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary outline-none transition-colors"
                placeholder="Juan Pérez"
              />
            </div>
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
              Crear Cuenta
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-foreground/60">¿Ya tienes una cuenta? </span>
            <Link href="/login" className="text-primary font-bold hover:underline">
              Inicia sesión aquí
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
