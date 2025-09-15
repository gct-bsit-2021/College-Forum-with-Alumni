"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { addExperience, deleteExperience } from "@/actions/profile";
import { Plus, Trash2, Briefcase } from "lucide-react";

interface Experience {
  company: string;
  position: string;
  duration: string;
  description: string;
}

interface ExperienceSectionProps {
  experience: Experience[];
  onUpdate: () => void;
}

export default function ExperienceSection({
  experience,
  onUpdate,
}: ExperienceSectionProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setLoading(true);
    try {
      const result = await addExperience(formData);
      if (result.success) {
        setIsAdding(false);
        onUpdate();
      }
    } catch (error) {
      console.error("Error adding experience:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (index: number) => {
    setLoading(true);
    try {
      const result = await deleteExperience(index);
      if (result.success) {
        onUpdate();
      }
    } catch (error) {
      console.error("Error deleting experience:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <Briefcase size={20} />
            Experience
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAdding(true)}
            disabled={isAdding}
          >
            <Plus size={16} className="mr-1" />
            Add Experience
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isAdding && (
          <Card className="border-dashed">
            <CardContent className="p-4">
              <form action={handleSubmit} className="space-y-3">
                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    name="company"
                    placeholder="Tech Company Inc."
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="position">Position</Label>
                  <Input
                    id="position"
                    name="position"
                    placeholder="Software Developer"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    name="duration"
                    placeholder="Jan 2022 - Present"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Describe your role and achievements..."
                    rows={3}
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" disabled={loading} size="sm">
                    {loading ? "Adding..." : "Add"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setIsAdding(false)}
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {experience && experience.length > 0
          ? experience.map((exp, index) => (
              <Card key={index} className="relative">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2 flex-1">
                      <div>
                        <h4 className="font-semibold">{exp.position}</h4>
                        <p className="text-sm text-gray-600">{exp.company}</p>
                        <p className="text-sm text-gray-500">{exp.duration}</p>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(index)}
                      disabled={loading}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 ml-2"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          : !isAdding && (
              <div className="text-center py-8 text-gray-500">
                <Briefcase size={48} className="mx-auto mb-2 opacity-30" />
                <p>No experience entries yet</p>
                <p className="text-sm">
                  Click &quot;Add Experience&quot; to get started
                </p>
              </div>
            )}
      </CardContent>
    </Card>
  );
}
