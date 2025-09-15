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
  Star,
} from "lucide-react";

interface CreativeTemplateProps {
  data: ResumeData;
}

export function CreativeTemplate({ data }: CreativeTemplateProps) {
  const getSkillStars = (index: number) => {
    const levels = [5, 4, 5, 3, 4, 5, 4, 3, 5, 4];
    return levels[index % levels.length] || 4;
  };

  return (
    <div className="w-full h-full font-sans bg-white">
      {/* Artistic Header */}
      <div className="relative bg-gradient-to-br from-[#24285c] via-purple-600 to-pink-500 p-8 text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-16 -translate-x-16"></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-white/5 rounded-full -translate-x-12 -translate-y-12"></div>

        <div className="relative z-10">
          <div className="text-center">
            <div className="w-24 h-24 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center backdrop-blur-sm">
              <User className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-2">
              {data.personal.name || "Your Name"}
            </h1>
            <p className="text-xl text-white/90 mb-6">
              {data.personal.title || "Creative Professional"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-0">
        {/* Left Sidebar */}
        <div className="col-span-2 bg-gray-50 p-6 space-y-6">
          {/* Contact */}
          <div>
            <h2 className="text-lg font-bold text-[#24285c] mb-4 flex items-center gap-2">
              <div className="w-6 h-6 bg-[#24285c] rounded-full flex items-center justify-center">
                <Mail className="w-3 h-3 text-white" />
              </div>
              Contact
            </h2>
            <div className="space-y-3 text-sm">
              {data.personal.email && (
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#24285c]" />
                  <span className="text-gray-700">{data.personal.email}</span>
                </div>
              )}
              {data.personal.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#24285c]" />
                  <span className="text-gray-700">{data.personal.phone}</span>
                </div>
              )}
              {data.personal.location && (
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#24285c]" />
                  <span className="text-gray-700">
                    {data.personal.location}
                  </span>
                </div>
              )}
              {data.personal.website && (
                <div className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-[#24285c]" />
                  <span className="text-gray-700">{data.personal.website}</span>
                </div>
              )}
            </div>
          </div>

          {/* Skills with Star Rating */}
          {data.skills.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-[#24285c] mb-4 flex items-center gap-2">
                <div className="w-6 h-6 bg-[#24285c] rounded-full flex items-center justify-center">
                  <Award className="w-3 h-3 text-white" />
                </div>
                Skills
              </h2>
              <div className="space-y-3">
                {data.skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-900">
                        {skill}
                      </span>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < getSkillStars(index)
                              ? "text-[#24285c] fill-current"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {data.personal.languages && (
            <div>
              <h2 className="text-lg font-bold text-[#24285c] mb-4 flex items-center gap-2">
                <div className="w-6 h-6 bg-[#24285c] rounded-full flex items-center justify-center">
                  <Languages className="w-3 h-3 text-white" />
                </div>
                Languages
              </h2>
              <div className="bg-white rounded-lg p-4 border-l-4 border-[#24285c]">
                <p className="text-gray-700 text-sm">
                  {data.personal.languages}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Content */}
        <div className="col-span-3 p-8 space-y-8">
          {/* About Me */}
          {data.personal.summary && (
            <div>
              <h2 className="text-2xl font-bold text-[#24285c] mb-4 flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-[#24285c] to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                About Me
              </h2>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border-l-4 border-[#24285c]">
                <p className="text-gray-700 leading-relaxed">
                  {data.personal.summary}
                </p>
              </div>
            </div>
          )}

          {/* Experience */}
          {data.experience.length > 0 &&
            data.experience.some((exp) => exp.company || exp.position) && (
              <div>
                <h2 className="text-2xl font-bold text-[#24285c] mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-[#24285c] to-purple-600 rounded-full flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-white" />
                  </div>
                  Experience
                </h2>
                <div className="space-y-6">
                  {data.experience
                    .filter((exp) => exp.company || exp.position)
                    .map((exp, index) => (
                      <div key={index} className="relative">
                        <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-[#24285c] to-purple-400 rounded-full"></div>
                        <div className="absolute -left-2 top-2 w-5 h-5 bg-[#24285c] rounded-full border-2 border-white"></div>

                        <div className="ml-8 bg-white rounded-lg p-6 shadow-md border border-gray-100">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="text-lg font-bold text-gray-900">
                                {exp.position || "Position"}
                              </h3>
                              <p className="text-[#24285c] font-semibold">
                                {exp.company || "Company"}
                              </p>
                            </div>
                            <div className="bg-gradient-to-r from-[#24285c] to-purple-600 text-white px-3 py-1 rounded-full text-sm">
                              {exp.startDate || "Start"} -{" "}
                              {exp.endDate || "End"}
                            </div>
                          </div>
                          <p className="text-gray-700 text-sm leading-relaxed">
                            {exp.description || "Description"}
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
                <h2 className="text-2xl font-bold text-[#24285c] mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-[#24285c] to-purple-600 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-white" />
                  </div>
                  Education
                </h2>
                <div className="grid gap-4">
                  {data.education
                    .filter((edu) => edu.institution || edu.degree)
                    .map((edu, index) => (
                      <div
                        key={index}
                        className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border-l-4 border-[#24285c]"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-bold text-gray-900">
                              {edu.degree || "Degree"}
                            </h3>
                            <p className="text-[#24285c] font-semibold">
                              {edu.institution || "Institution"}
                            </p>
                            <p className="text-gray-600 text-sm">
                              {edu.field || "Field of Study"}
                            </p>
                          </div>
                          <div className="text-sm text-gray-500">
                            {edu.startDate || "Start"} - {edu.endDate || "End"}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
