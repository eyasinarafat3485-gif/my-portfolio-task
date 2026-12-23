import React from "react";
import { GraduationCap } from "lucide-react";

const educationData = [
  {
    degree: "Bachelor of Arts (BA)",
    institution: "Dewangonj Kamil Madrasah",
    status: "Currently Studying",
    details: [{ label: "Department", value: "Arabic" }],
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Dewangonj Kamil Madrasah",
    status: "Completed",
    details: [
      { label: "Group", value: "General" },
      { label: "Passing Year", value: "2024" },
      { label: "Result", value: "GPA 5.00" },
    ],
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="p-6 bg-gradient-to-br from-pink-100 via-slate-100 dark:from-black dark:via-slate-800 w-[92%] max-w-7xl mx-auto my-10 rounded-3xl"
    >
      {/* Header */}
      <div className="mb-8">
        <p className="text-[15px] font-bold tracking-widest uppercase text-gray-800 dark:text-orange-500">
          EDUCATION
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mt-2">
          Academic <span className="text-red-500">Background</span>
        </h2>
      </div>

      {/* Education Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {educationData.map((item) => (
          <div
            key={item.degree}
            className="relative bg-white dark:bg-black rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 hover:border-red-500/60 dark:hover:border-red-500/60 p-5 md:p-6 transition-colors duration-300 overflow-hidden"
          >
            {/* Left Accent Border matching Experience cards */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500" />

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3 mb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-red-500/10 text-red-500 dark:text-orange-500 flex items-center justify-center mt-0.5">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-orange-500 leading-snug">
                    {item.degree}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-white/75 mt-1 font-medium">
                    {item.institution}
                  </p>
                </div>
              </div>

              <span className="inline-block w-fit text-xs sm:text-sm font-semibold text-red-500 dark:text-red-400 bg-red-500/15 px-3 py-1 rounded-full whitespace-nowrap shrink-0">
                {item.status}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 pl-0 sm:pl-[52px]">
              {item.details.map((detail) => (
                <span
                  key={detail.label}
                  className="text-xs sm:text-sm px-3 py-1 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300"
                >
                  <span className="font-semibold text-slate-800 dark:text-white">
                    {detail.label}:
                  </span>{" "}
                  {detail.value}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
