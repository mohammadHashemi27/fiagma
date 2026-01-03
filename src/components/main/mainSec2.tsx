export const MainSec2 = () => {
  return (
    <>
      {/* کارت اصلی */}
      <div className="relative flex flex-col-reverse lg:flex-row items-center justify-between bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 lg:p-12 gap-8 transition-colors duration-500">
        {/* متن و دکمه */}
        <section className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-3xl lg:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Let's make things happen
          </h1>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Contact us today to learn more about how our digital marketing
            services can help your business grow and succeed online.
          </p>
          <button className="bg-lime-500 hover:bg-lime-600 dark:bg-lime-600 dark:hover:bg-lime-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-300">
            Get your free proposal
          </button>
        </section>

        {/* تصویر */}
        <section className="lg:w-1/2 flex justify-center">
          <img
            src="/src/Frame 19.png"
            alt="Illustration"
            className="w-full max-w-md object-contain rounded-xl"
          />
        </section>
      </div>
    </>
  );
};
