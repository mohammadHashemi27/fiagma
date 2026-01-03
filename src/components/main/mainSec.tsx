import { BsArrowUpRightCircleFill } from "react-icons/bs";

const items = [
  {
    title: "Search Engine Optimization",
    img: "/src/Illustration (1).png",
    bgClass:
      "bg-gradient-to-br from-lime-400 to-lime-500 dark:from-lime-600 dark:to-lime-700",
    textColor: "text-white",
    iconColor: "text-white",
  },
  {
    title: "Social Media Marketing",
    img: "/src/Illustration (2).png",
    bgClass:
      "bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-600",
    textColor: "text-lime-700 dark:text-lime-300",
    iconColor: "text-lime-700 dark:text-lime-300",
  },
  {
    title: "Web Design",
    img: "/src/Illustration (3).png",
    bgClass:
      "bg-gradient-to-br from-black to-gray-800 dark:from-gray-900 dark:to-black",
    textColor: "text-white",
    iconColor: "text-white",
  },
  {
    title: "Content Writing",
    img: "/src/Illustration (4).png",
    bgClass:
      "bg-gradient-to-br from-teal-200 to-teal-400 dark:from-teal-800 dark:to-teal-700",
    textColor: "text-gray-900 dark:text-white",
    iconColor: "text-gray-900 dark:text-white",
  },
  {
    title: "Email Marketing",
    img: "/src/Illustration (8).png",
    bgClass:
      "bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-600",
    textColor: "text-lime-700 dark:text-lime-300",
    iconColor: "text-lime-700 dark:text-lime-300",
  },
  {
    title: "Analytics",
    img: "/src/Illustration.png",
    bgClass:
      "bg-gradient-to-br from-black to-gray-800 dark:from-gray-900 dark:to-black",
    textColor: "text-white",
    iconColor: "text-white",
  },
];

export const MainSec = () => {
  return (
    <section className="dark:bg-slate-900 transition-colors duration-300 max-w-7xl mx-auto px-4 py-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <div
            key={i}
            className={`${item.bgClass} rounded-3xl p-6 flex justify-between items-end shadow-xl dark:shadow-none transition-transform transform hover:scale-105 duration-300`}
          >
            {/* سمت چپ متن */}
            <div className="flex flex-col justify-between h-full">
              {/* عنوان داخل div با بک‌گراند */}
              <div
                className={`mb-6 px-4 py-2 rounded-xl ${item.textColor} bg-white/20 dark:bg-black/30`}
              >
                <h3 className="text-lg font-bold">{item.title}</h3>
              </div>

              {/* لینک */}
              <a
                href="#"
                className={`flex items-center gap-2 text-sm font-semibold ${item.iconColor} hover:underline`}
              >
                Learn more
                <BsArrowUpRightCircleFill size={20} />
              </a>
            </div>

            {/* سمت راست عکس */}
            <div className="w-28 h-28 rounded-xl overflow-hidden flex items-center justify-center bg-white/20 dark:bg-black/20 shadow-inner">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover rounded-xl transform hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
