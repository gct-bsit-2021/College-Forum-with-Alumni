"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  PlusCircle,
  Trash2,
  User,
  Briefcase,
  GraduationCap,
  Award,
  Languages,
} from "lucide-react";
import { useResumeStore } from "@/lib/resume-store";

export function ResumeForm() {
  const [activeTab, setActiveTab] = useState("personal");
  const {
    resumeData,
    updatePersonalInfo,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    removeSkill,
  } = useResumeStore();

  return (
    <div className="space-y-6 p-1 m-1">
      <div>
        <h2 className="text-2xl font-bold mb-2">Enter Your Details</h2>
        <p className="text-muted-foreground">
          Please enter your education and experience in a chronological order
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-4 mb-8">
          <TabsTrigger value="personal" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Personal</span>
          </TabsTrigger>
          <TabsTrigger value="experience" className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            <span className="hidden sm:inline">Experience</span>
          </TabsTrigger>
          <TabsTrigger value="education" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            <span className="hidden sm:inline">Education</span>
          </TabsTrigger>
          <TabsTrigger value="skills" className="flex items-center gap-2">
            <Award className="h-4 w-4" />
            <span className="hidden sm:inline">Skills</span>
          </TabsTrigger>
        </TabsList>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <TabsContent value="personal" className="space-y-4 mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    placeholder="John Doe"
                    value={resumeData.personal.name}
                    onChange={(e) =>
                      updatePersonalInfo({ name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="jobTitle">Job Title</Label>
                  <Input
                    id="jobTitle"
                    placeholder="Software Engineer"
                    value={resumeData.personal.title}
                    onChange={(e) =>
                      updatePersonalInfo({ title: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={resumeData.personal.email}
                    onChange={(e) =>
                      updatePersonalInfo({ email: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    placeholder="(123) 456-7890"
                    value={resumeData.personal.phone}
                    onChange={(e) =>
                      updatePersonalInfo({ phone: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="New York, NY"
                    value={resumeData.personal.location}
                    onChange={(e) =>
                      updatePersonalInfo({ location: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website/LinkedIn</Label>
                  <Input
                    id="website"
                    placeholder="linkedin.com/in/johndoe"
                    value={resumeData.personal.website}
                    onChange={(e) =>
                      updatePersonalInfo({ website: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="summary">Professional Summary</Label>
                <Textarea
                  id="summary"
                  placeholder="A brief summary of your professional background and goals..."
                  rows={4}
                  value={resumeData.personal.summary}
                  onChange={(e) =>
                    updatePersonalInfo({ summary: e.target.value })
                  }
                />
              </div>
            </TabsContent>

            <TabsContent value="experience" className="mt-0">
              <div className="space-y-6">
                {resumeData.experience.map((exp, index) => (
                  <div
                    key={index}
                    className="p-4 border rounded-lg space-y-4 relative"
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 text-muted-foreground hover:text-destructive"
                      onClick={() => removeExperience(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`company-${index}`}>Company</Label>
                        <Input
                          id={`company-${index}`}
                          placeholder="Company Name"
                          value={exp.company}
                          onChange={(e) =>
                            updateExperience(index, { company: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`position-${index}`}>Position</Label>
                        <Input
                          id={`position-${index}`}
                          placeholder="Job Title"
                          value={exp.position}
                          onChange={(e) =>
                            updateExperience(index, {
                              position: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`startDate-${index}`}>Start Date</Label>
                        <Input
                          id={`startDate-${index}`}
                          placeholder="MM/YYYY"
                          value={exp.startDate}
                          onChange={(e) =>
                            updateExperience(index, {
                              startDate: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`endDate-${index}`}>End Date</Label>
                        <Input
                          id={`endDate-${index}`}
                          placeholder="MM/YYYY or Present"
                          value={exp.endDate}
                          onChange={(e) =>
                            updateExperience(index, { endDate: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`description-${index}`}>
                        Description
                      </Label>
                      <Textarea
                        id={`description-${index}`}
                        placeholder="Describe your responsibilities and achievements..."
                        rows={3}
                        value={exp.description}
                        onChange={(e) =>
                          updateExperience(index, {
                            description: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                ))}

                <Button
                  variant="outline"
                  className="w-full flex items-center gap-2"
                  onClick={() => addExperience()}
                >
                  <PlusCircle className="h-4 w-4" />
                  Add Experience
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="education" className="mt-0">
              <div className="space-y-6">
                {resumeData.education.map((edu, index) => (
                  <div
                    key={index}
                    className="p-4 border rounded-lg space-y-4 relative"
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 text-muted-foreground hover:text-destructive"
                      onClick={() => removeEducation(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`institution-${index}`}>
                          Institution
                        </Label>
                        <Input
                          id={`institution-${index}`}
                          placeholder="University Name"
                          value={edu.institution}
                          onChange={(e) =>
                            updateEducation(index, {
                              institution: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`degree-${index}`}>Degree</Label>
                        <Input
                          id={`degree-${index}`}
                          placeholder="Bachelor of Science"
                          value={edu.degree}
                          onChange={(e) =>
                            updateEducation(index, { degree: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`eduStartDate-${index}`}>
                          Start Date
                        </Label>
                        <Input
                          id={`eduStartDate-${index}`}
                          placeholder="MM/YYYY"
                          value={edu.startDate}
                          onChange={(e) =>
                            updateEducation(index, {
                              startDate: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`eduEndDate-${index}`}>End Date</Label>
                        <Input
                          id={`eduEndDate-${index}`}
                          placeholder="MM/YYYY or Present"
                          value={edu.endDate}
                          onChange={(e) =>
                            updateEducation(index, { endDate: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`field-${index}`}>Field of Study</Label>
                      <Input
                        id={`field-${index}`}
                        placeholder="Computer Science"
                        value={edu.field}
                        onChange={(e) =>
                          updateEducation(index, { field: e.target.value })
                        }
                      />
                    </div>
                  </div>
                ))}

                <Button
                  variant="outline"
                  className="w-full flex items-center gap-2"
                  onClick={() => addEducation()}
                >
                  <PlusCircle className="h-4 w-4" />
                  Add Education
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="skills" className="mt-0">
              <div className="space-y-6">
                <div className="space-y-4">
                  <Label>Skills</Label>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.map((skill, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-1 bg-muted rounded-full pl-3 pr-1 py-1"
                      >
                        <span>{skill}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 rounded-full hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => removeSkill(index)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Input
                      id="newSkill"
                      placeholder="Add a skill (e.g., JavaScript, Project Management)"
                      onKeyDown={(e) => {
                        if (
                          e.key === "Enter" &&
                          e.currentTarget.value.trim() !== ""
                        ) {
                          addSkill(e.currentTarget.value.trim());
                          e.currentTarget.value = "";
                        }
                      }}
                    />
                    <Button
                      onClick={() => {
                        const input = document.getElementById(
                          "newSkill"
                        ) as HTMLInputElement;
                        if (input.value.trim() !== "") {
                          addSkill(input.value.trim());
                          input.value = "";
                        }
                      }}
                    >
                      Add
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="languages">Languages</Label>
                  <div className="flex items-center gap-2">
                    <Languages className="h-4 w-4 text-muted-foreground" />
                    <Input
                      id="languages"
                      placeholder="English (Native), Spanish (Fluent), etc."
                      value={resumeData.personal.languages}
                      onChange={(e) =>
                        updatePersonalInfo({ languages: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>
            </TabsContent>
          </motion.div>
        </AnimatePresence>
      </Tabs>
    </div>
  );
}
