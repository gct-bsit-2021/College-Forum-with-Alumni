import type { ResumeData } from "@/lib/resume-store";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

interface MinimalTemplateProps {
  data: ResumeData;
}

export function MinimalTemplate({ data }: MinimalTemplateProps) {
  return (
    <div className="w-full h-full font-sans bg-white p-8">
      {/* Clean Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-light text-[#24285c] mb-2">
          {data.personal.name || "Your Name"}
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          {data.personal.title || "Your Professional Title"}
        </p>

        <div className="flex flex-wrap gap-6 text-sm text-gray-600 pb-6 border-b border-gray-200">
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

      {/* Professional Summary */}
      {data.personal.summary && (
        <div className="mb-8">
          <h2 className="text-lg font-medium text-[#24285c] mb-4 uppercase tracking-wider">
            Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {data.personal.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 &&
        data.experience.some((exp) => exp.company || exp.position) && (
          <div className="mb-8">
            <h2 className="text-lg font-medium text-[#24285c] mb-6 uppercase tracking-wider">
              Experience
            </h2>
            <div className="space-y-6">
              {data.experience
                .filter((exp) => exp.company || exp.position)
                .map((exp, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {exp.position || "Position"}
                        </h3>
                        <p className="text-[#24285c] font-medium">
                          {exp.company || "Company"}
                        </p>
                      </div>
                      <div className="text-sm text-gray-500 text-right">
                        <div className="bg-gray-100 px-3 py-1 rounded">
                          {exp.startDate || "Start Date"} -{" "}
                          {exp.endDate || "End Date"}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4">
                      {exp.description || "Description"}
                    </p>
                    {index <
                      data.experience.filter(
                        (exp) => exp.company || exp.position
                      ).length -
                        1 && <div className="border-b border-gray-100"></div>}
                  </div>
                ))}
            </div>
          </div>
        )}

      {/* Education */}
      {data.education.length > 0 &&
        data.education.some((edu) => edu.institution || edu.degree) && (
          <div className="mb-8">
            <h2 className="text-lg font-medium text-[#24285c] mb-6 uppercase tracking-wider">
              Education
            </h2>
            <div className="space-y-4">
              {data.education
                .filter((edu) => edu.institution || edu.degree)
                .map((edu, index) => (
                  <div key={index} className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {edu.degree || "Degree"}
                      </h3>
                      <p className="text-[#24285c] font-medium">
                        {edu.institution || "Institution"}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {edu.field || "Field of Study"}
                      </p>
                    </div>
                    <div className="text-sm text-gray-500 text-right">
                      <div className="bg-gray-100 px-3 py-1 rounded">
                        {edu.startDate || "Start"} - {edu.endDate || "End"}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

      {/* Skills & Languages Grid */}
      <div className="grid grid-cols-2 gap-8">
        {data.skills.length > 0 && (
          <div>
            <h2 className="text-lg font-medium text-[#24285c] mb-4 uppercase tracking-wider">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm hover:bg-[#24285c] hover:text-white transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {data.personal.languages && (
          <div>
            <h2 className="text-lg font-medium text-[#24285c] mb-4 uppercase tracking-wider">
              Languages
            </h2>
            <p className="text-gray-700">{data.personal.languages}</p>
          </div>
        )}
      </div>
    </div>
  );
}
