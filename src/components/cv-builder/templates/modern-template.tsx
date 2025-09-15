import type { ResumeData } from "@/lib/resume-store";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  User,
  Briefcase,
  GraduationCap,
  Award,
  Languages,
} from "lucide-react";

interface ModernTemplateProps {
  data: ResumeData;
}

export function ModernTemplate({ data }: ModernTemplateProps) {
  const getSkillLevel = (index: number) => {
    // Simulate skill levels for visual appeal
    const levels = [85, 90, 75, 95, 80, 88, 92, 78, 85, 90];
    return levels[index % levels.length] || 85;
  };

  return (
    <div className="w-full h-full font-sans bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-[#24285c] to-[#3a4080] p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">
                {data.personal.name || "Your Name"}
              </h1>
              <p className="text-xl text-white/90">
                {data.personal.title || "Your Professional Title"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            {data.personal.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>{data.personal.email}</span>
              </div>
            )}
            {data.personal.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{data.personal.phone}</span>
              </div>
            )}
            {data.personal.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{data.personal.location}</span>
              </div>
            )}
            {data.personal.website && (
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                <span>{data.personal.website}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Professional Summary */}
        {data.personal.summary && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-[#24285c] rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl font-bold text-[#24285c]">
                Professional Summary
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed pl-11">
              {data.personal.summary}
            </p>
          </div>
        )}

        <div className="grid grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="col-span-2 space-y-8">
            {/* Experience */}
            {data.experience.length > 0 &&
              data.experience.some((exp) => exp.company || exp.position) && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 bg-[#24285c] rounded-full flex items-center justify-center">
                      <Briefcase className="w-4 h-4 text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-[#24285c]">
                      Professional Experience
                    </h2>
                  </div>
                  <div className="space-y-6 pl-11">
                    {data.experience
                      .filter((exp) => exp.company || exp.position)
                      .map((exp, index) => (
                        <div key={index} className="relative">
                          <div className="absolute -left-11 top-2 w-3 h-3 bg-[#24285c] rounded-full"></div>
                          {index <
                            data.experience.filter(
                              (exp) => exp.company || exp.position
                            ).length -
                              1 && (
                            <div className="absolute -left-9 top-5 w-px h-full bg-gray-200"></div>
                          )}

                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="text-lg font-bold text-gray-900">
                                {exp.position || "Position"}
                              </h3>
                              <span className="text-sm text-white bg-[#24285c] px-3 py-1 rounded-full">
                                {exp.startDate || "Start"} -{" "}
                                {exp.endDate || "End"}
                              </span>
                            </div>
                            <p className="text-[#24285c] font-semibold mb-2">
                              {exp.company || "Company Name"}
                            </p>
                            <p className="text-gray-700 text-sm leading-relaxed">
                              {exp.description ||
                                "Job description and achievements"}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

            {/* Education */}
            {data.education.length > 0 &&
              data.education.some((edu) => edu.institution || edu.degree) && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 bg-[#24285c] rounded-full flex items-center justify-center">
                      <GraduationCap className="w-4 h-4 text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-[#24285c]">
                      Education
                    </h2>
                  </div>
                  <div className="space-y-4 pl-11">
                    {data.education
                      .filter((edu) => edu.institution || edu.degree)
                      .map((edu, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-lg font-bold text-gray-900">
                              {edu.degree || "Degree"}
                            </h3>
                            <span className="text-sm text-white bg-[#24285c] px-3 py-1 rounded-full">
                              {edu.startDate || "Start"} -{" "}
                              {edu.endDate || "End"}
                            </span>
                          </div>
                          <p className="text-[#24285c] font-semibold">
                            {edu.institution || "Institution"}
                          </p>
                          <p className="text-gray-600 text-sm">
                            {edu.field || "Field of Study"}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              )}
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Skills */}
            {data.skills.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-[#24285c] rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="text-lg font-bold text-[#24285c]">Skills</h2>
                </div>
                <div className="space-y-4">
                  {data.skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-900">
                          {skill}
                        </span>
                        <span className="text-sm text-gray-500">
                          {getSkillLevel(index)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-[#24285c] to-[#3a4080] h-2 rounded-full transition-all duration-300"
                          style={{ width: `${getSkillLevel(index)}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Languages */}
            {data.personal.languages && (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-[#24285c] rounded-full flex items-center justify-center">
                    <Languages className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="text-lg font-bold text-[#24285c]">
                    Languages
                  </h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">{data.personal.languages}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
