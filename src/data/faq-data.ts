interface FaqItem {
    question: string;
    answer: string;
}

export const faqData: FaqItem[] = [
    {
        question: "What is the College Alumni Platform?",
        answer:
            "The College Alumni Platform is your dedicated digital hub, centralizing essential career resources to empower your professional journey. It offers personalised career guidance tailored to your studies, a customisable CV-building tool for professional documents, moderated discussion forums for community support, and networking functionality to connect you with alumni and employers.",
    },
    {
        question: "Do I need to create an account to use the platform?",
        answer:
            "Yes, you need to sign up to access alumni connections, mentorship requests, and forums. However, some general content/Forums may be available to guests.",
    },
    {
        question: "How do I create an account?",
        answer:
            "Click on the Sign Up button on the homepage, enter your details, and verify your email to complete registration",
    },
    {
        question: "Can I create my own discussion thread?",
        answer:
            "Yes, registered users can start new discussion threads and participate in existing ones.",
    },
    {
        question: "How will I know if my mentorship request is accepted?",
        answer:
            "You will receive an email notification and a message on your dashboard once your request is accepted.",
    },
    {
        question: "How do I connect with a senior/alumni mentor?",
        answer:
            "You can browse available mentors and send a mentorship request through their profile page. ",
    },
];