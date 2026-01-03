import { BsArrowUpRightCircleFill } from "react-icons/bs";

export const MainSec3 = () => {
  const cases = [
    {
      text: "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
    },
    {
      text: "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
    },
    {
      text: "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
    },
  ];

  return (
    <div className="w-full dark:bg-slate-800 rounded-3xl shadow-xl p-8 lg:p-12 transition-colors duration-500 space-y-8">
      {/* گرید کارت‌ها */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cases.map((item, idx) => (
          <a
            key={idx}
            href="#"
            className="flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-700 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 text-gray-900 dark:text-gray-200"
          >
            <p className="mb-4 text-sm lg:text-base leading-relaxed">
              {item.text}
            </p>
            <div className="flex items-center justify-end text-lime-500">
              Learn more <BsArrowUpRightCircleFill className="ml-2" size={20} />
            </div>
          </a>
        ))}
      </div>

      {/* کارت Our Working Process */}
      <div className="flex flex-col lg:flex-row items-center justify-between w-full bg-white dark:bg-slate-700 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 lg:p-12 gap-6">
        {/* دکمه سمت چپ */}
        <div className="flex-1 flex justify-center lg:justify-start">
          <button className="bg-lime-500 hover:bg-lime-600 text-black font-semibold px-6 py-3 rounded-2xl shadow-md transition-colors duration-300">
            Our Working Process
          </button>
        </div>

        {/* متن سمت راست */}
        <div className="flex-1 text-center lg:text-left">
          <p className="text-gray-700 dark:text-gray-300 text-sm lg:text-base leading-relaxed">
            Explore real-life examples of our proven digital marketing success{" "}
            <br />
            through our case studies.
          </p>
        </div>
      </div>
    </div>
  );
};
