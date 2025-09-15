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

interface ProfessionalTemplateProps {
  data: ResumeData;
}

export function ProfessionalTemplate({ data }: ProfessionalTemplateProps) {
  return (
    <div className="w-full h-full font-serif bg-white">
      {/* Header */}
      <div className="text-center border-b-4 border-[#24285c] pb-6 mb-8">
        <h1 className="text-4xl font-bold text-[#24285c] mb-2">
          {data.personal.name || "Your Name"}
        </h1>
        <p className="text-xl text-gray-700 mb-4">
          {data.personal.title || "Your Professional Title"}
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          {data.personal.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#24285c]" />
              <span>{data.personal.email}</span>
            </div>
          )}
          {data.personal.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#24285c]" />
              <span>{data.personal.phone}</span>
            </div>
          )}
          {data.personal.location && (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#24285c]" />
              <span>{data.personal.location}</span>
            </div>
          )}
          {data.personal.website && (
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#24285c]" />
              <span>{data.personal.website}</span>
            </div>
          )}
        </div>
      </div>

      <div className="px-8">
        {/* Professional Summary */}
        {data.personal.summary && (
          <div className="mb-8">
            <div className="bg-gray-50 border-l-4 border-[#24285c] p-6 rounded-r-lg">
              <div className="flex items-center gap-2 mb-3">
                <User className="w-5 h-5 text-[#24285c]" />
                <h2 className="text-lg font-bold text-[#24285c] uppercase tracking-wide">
                  Professional Summary
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed italic">
                {data.personal.summary}
              </p>
            </div>
          </div>
        )}

        {/* Experience */}
        {data.experience.length > 0 &&
          data.experience.some((exp) => exp.company || exp.position) && (
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-6">
                <Briefcase className="w-6 h-6 text-[#24285c]" />
                <h2 className="text-2xl font-bold text-[#24285c] uppercase tracking-wide">
                  Professional Experience
                </h2>
              </div>
              <div className="space-y-6">
                {data.experience
                  .filter((exp) => exp.company || exp.position)
                  .map((exp, index) => (
                    <div
                      key={index}
                      className="border-l-2 border-gray-200 pl-6 relative"
                    >
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-[#24285c] rounded-full"></div>

                      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">
                              {exp.position || "Position"}
                            </h3>
                            <p className="text-lg text-[#24285c] font-semibold">
                              {exp.company || "Company Name"}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="bg-[#24285c] text-white px-4 py-2 rounded-lg text-sm font-medium">
                              {exp.startDate || "Start Date"} -{" "}
                              {exp.endDate || "End Date"}
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                          {exp.description ||
                            "Job description and key achievements"}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

        {/* Education & Skills Grid */}
        <div className="grid grid-cols-2 gap-8">
          {/* Education */}
          {data.education.length > 0 &&
            data.education.some((edu) => edu.institution || edu.degree) && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <GraduationCap className="w-6 h-6 text-[#24285c]" />
                  <h2 className="text-xl font-bold text-[#24285c] uppercase tracking-wide">
                    Education
                  </h2>
                </div>
                <div className="space-y-4">
                  {data.education
                    .filter((edu) => edu.institution || edu.degree)
                    .map((edu, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 rounded-lg p-4 border-l-4 border-[#24285c]"
                      >
                        <h3 className="text-lg font-bold text-gray-900">
                          {edu.degree || "Degree"}
                        </h3>
                        <p className="text-[#24285c] font-semibold">
                          {edu.institution || "Institution"}
                        </p>
                        <div className="flex justify-between items-center mt-2">
                          <p className="text-gray-600 text-sm">
                            {edu.field || "Field of Study"}
                          </p>
                          <p className="text-sm text-gray-500">
                            {edu.startDate || "Start"} - {edu.endDate || "End"}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

          {/* Skills & Languages */}
          <div className="space-y-8">
            {data.skills.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Award className="w-6 h-6 text-[#24285c]" />
                  <h2 className="text-xl font-bold text-[#24285c] uppercase tracking-wide">
                    Core Skills
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {data.skills.map((skill, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#24285c] rounded-full"></div>
                      <span className="text-sm text-gray-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {data.personal.languages && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Languages className="w-6 h-6 text-[#24285c]" />
                  <h2 className="text-xl font-bold text-[#24285c] uppercase tracking-wide">
                    Languages
                  </h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-[#24285c]">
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
