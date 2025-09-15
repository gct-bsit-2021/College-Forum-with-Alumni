"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { addEducation, deleteEducation } from "@/actions/profile";
import { Plus, Trash2, GraduationCap } from "lucide-react";

interface Education {
  institution: string;
  degree: string;
  year: string;
}

interface EducationSectionProps {
  education: Education[];
  onUpdate: () => void;
}

export default function EducationSection({
  education,
  onUpdate,
}: EducationSectionProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setLoading(true);
    try {
      const result = await addEducation(formData);
      if (result.success) {
        setIsAdding(false);
        onUpdate();
      }
    } catch (error) {
      console.error("Error adding education:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (index: number) => {
    setLoading(true);
    try {
      const result = await deleteEducation(index);
      if (result.success) {
        onUpdate();
      }
    } catch (error) {
      console.error("Error deleting education:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <GraduationCap size={20} />
            Education
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAdding(true)}
            disabled={isAdding}
          >
            <Plus size={16} className="mr-1" />
            Add Education
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isAdding && (
          <Card className="border-dashed">
            <CardContent className="p-4">
              <form action={handleSubmit} className="space-y-3">
                <div>
                  <Label htmlFor="institution">Institution</Label>
                  <Input
                    id="institution"
                    name="institution"
                    placeholder="University of Example"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="degree">Degree</Label>
                  <Input
                    id="degree"
                    name="degree"
                    placeholder="Bachelor of Computer Science"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="year">Year</Label>
                  <Input
                    id="year"
                    name="year"
                    placeholder="2020-2024"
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

        {education && education.length > 0
          ? education.map((edu, index) => (
              <Card key={index} className="relative">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-semibold">{edu.degree}</h4>
                      <p className="text-sm text-gray-600">{edu.institution}</p>
                      <p className="text-sm text-gray-500">{edu.year}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(index)}
                      disabled={loading}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          : !isAdding && (
              <div className="text-center py-8 text-gray-500">
                <GraduationCap size={48} className="mx-auto mb-2 opacity-30" />
                <p>No education entries yet</p>
                <p className="text-sm">
                  Click &quot;Add Education&quot; to get started
                </p>
              </div>
            )}
      </CardContent>
    </Card>
  );
}
