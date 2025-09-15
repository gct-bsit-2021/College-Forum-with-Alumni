import type { ResumeData } from "@/lib/resume-store";
import { Mail, Phone, MapPin, Globe, Crown } from "lucide-react";

interface ExecutiveTemplateProps {
  data: ResumeData;
}

export function ExecutiveTemplate({ data }: ExecutiveTemplateProps) {
  return (
    <div className="w-full h-full font-serif bg-white">
      {/* Executive Header */}
      <div className="bg-[#24285c] text-white p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 border border-white/20 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 border border-white/10 rounded-full translate-y-12 -translate-x-12"></div>

        <div className="relative z-10 text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Crown className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-2">
            {data.personal.name || "Your Name"}
          </h1>
          <p className="text-xl text-white/90 mb-6">
            {data.personal.title || "Executive Leader"}
          </p>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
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
        {/* Executive Summary */}
        {data.personal.summary && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold uppercase tracking-wider text-[#24285c] mb-4 border-b-2 border-[#24285c] pb-2">
              Executive Summary
            </h2>
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-[#24285c]">
              <p className="text-gray-700 leading-relaxed text-lg">
                {data.personal.summary}
              </p>
            </div>
          </div>
        )}

        {/* Professional Experience */}
        {data.experience.length > 0 &&
          data.experience.some((exp) => exp.company || exp.position) && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold uppercase tracking-wider text-[#24285c] mb-6 border-b-2 border-[#24285c] pb-2">
                Professional Experience
              </h2>
              <div className="space-y-6">
                {data.experience
                  .filter((exp) => exp.company || exp.position)
                  .map((exp, index) => (
                    <div
                      key={index}
                      className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">
                            {exp.position || "Position"}
                          </h3>
                          <p className="text-lg text-[#24285c] font-semibold">
                            {exp.company || "Company"}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="bg-[#24285c] text-white px-4 py-2 rounded-lg font-medium">
                            {exp.startDate || "Start Date"} -{" "}
                            {exp.endDate || "End Date"}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        {exp.description ||
                          "Key achievements and responsibilities"}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          )}

        {/* Education & Core Competencies */}
        <div className="grid grid-cols-2 gap-8">
          {/* Education */}
          {data.education.length > 0 &&
            data.education.some((edu) => edu.institution || edu.degree) && (
              <div>
                <h2 className="text-xl font-bold uppercase tracking-wider text-[#24285c] mb-4 border-b-2 border-[#24285c] pb-2">
                  Education
                </h2>
                <div className="space-y-4">
                  {data.education
                    .filter((edu) => edu.institution || edu.degree)
                    .map((edu, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <h3 className="text-lg font-bold text-gray-900">
                          {edu.degree || "Degree"}
                        </h3>
                        <p className="text-[#24285c] font-semibold">
                          {edu.institution || "Institution"}
                        </p>
                        <div className="flex justify-between items-center mt-2">
                          <p className="text-gray-600">
                            {edu.field || "Field of Study"}
                          </p>
                          <p className="text-sm text-gray-500 font-medium">
                            {edu.startDate || "Start"} - {edu.endDate || "End"}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

          {/* Core Competencies & Languages */}
          <div className="space-y-8">
            {data.skills.length > 0 && (
              <div>
                <h2 className="text-xl font-bold uppercase tracking-wider text-[#24285c] mb-4 border-b-2 border-[#24285c] pb-2">
                  Core Competencies
                </h2>
                <div className="grid grid-cols-1 gap-2">
                  {data.skills.map((skill, index) => (
                    <div key={index} className="flex items-center gap-3 p-2">
                      <div className="w-2 h-2 bg-[#24285c] rounded-full"></div>
                      <span className="text-gray-700 font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {data.personal.languages && (
              <div>
                <h2 className="text-xl font-bold uppercase tracking-wider text-[#24285c] mb-4 border-b-2 border-[#24285c] pb-2">
                  Languages
                </h2>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700 font-medium">
                    {data.personal.languages}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
