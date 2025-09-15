import type { ResumeData } from "@/lib/resume-store";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Briefcase,
  GraduationCap,
  Languages,
  Code,
  Terminal,
} from "lucide-react";

interface TechnicalTemplateProps {
  data: ResumeData;
}

export function TechnicalTemplate({ data }: TechnicalTemplateProps) {
  const getSkillLevel = (index: number) => {
    const levels = [90, 85, 95, 80, 88, 92, 87, 93, 89, 91];
    return levels[index % levels.length] || 85;
  };

  return (
    <div className="w-full h-full font-mono bg-gray-900 text-white">
      {/* Terminal Header */}
      <div className="bg-[#24285c] p-6 border-b-2 border-green-400">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <span className="text-green-400 text-sm">~/resume/developer</span>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-green-400">$</span>
            <span className="text-white">whoami</span>
          </div>
          <div className="pl-4">
            <h1 className="text-2xl font-bold text-white">
              {data.personal.name || "developer"}
            </h1>
            <p className="text-green-400">
              {data.personal.title || "Software Engineer"}
            </p>
          </div>

          <div className="flex items-center gap-2 mt-4">
            <span className="text-green-400">$</span>
            <span className="text-white">cat contact.info</span>
          </div>
          <div className="pl-4 grid grid-cols-2 gap-2 text-sm">
            {data.personal.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-green-400" />
                <span>{data.personal.email}</span>
              </div>
            )}
            {data.personal.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-green-400" />
                <span>{data.personal.phone}</span>
              </div>
            )}
            {data.personal.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-green-400" />
                <span>{data.personal.location}</span>
              </div>
            )}
            {data.personal.website && (
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-green-400" />
                <span>{data.personal.website}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Profile */}
        {data.personal.summary && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-green-400">$</span>
              <span className="text-white">cat profile.md</span>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <Terminal className="w-4 h-4 text-green-400" />
                <span className="text-green-400 text-sm">
                  &#47;&#47; PROFILE
                </span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {data.personal.summary}
              </p>
            </div>
          </div>
        )}

        {/* Technical Skills */}
        {data.skills.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-green-400">$</span>
              <span className="text-white">ls -la skills/</span>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <div className="flex items-center gap-2 mb-4">
                <Code className="w-4 h-4 text-green-400" />
                <span className="text-green-400 text-sm">
                  &#47; &#47; TECHNICAL SKILLS
                </span>
              </div>
              <div className="space-y-3">
                {data.skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white text-sm font-medium">
                        {skill}
                      </span>
                      <span className="text-green-400 text-xs">
                        {getSkillLevel(index)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${getSkillLevel(index)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Experience */}
        {data.experience.length > 0 &&
          data.experience.some((exp) => exp.company || exp.position) && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-green-400">$</span>
                <span className="text-white">
                  git log --oneline experience/
                </span>
              </div>
              <div className="space-y-4">
                {data.experience
                  .filter((exp) => exp.company || exp.position)
                  .map((exp, index) => (
                    <div
                      key={index}
                      className="bg-gray-800 rounded-lg p-4 border border-gray-700"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Briefcase className="w-4 h-4 text-green-400" />
                        <span className="text-green-400 text-sm">
                          &#47; &#47; EXPERIENCE #{index + 1}
                        </span>
                      </div>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-white font-bold">
                            {exp.position || "Position"}
                          </h3>
                          <p className="text-blue-400 font-medium">
                            {exp.company || "Company"}
                          </p>
                        </div>
                        <div className="bg-[#24285c] text-white px-3 py-1 rounded text-xs">
                          {exp.startDate || "Start"} - {exp.endDate || "End"}
                        </div>
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {exp.description || "Description"}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          )}

        {/* Education & Languages */}
        <div className="grid grid-cols-2 gap-6">
          {data.education.length > 0 &&
            data.education.some((edu) => edu.institution || edu.degree) && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-green-400">$</span>
                  <span className="text-white">cat education.json</span>
                </div>
                <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-center gap-2 mb-3">
                    <GraduationCap className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm">
                      &#47; &#47; EDUCATION
                    </span>
                  </div>
                  <div className="space-y-3">
                    {data.education
                      .filter((edu) => edu.institution || edu.degree)
                      .map((edu, index) => (
                        <div key={index}>
                          <h3 className="text-white font-bold text-sm">
                            {edu.degree || "Degree"}
                          </h3>
                          <p className="text-blue-400 text-sm">
                            {edu.institution || "Institution"}
                          </p>
                          <div className="flex justify-between items-center">
                            <p className="text-gray-400 text-xs">
                              {edu.field || "Field"}
                            </p>
                            <p className="text-green-400 text-xs">
                              {edu.startDate || "Start"} -{" "}
                              {edu.endDate || "End"}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

          {data.personal.languages && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-green-400">$</span>
                <span className="text-white">echo $LANGUAGES</span>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <div className="flex items-center gap-2 mb-3">
                  <Languages className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 text-sm">
                    &#47; &#47; LANGUAGES
                  </span>
                </div>
                <p className="text-gray-300 text-sm">
                  {data.personal.languages}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
