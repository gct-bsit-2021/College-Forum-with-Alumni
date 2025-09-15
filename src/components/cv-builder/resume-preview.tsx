"use client";

import { useResumeStore } from "@/lib/resume-store";
import { ModernTemplate } from "@/components/cv-builder/templates/modern-template";
import { ProfessionalTemplate } from "@/components/cv-builder/templates/professional-template";
import { CreativeTemplate } from "@/components/cv-builder/templates/creative-template";
import { MinimalTemplate } from "@/components/cv-builder/templates/minimal-template";
import { ExecutiveTemplate } from "@/components/cv-builder/templates/executive-template";
import { TechnicalTemplate } from "@/components/cv-builder/templates/technical-template";
import type { ResumeData } from "@/lib/resume-store";

interface ResumePreviewProps {
  template: string;
}

// Sample data for live preview when user data is empty
const getSampleData = (template: string): ResumeData => {
  const sampleDataByTemplate = {
    modern: {
      personal: {
        name: "Sarah Johnson",
        title: "Senior Product Manager",
        email: "sarah.johnson@email.com",
        phone: "(555) 123-4567",
        location: "San Francisco, CA",
        website: "linkedin.com/in/sarahjohnson",
        summary:
          "Results-driven Product Manager with 8+ years of experience leading cross-functional teams to deliver innovative products. Proven track record of increasing user engagement by 40% and driving $10M+ in revenue growth through strategic product initiatives.",
        languages:
          "English (Native), Spanish (Fluent), French (Conversational)",
      },
      experience: [
        {
          company: "TechCorp Inc.",
          position: "Senior Product Manager",
          startDate: "Jan 2021",
          endDate: "Present",
          description:
            "Led product strategy for flagship mobile app with 2M+ users. Collaborated with engineering, design, and marketing teams to launch 5 major features, resulting in 35% increase in user retention and $3M additional ARR.",
        },
        {
          company: "InnovateLabs",
          position: "Product Manager",
          startDate: "Mar 2019",
          endDate: "Dec 2020",
          description:
            "Managed product roadmap for B2B SaaS platform. Conducted user research, defined requirements, and worked with development team to deliver features that improved customer satisfaction scores by 25%.",
        },
        {
          company: "StartupTech",
          position: "Associate Product Manager",
          startDate: "Jun 2017",
          endDate: "Feb 2019",
          description:
            "Supported senior PM in launching new product line. Analyzed user data, created wireframes, and coordinated with stakeholders to ensure successful product launches.",
        },
      ],
      education: [
        {
          institution: "Stanford University",
          degree: "Master of Business Administration",
          field: "Technology Management",
          startDate: "2015",
          endDate: "2017",
        },
        {
          institution: "UC Berkeley",
          degree: "Bachelor of Science",
          field: "Computer Science",
          startDate: "2011",
          endDate: "2015",
        },
      ],
      skills: [
        "Product Strategy",
        "Data Analysis",
        "User Research",
        "Agile/Scrum",
        "A/B Testing",
        "SQL",
        "Figma",
        "Jira",
        "Team Leadership",
        "Stakeholder Management",
      ],
    },
    professional: {
      personal: {
        name: "Michael Chen",
        title: "Chief Technology Officer",
        email: "michael.chen@email.com",
        phone: "(555) 987-6543",
        location: "New York, NY",
        website: "linkedin.com/in/michaelchen",
        summary:
          "Visionary technology leader with 12+ years of experience scaling engineering organizations from startup to IPO. Expert in cloud architecture, team building, and digital transformation initiatives that have generated over $50M in cost savings.",
        languages:
          "English (Native), Mandarin (Native), Japanese (Professional)",
      },
      experience: [
        {
          company: "Global Enterprises",
          position: "Chief Technology Officer",
          startDate: "Jan 2020",
          endDate: "Present",
          description:
            "Lead technology strategy for Fortune 500 company with 500+ engineers. Spearheaded cloud migration saving $15M annually, implemented DevOps practices reducing deployment time by 80%, and built data platform processing 1B+ events daily.",
        },
        {
          company: "ScaleUp Inc.",
          position: "VP of Engineering",
          startDate: "Mar 2017",
          endDate: "Dec 2019",
          description:
            "Scaled engineering team from 20 to 150+ developers during company's growth from Series B to IPO. Established engineering culture, implemented best practices, and delivered platform supporting 10x user growth.",
        },
        {
          company: "TechStartup",
          position: "Senior Engineering Manager",
          startDate: "Jun 2014",
          endDate: "Feb 2017",
          description:
            "Built and led backend engineering team of 15+ developers. Architected microservices platform handling 100M+ API calls daily with 99.9% uptime.",
        },
      ],
      education: [
        {
          institution: "MIT",
          degree: "Master of Science",
          field: "Computer Science",
          startDate: "2010",
          endDate: "2012",
        },
        {
          institution: "Carnegie Mellon University",
          degree: "Bachelor of Science",
          field: "Computer Engineering",
          startDate: "2006",
          endDate: "2010",
        },
      ],
      skills: [
        "Strategic Leadership",
        "Cloud Architecture",
        "Team Building",
        "DevOps",
        "Microservices",
        "Python",
        "AWS",
        "Kubernetes",
        "Data Engineering",
        "Digital Transformation",
      ],
    },
    creative: {
      personal: {
        name: "Emma Rodriguez",
        title: "Creative Director",
        email: "emma.rodriguez@email.com",
        phone: "(555) 456-7890",
        location: "Los Angeles, CA",
        website: "emmadesigns.com",
        summary:
          "Award-winning Creative Director with 10+ years of experience crafting compelling brand experiences for Fortune 500 companies. Led creative campaigns that increased brand awareness by 60% and generated $25M+ in revenue.",
        languages:
          "English (Native), Spanish (Native), Portuguese (Conversational)",
      },
      experience: [
        {
          company: "Creative Agency Pro",
          position: "Creative Director",
          startDate: "Feb 2020",
          endDate: "Present",
          description:
            "Lead creative vision for 20+ major brand campaigns. Manage team of 12 designers and copywriters. Delivered award-winning campaigns for Nike, Apple, and Google that achieved 150% of engagement targets.",
        },
        {
          company: "Design Studio",
          position: "Senior Art Director",
          startDate: "May 2018",
          endDate: "Jan 2020",
          description:
            "Conceptualized and executed integrated marketing campaigns across digital and traditional media. Collaborated with strategy and account teams to deliver creative solutions that exceeded client KPIs by 40%.",
        },
        {
          company: "Brand Collective",
          position: "Art Director",
          startDate: "Aug 2015",
          endDate: "Apr 2018",
          description:
            "Created visual identities and marketing materials for emerging brands. Developed brand guidelines and design systems that improved brand consistency across all touchpoints.",
        },
      ],
      education: [
        {
          institution: "Art Center College of Design",
          degree: "Master of Fine Arts",
          field: "Graphic Design",
          startDate: "2013",
          endDate: "2015",
        },
        {
          institution: "UCLA",
          degree: "Bachelor of Arts",
          field: "Visual Arts",
          startDate: "2009",
          endDate: "2013",
        },
      ],
      skills: [
        "Brand Strategy",
        "Creative Direction",
        "Adobe Creative Suite",
        "Figma",
        "Typography",
        "Color Theory",
        "Team Leadership",
        "Client Relations",
        "Campaign Development",
        "Visual Storytelling",
      ],
    },
    minimal: {
      personal: {
        name: "David Kim",
        title: "Software Architect",
        email: "david.kim@email.com",
        phone: "(555) 234-5678",
        location: "Seattle, WA",
        website: "github.com/davidkim",
        summary:
          "Experienced Software Architect specializing in scalable distributed systems. Designed and implemented architectures serving 50M+ users with 99.99% uptime. Passionate about clean code, system design, and mentoring engineering teams.",
        languages:
          "English (Fluent), Korean (Native), Japanese (Conversational)",
      },
      experience: [
        {
          company: "CloudTech Solutions",
          position: "Principal Software Architect",
          startDate: "Mar 2021",
          endDate: "Present",
          description:
            "Design enterprise-scale cloud architectures for Fortune 100 clients. Led migration of monolithic applications to microservices, reducing infrastructure costs by 40% while improving performance by 3x.",
        },
        {
          company: "DataFlow Inc.",
          position: "Senior Software Engineer",
          startDate: "Jun 2018",
          endDate: "Feb 2021",
          description:
            "Built real-time data processing platform handling 1TB+ daily. Implemented event-driven architecture using Kafka and Kubernetes, enabling sub-second data processing for ML models.",
        },
        {
          company: "TechCorp",
          position: "Software Engineer",
          startDate: "Sep 2016",
          endDate: "May 2018",
          description:
            "Developed backend services for e-commerce platform serving 10M+ customers. Optimized database queries reducing response times by 60% and implemented caching strategies improving system throughput.",
        },
      ],
      education: [
        {
          institution: "University of Washington",
          degree: "Master of Science",
          field: "Computer Science",
          startDate: "2014",
          endDate: "2016",
        },
        {
          institution: "Seoul National University",
          degree: "Bachelor of Engineering",
          field: "Computer Science",
          startDate: "2010",
          endDate: "2014",
        },
      ],
      skills: [
        "System Design",
        "Cloud Architecture",
        "Microservices",
        "Kubernetes",
        "Python",
        "Java",
        "AWS",
        "Docker",
        "Redis",
        "PostgreSQL",
      ],
    },
    executive: {
      personal: {
        name: "Jennifer Williams",
        title: "Chief Executive Officer",
        email: "jennifer.williams@email.com",
        phone: "(555) 345-6789",
        location: "Boston, MA",
        website: "linkedin.com/in/jenniferwilliams",
        summary:
          "Transformational CEO with 15+ years of experience leading high-growth companies from startup to $500M+ revenue. Proven track record of successful exits, strategic partnerships, and building world-class teams that deliver exceptional results.",
        languages: "English (Native), French (Fluent), German (Professional)",
      },
      experience: [
        {
          company: "Global Enterprises",
          position: "Chief Executive Officer",
          startDate: "Jan 2019",
          endDate: "Present",
          description:
            "Lead $500M revenue company with 2,000+ employees across 15 countries. Drove 300% revenue growth over 4 years, completed 3 strategic acquisitions, and successfully took company public with $2B valuation.",
        },
        {
          company: "Growth Ventures",
          position: "President & COO",
          startDate: "Mar 2015",
          endDate: "Dec 2018",
          description:
            "Scaled operations from $50M to $200M ARR. Built go-to-market strategy, expanded into 5 new markets, and led successful Series C funding round of $75M.",
        },
        {
          company: "Innovation Labs",
          position: "VP of Strategy",
          startDate: "Jun 2012",
          endDate: "Feb 2015",
          description:
            "Developed corporate strategy and led M&A initiatives. Identified and executed 4 strategic acquisitions totaling $150M, creating new revenue streams and market opportunities.",
        },
      ],
      education: [
        {
          institution: "Harvard Business School",
          degree: "Master of Business Administration",
          field: "Strategy & Leadership",
          startDate: "2010",
          endDate: "2012",
        },
        {
          institution: "Wharton School",
          degree: "Bachelor of Science",
          field: "Economics",
          startDate: "2006",
          endDate: "2010",
        },
      ],
      skills: [
        "Strategic Leadership",
        "P&L Management",
        "M&A",
        "Board Relations",
        "Capital Markets",
        "Team Building",
        "Digital Transformation",
        "International Expansion",
        "Investor Relations",
        "Change Management",
      ],
    },
    technical: {
      personal: {
        name: "Alex Thompson",
        title: "Senior Full Stack Developer",
        email: "alex.thompson@email.com",
        phone: "(555) 567-8901",
        location: "Austin, TX",
        website: "github.com/alexthompson",
        summary:
          "Passionate full-stack developer with 7+ years of experience building scalable web applications. Expert in modern JavaScript frameworks, cloud technologies, and DevOps practices. Contributed to 15+ production applications serving millions of users.",
        languages: "English (Native), Spanish (Intermediate)",
      },
      experience: [
        {
          company: "StartupTech",
          position: "Senior Full Stack Developer",
          startDate: "Apr 2021",
          endDate: "Present",
          description:
            "Lead development of React/Node.js applications serving 1M+ users. Implemented CI/CD pipelines reducing deployment time by 70%, built real-time features using WebSockets, and mentored 5 junior developers.",
        },
        {
          company: "WebDev Solutions",
          position: "Full Stack Developer",
          startDate: "Jan 2019",
          endDate: "Mar 2021",
          description:
            "Developed e-commerce platforms using React, Express, and MongoDB. Optimized application performance achieving 40% faster load times, integrated payment systems, and implemented responsive designs.",
        },
        {
          company: "CodeCraft",
          position: "Frontend Developer",
          startDate: "Jun 2017",
          endDate: "Dec 2018",
          description:
            "Built interactive web applications using Vue.js and modern CSS frameworks. Collaborated with UX designers to implement pixel-perfect designs and ensured cross-browser compatibility.",
        },
      ],
      education: [
        {
          institution: "University of Texas at Austin",
          degree: "Bachelor of Science",
          field: "Computer Science",
          startDate: "2013",
          endDate: "2017",
        },
      ],
      skills: [
        "JavaScript",
        "React",
        "Node.js",
        "Python",
        "AWS",
        "Docker",
        "MongoDB",
        "PostgreSQL",
        "Git",
        "CI/CD",
        "TypeScript",
        "GraphQL",
      ],
    },
  };

  return (
    sampleDataByTemplate[template as keyof typeof sampleDataByTemplate] ||
    sampleDataByTemplate.modern
  );
};

// Helper function to check if user data is empty
const isDataEmpty = (data: ResumeData): boolean => {
  const hasPersonalInfo =
    data.personal.name || data.personal.title || data.personal.email;
  const hasExperience = data.experience.some(
    (exp) => exp.company || exp.position
  );
  const hasEducation = data.education.some(
    (edu) => edu.institution || edu.degree
  );
  const hasSkills = data.skills.length > 0;

  return !hasPersonalInfo && !hasExperience && !hasEducation && !hasSkills;
};

export function ResumePreview({ template }: ResumePreviewProps) {
  const resumeData = useResumeStore((state) => state.resumeData);

  // Use sample data if user data is empty, otherwise use user data
  const displayData = isDataEmpty(resumeData)
    ? getSampleData(template)
    : resumeData;

  const renderTemplate = () => {
    switch (template) {
      case "modern":
        return <ModernTemplate data={displayData} />;
      case "professional":
        return <ProfessionalTemplate data={displayData} />;
      case "creative":
        return <CreativeTemplate data={displayData} />;
      case "minimal":
        return <MinimalTemplate data={displayData} />;
      case "executive":
        return <ExecutiveTemplate data={displayData} />;
      case "technical":
        return <TechnicalTemplate data={displayData} />;
      default:
        return <ModernTemplate data={displayData} />;
    }
  };

  return (
    <div id="resume-to-download" className="w-full h-full">
      {renderTemplate()}
    </div>
  );
}
