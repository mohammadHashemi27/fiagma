export const HeaderSect2 = () => {
  return (
    <section className="bg-white dark:bg-slate-900 py-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* متن */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Build modern & powerful websites
          </h2>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui,
            expedita molestiae voluptatum sequi necessitatibus doloribus. Nisi
            quod reprehenderit commodi illo ea. Consectetur vero harum, quo
            debitis molestias dicta quos enim.
          </p>

          <button className="inline-flex items-center rounded-xl bg-lime-400 px-6 py-3 text-sm font-semibold text-black hover:bg-lime-300 transition">
            Get Started
          </button>
        </div>

        {/* تصویر */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/src/Illustration.png"
            alt="Illustration"
            className="w-full max-w-md"
          />
        </div>
      </div>
      <img src="/src/Logotypes@2x.png" />
    </section>
  );
};
