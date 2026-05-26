import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";

const courseDetails = [
  { id: 1, name: "Varma" },
  { id: 2, name: "Varma Thokkanam" },
  { id: 3, name: "Varma Kalai" },
  { id: 4, name: "Varma Therapy" },
  { id: 5, name: "Yoga" },
  { id: 6, name: "Naturopathy" },
  { id: 7, name: "Panchakarma" },
  { id: 8, name: "Foot Reflexology Therapy" },
  { id: 9, name: "Herbal Medicine" },
  { id: 10, name: "Herbal Medicine Production" },
  { id: 11, name: "Herbal Medicine Manufacturing" },
  { id: 12, name: "Massage Therapy" },
  { id: 13, name: "Foot Massage & Reflexology" },
  { id: 14, name: "Holistic Healing" },
  { id: 15, name: "Flower Medicine" },
  { id: 16, name: "Nutrition" },
  { id: 17, name: "Dietitian" },
  { id: 18, name: "Neuropathy Medicine Therapy" },
  { id: 19, name: "Nutritional Supplements Therapy" },
  { id: 20, name: "Food Supplements Therapy" },
  { id: 21, name: "Dietary Supplements & Nutraceuticals Therapy" },
  { id: 22, name: "Aura Healing & Aura Scanning Therapy" },
  { id: 23, name: "Traditional Herbal Medicine Therapy" },
];

export default function UniversitySkillProgram() {
  useEffect(() => {
    document.title = "University Skill Program";
    window.scrollTo(0, 0);
  }, []);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/courses.xlsx";       
    link.download = "University-Skill-Programs.xlsx"; 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <div className=" min-h-screen px-6 py-20">
      
      {/* Header */}
      <div className="max-w-3xl mx-auto! text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-semibold text-slate-900 mb-4">
          University Skill Program
        </h1>
        <p className="text-slate-600 text-lg leading-relaxed">
          Learn traditional healing systems and modern wellness practices through
          simple, practical, and professional training programs.
        </p>
      </div>

      {/* Courses */}
  {/* Courses */}
<div className="max-w-4xl mx-auto! mb-16">
  <div className="flex justify-between items-center mb-6!">
    <h2 className="text-xl font-medium text-slate-800">
      Courses
    </h2>
    <span className="text-sm text-slate-500">
      {courseDetails.length} programs
    </span>
  </div>

  <div className="border border-slate-300">
    {/* Header */}
    <div className="grid grid-cols-2 bg-slate-100  text-slate-800 font-medium">
      <div className="p-3! border-r border-slate-300">Course Name</div>
      <div className="p-3! text-center!">Specialization</div>
    </div>

    {/* Rows */}
    {courseDetails.map((course, index) => (
      <div
        key={course.id}
        className="grid grid-cols-2 border-t  border-slate-300"
      >
        <div className="p-3! border-r border-slate-300">
          {course.name}
        </div>
        <div className="p-3 text-slate-600 flex! justify-center! items-center!">
          Certification Program
        </div>
      </div>
    ))}
  </div>
</div>

<div className="my-10! flex flex-col items-center gap-3">
          <button
            onClick={handleDownload}
            className="flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white px-8! py-4! rounded-xl font-medium text-lg transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
          >
            <Download size={24} />
            Download Full Course List (Excel)
          </button>

          
        </div>


     
    </div>
  );
}