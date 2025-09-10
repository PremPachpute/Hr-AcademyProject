import React from "react";
import { ExternalLink, Monitor, Users, BookOpen, Award } from "lucide-react";

const Courses = () => {
  const courses = [
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Online Corporate Training",
      description:
        "Comprehensive online training programs for corporate professionals with a focus on results.",
      colorBg: "bg-blue-100",
      colorText: "text-blue-700",
      btnBg: "bg-blue-700",
      btnHover: "hover:bg-blue-800",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Sales Management Training",
      description:
        "Sales excellence programs led by industry experts to build competitive sales teams.",
      colorBg: "bg-green-100",
      colorText: "text-green-700",
      btnBg: "bg-green-700",
      btnHover: "hover:bg-green-800",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Executive Education Programs",
      description:
        "Partnered with Times Group to deliver executive education from premium management institutes.",
      url: "#",
      colorBg: "bg-yellow-100",
      colorText: "text-yellow-700",
      btnBg: "bg-yellow-700",
      btnHover: "hover:bg-yellow-800",
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Certification Programs",
      description:
        "Practical, hands-on certification programs for young professionals across multiple industries.",
      url: "#",
      colorBg: "bg-indigo-100",
      colorText: "text-indigo-700",
      btnBg: "bg-indigo-700",
      btnHover: "hover:bg-indigo-800",
    },
  ];

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            HR Courses & Programs
          </h2>
          <div className="w-20 h-1 bg-indigo-700 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-8 hover:shadow-xl transition-all duration-300"
            >
              <div
                className={`inline-flex items-center justify-center w-16 h-16 ${course.colorBg} rounded-full mb-6 ${course.colorText}`}
              >
                {course.icon}
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                {course.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {course.description}
              </p>
              <a
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center px-6 py-3 ${course.btnBg} text-white font-semibold rounded-lg ${course.btnHover} transition-colors duration-200`}
              >
                Learn More
                <ExternalLink className="ml-2 w-5 h-5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
