import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Experience {
    company: string
    position: string
    startDate: string
    endDate: string
    description: string
}

export interface Education {
    institution: string
    degree: string
    field: string
    startDate: string
    endDate: string
}

export interface ResumeData {
    personal: {
        name: string
        title: string
        email: string
        phone: string
        location: string
        website: string
        summary: string
        languages: string
    }
    experience: Experience[]
    education: Education[]
    skills: string[]
}

export interface ResumeStore {
    resumeData: ResumeData
    updatePersonalInfo: (data: Partial<ResumeData["personal"]>) => void
    addExperience: () => void
    updateExperience: (index: number, data: Partial<Experience>) => void
    removeExperience: (index: number) => void
    addEducation: () => void
    updateEducation: (index: number, data: Partial<Education>) => void
    removeEducation: (index: number) => void
    addSkill: (skill: string) => void
    removeSkill: (index: number) => void
    resetResumeData: () => void
}

const initialResumeData: ResumeData = {
    personal: {
        name: "",
        title: "",
        email: "",
        phone: "",
        location: "",
        website: "",
        summary: "",
        languages: "",
    },
    experience: [
        {
            company: "",
            position: "",
            startDate: "",
            endDate: "",
            description: "",
        },
    ],
    education: [
        {
            institution: "",
            degree: "",
            field: "",
            startDate: "",
            endDate: "",
        },
    ],
    skills: [],
}

export const useResumeStore = create<ResumeStore>()(
    persist(
        (set) => ({
            resumeData: initialResumeData,

            updatePersonalInfo: (data) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        personal: {
                            ...state.resumeData.personal,
                            ...data,
                        },
                    },
                })),

            addExperience: () =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        experience: [
                            ...state.resumeData.experience,
                            {
                                company: "",
                                position: "",
                                startDate: "",
                                endDate: "",
                                description: "",
                            },
                        ],
                    },
                })),

            updateExperience: (index, data) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        experience: state.resumeData.experience.map((exp, i) => (i === index ? { ...exp, ...data } : exp)),
                    },
                })),

            removeExperience: (index) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        experience: state.resumeData.experience.filter((_, i) => i !== index),
                    },
                })),

            addEducation: () =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        education: [
                            ...state.resumeData.education,
                            {
                                institution: "",
                                degree: "",
                                field: "",
                                startDate: "",
                                endDate: "",
                            },
                        ],
                    },
                })),

            updateEducation: (index, data) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        education: state.resumeData.education.map((edu, i) => (i === index ? { ...edu, ...data } : edu)),
                    },
                })),

            removeEducation: (index) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        education: state.resumeData.education.filter((_, i) => i !== index),
                    },
                })),

            addSkill: (skill) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        skills: [...state.resumeData.skills, skill],
                    },
                })),

            removeSkill: (index) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        skills: state.resumeData.skills.filter((_, i) => i !== index),
                    },
                })),

            resetResumeData: () => set({ resumeData: initialResumeData }),
        }),
        {
            name: "resume-storage",
        },
    ),
)
