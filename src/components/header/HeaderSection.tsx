import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function HeroSection() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <>
      <div className="bg-white dark:bg-slate-900 shadow-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <section className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img
                src="/src/Property 1=Default.png"
                alt="logo"
                className="h-10 w-auto transition dark:invert dark:brightness-200"
              />
            </div>

            {/* Nav */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700 dark:text-gray-300">
              {["About Us", "Services", "Use Case", "Blog"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="hover:text-lime-500 transition"
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Dark mode toggle */}
              <button
                onClick={() => setDark(!dark)}
                className="rounded-xl border border-gray-300 dark:border-slate-700 p-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition"
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <button className="hidden sm:inline-flex rounded-xl border border-gray-300 dark:border-slate-700 px-4 py-2 text-sm dark:text-white hover:bg-gray-100 dark:hover:bg-slate-800 transition">
                Menu
              </button>

              <button className="rounded-xl bg-lime-400 px-5 py-2 text-sm font-semibold text-black hover:bg-lime-300 transition">
                Request
              </button>
            </div>
          </section>
        </div>
      </div>
    
    </>
  );
}
