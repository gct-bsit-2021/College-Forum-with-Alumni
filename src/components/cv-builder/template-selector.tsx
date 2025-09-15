"use client";

import { motion } from "framer-motion";
import { Check, Crown, Sparkles, Zap, Palette, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const templates = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean design with progress bars and timeline",
    category: "Professional",
    popularity: "Most Popular",
    features: ["Progress Bars", "Timeline Layout", "Icon Integration"],
    color: "from-[#24285c] to-[#3a4080]",
  },
  {
    id: "professional",
    name: "Professional",
    description: "Executive style with clean sections",
    category: "Executive",
    popularity: "Trending",
    features: ["Executive Layout", "Clean Sections", "Professional Typography"],
    color: "from-[#24285c] to-blue-600",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Artistic layout with sidebar design",
    category: "Creative",
    popularity: "Designer's Choice",
    features: ["Artistic Header", "Sidebar Layout", "Star Ratings"],
    color: "from-[#24285c] to-purple-600",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean and simple typography focus",
    category: "Modern",
    popularity: "Clean & Simple",
    features: ["Typography Focus", "Clean Layout", "Subtle Accents"],
    color: "from-[#24285c] to-emerald-600",
  },
  {
    id: "executive",
    name: "Executive",
    description: "Sophisticated design for leadership roles",
    category: "Executive",
    popularity: "Professional",
    features: ["Sophisticated Design", "Leadership Focus", "Premium Layout"],
    color: "from-[#24285c] to-amber-600",
  },
  {
    id: "technical",
    name: "Technical",
    description: "Developer-focused terminal theme",
    category: "Tech",
    popularity: "Developer Favorite",
    features: ["Terminal Theme", "Code Style", "Tech-Focused"],
    color: "from-[#24285c] to-gray-600",
  },
];

interface TemplateSelectorProps {
  selectedTemplate: string;
  onSelectTemplate: (template: string) => void;
}

const TemplatePreview = ({ templateId }: { templateId: string }) => {
  const baseClasses =
    "h-full w-full rounded-lg shadow-sm flex flex-col overflow-hidden bg-white";

  switch (templateId) {
    case "modern":
      return (
        <div className={baseClasses}>
          <div className="bg-gradient-to-r from-[#24285c] to-[#3a4080] p-2 text-white">
            <div className="h-2 w-12 bg-white/90 rounded mb-1"></div>
            <div className="h-1.5 w-8 bg-white/70 rounded mb-1"></div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-1 w-6 bg-white/70 rounded"></div>
              <div className="h-1 w-4 bg-white/70 rounded"></div>
            </div>
          </div>
          <div className="p-2 flex-1">
            <div className="flex items-center gap-1 mb-1">
              <div className="w-2 h-2 bg-[#24285c] rounded-full"></div>
              <div className="h-1 w-8 bg-[#24285c] rounded"></div>
            </div>
            <div className="ml-3 space-y-1">
              <div className="bg-gray-50 rounded p-1">
                <div className="h-1 w-full bg-gray-200 rounded mb-0.5"></div>
                <div className="h-0.5 w-2/3 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="mt-2">
              <div className="h-1 w-6 bg-[#24285c] rounded mb-1"></div>
              <div className="space-y-0.5">
                <div className="w-full bg-gray-200 rounded-full h-0.5">
                  <div className="bg-gradient-to-r from-[#24285c] to-[#3a4080] h-0.5 rounded-full w-4/5"></div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-0.5">
                  <div className="bg-gradient-to-r from-[#24285c] to-[#3a4080] h-0.5 rounded-full w-3/5"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "professional":
      return (
        <div className={baseClasses}>
          <div className="text-center border-b-2 border-[#24285c] p-2">
            <div className="h-2 w-14 bg-[#24285c] rounded mx-auto mb-1"></div>
            <div className="h-1.5 w-10 bg-gray-400 rounded mx-auto mb-1"></div>
            <div className="flex justify-center gap-1">
              <div className="w-1 h-1 bg-[#24285c] rounded-full"></div>
              <div className="w-1 h-1 bg-[#24285c] rounded-full"></div>
            </div>
          </div>
          <div className="p-2 flex-1">
            <div className="bg-gray-50 border-l-2 border-[#24285c] p-1 mb-2">
              <div className="h-1 w-full bg-gray-200 rounded mb-0.5"></div>
              <div className="h-0.5 w-2/3 bg-gray-200 rounded"></div>
            </div>
            <div className="border border-gray-200 rounded p-1">
              <div className="h-1 w-full bg-gray-200 rounded mb-0.5"></div>
              <div className="h-0.5 w-1/2 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      );

    case "creative":
      return (
        <div className={baseClasses}>
          <div className="bg-gradient-to-br from-[#24285c] via-purple-600 to-pink-500 p-1.5 text-white text-center">
            <div className="w-4 h-4 bg-white/20 rounded-full mx-auto mb-1"></div>
            <div className="h-1.5 w-10 bg-white/90 rounded mx-auto mb-0.5"></div>
            <div className="h-1 w-8 bg-white/70 rounded mx-auto"></div>
          </div>
          <div className="flex flex-1">
            <div className="w-2/5 bg-gray-50 p-1.5">
              <div className="h-1 w-6 bg-[#24285c] rounded mb-1"></div>
              <div className="space-y-0.5">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-1 h-1 rounded-full ${
                        i < 4 ? "bg-[#24285c]" : "bg-gray-300"
                      }`}
                    ></div>
                  ))}
                </div>
                <div className="h-0.5 w-full bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="flex-1 p-1.5">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded p-1 border-l-2 border-[#24285c]">
                <div className="h-1 w-full bg-gray-200 rounded mb-0.5"></div>
                <div className="h-0.5 w-2/3 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      );

    case "minimal":
      return (
        <div className={baseClasses}>
          <div className="p-2 border-b border-gray-200">
            <div className="h-2 w-14 bg-[#24285c] rounded mb-1"></div>
            <div className="h-1.5 w-10 bg-gray-400 rounded mb-1"></div>
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-[#24285c] rounded-full"></div>
              <div className="w-1 h-1 bg-[#24285c] rounded-full"></div>
            </div>
          </div>
          <div className="p-2 flex-1">
            <div className="mb-2">
              <div className="h-1 w-8 bg-[#24285c] rounded mb-1"></div>
              <div className="h-0.5 w-full bg-gray-200 rounded mb-0.5"></div>
              <div className="h-0.5 w-2/3 bg-gray-200 rounded"></div>
            </div>
            <div className="space-y-1">
              <div className="h-1 w-10 bg-[#24285c] rounded"></div>
              <div className="flex justify-between">
                <div className="h-1 w-8 bg-gray-300 rounded"></div>
                <div className="h-0.5 w-6 bg-gray-200 rounded"></div>
              </div>
              <div className="h-0.5 w-full bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      );

    case "executive":
      return (
        <div className={baseClasses}>
          <div className="bg-[#24285c] text-white p-2 text-center">
            <div className="w-4 h-4 bg-white/20 rounded-full mx-auto mb-1"></div>
            <div className="h-1.5 w-10 bg-white rounded mx-auto mb-0.5"></div>
            <div className="h-1 w-8 bg-white/70 rounded mx-auto"></div>
          </div>
          <div className="p-2 flex-1">
            <div className="mb-2">
              <div className="h-1.5 w-12 bg-[#24285c] rounded border-b border-[#24285c] pb-0.5 mb-1"></div>
              <div className="bg-gray-50 border-l-2 border-[#24285c] p-1">
                <div className="h-1 w-full bg-gray-200 rounded mb-0.5"></div>
                <div className="h-0.5 w-2/3 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="border border-gray-200 rounded p-1">
              <div className="h-1 w-full bg-gray-200 rounded mb-0.5"></div>
              <div className="h-0.5 w-1/2 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      );

    case "technical":
      return (
        <div className={`${baseClasses} bg-gray-900 text-white`}>
          <div className="bg-[#24285c] p-1.5 border-b border-green-400">
            <div className="flex gap-0.5 mb-1">
              <div className="w-1 h-1 bg-red-500 rounded-full"></div>
              <div className="w-1 h-1 bg-yellow-500 rounded-full"></div>
              <div className="w-1 h-1 bg-green-500 rounded-full"></div>
            </div>
            <div className="h-1 w-8 bg-white rounded"></div>
          </div>
          <div className="p-1.5 flex-1">
            <div className="bg-gray-800 rounded p-1 border border-gray-700 mb-1">
              <div className="h-0.5 w-6 bg-green-400 rounded mb-0.5"></div>
              <div className="h-0.5 w-full bg-gray-600 rounded"></div>
              <div className="w-full bg-gray-700 rounded-full h-0.5 mt-0.5">
                <div className="bg-gradient-to-r from-green-400 to-blue-500 h-0.5 rounded-full w-4/5"></div>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className={baseClasses}>
          <div className="p-2">
            <div className="h-2 w-12 bg-gray-200 rounded mb-1"></div>
            <div className="space-y-0.5">
              <div className="h-1 w-full bg-gray-200 rounded"></div>
              <div className="h-1 w-2/3 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      );
  }
};

export function TemplateSelector({
  selectedTemplate,
  onSelectTemplate,
}: TemplateSelectorProps) {
  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#24285c]/10 to-purple-500/10 px-4 py-2 rounded-full border border-[#24285c]/20">
          <Sparkles className="w-4 h-4 text-[#24285c]" />
          <span className="text-sm font-medium text-[#24285c]">
            Professional Resume Templates
          </span>
        </div>
        <h2 className="text-3xl font-bold text-gray-900">
          Choose Your Perfect Template
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Select from our collection of professionally designed templates, each
          crafted to make your resume stand out to employers.
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
        <div className="text-center">
          <div className="text-2xl font-bold text-[#24285c]">10K+</div>
          <div className="text-sm text-gray-600">Resumes Created</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-[#24285c]">95%</div>
          <div className="text-sm text-gray-600">Success Rate</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-[#24285c]">6</div>
          <div className="text-sm text-gray-600">Premium Templates</div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <motion.div
            key={template.id}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className={`relative cursor-pointer rounded-2xl overflow-hidden border transition-all duration-300 group ${
              selectedTemplate === template.id
                ? "border-[#24285c] shadow-2xl shadow-[#24285c]/25 ring-2 ring-[#24285c]/20"
                : "border-gray-200 hover:border-[#24285c]/40 hover:shadow-xl hover:shadow-gray-200/50"
            }`}
            onClick={() => onSelectTemplate(template.id)}
          >
            {/* Popularity Badge */}
            <div className="absolute top-3 left-3 z-20">
              <Badge
                variant="secondary"
                className={`text-xs font-medium shadow-lg ${
                  template.popularity === "Most Popular"
                    ? "bg-gradient-to-r from-orange-500 to-red-500 text-white border-0"
                    : template.popularity === "Trending"
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0"
                    : template.popularity === "Designer's Choice"
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0"
                    : "bg-[#24285c] text-white border-0"
                }`}
              >
                {template.popularity === "Most Popular" && (
                  <Zap className="w-3 h-3 mr-1" />
                )}
                {template.popularity === "Trending" && (
                  <Star className="w-3 h-3 mr-1" />
                )}
                {template.popularity === "Designer's Choice" && (
                  <Palette className="w-3 h-3 mr-1" />
                )}
                {template.popularity === "Professional" && (
                  <Crown className="w-3 h-3 mr-1" />
                )}
                {template.popularity}
              </Badge>
            </div>

            {/* Selection Indicator */}
            {selectedTemplate === template.id && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                className="absolute top-3 right-3 z-20 h-8 w-8 bg-[#24285c] rounded-full flex items-center justify-center shadow-lg"
              >
                <Check className="h-4 w-4 text-white" />
              </motion.div>
            )}

            {/* Template Preview with Gradient Background */}
            <div
              className={`relative h-48 bg-gradient-to-br ${template.color} p-4 overflow-hidden`}
            >
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-8 -translate-x-8"></div>

              {/* Template Preview Container */}
              <div className="relative z-10 h-full bg-white/95 backdrop-blur-sm rounded-lg shadow-lg">
                <TemplatePreview templateId={template.id} />
              </div>
            </div>

            {/* Template Info */}
            <div className="p-5 bg-white">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-900 group-hover:text-[#24285c] transition-colors">
                    {template.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                    {template.description}
                  </p>
                </div>
                <Badge variant="outline" className="text-xs ml-3 flex-shrink-0">
                  {template.category}
                </Badge>
              </div>

              {/* Features */}
              {/* <div className="space-y-2">
                <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Key Features
                </div>
                <div className="flex flex-wrap gap-1">
                  {template.features.map((feature, index) => (
                    <span
                      key={index}
                      className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full hover:bg-[#24285c]/10 hover:text-[#24285c] transition-colors"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div> */}
            </div>

            {/* Hover Overlay */}
            <div
              className={`absolute inset-0 bg-gradient-to-t from-[#24285c]/95 via-[#24285c]/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-8 ${
                selectedTemplate === template.id ? "opacity-0" : ""
              }`}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#24285c] px-6 py-3 rounded-full font-semibold text-sm shadow-xl hover:shadow-2xl transition-shadow"
              >
                Use This Template
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center pt-8">
        <div className="inline-flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-full">
          <Sparkles className="w-4 h-4 text-[#24285c]" />
          <span>
            All templates are ATS-friendly and professionally designed
          </span>
        </div>
      </div>
    </div>
  );
}
