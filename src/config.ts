const researchRepository = "https://github.com/ArnavB11/recommender-systems";

export const config = {
    developer: {
        name: "Thanay",
        fullName: "Thanay Bodda",
        title: "AI/ML & Full-Stack Developer",
    },
    social: {
        github: "thanay2007",
        email: "thanaybodda@gmail.com",
        location: "Srikakulam, Andhra Pradesh, India"
    },
    about: {
        title: "About Me",
        description: "I’m an AI undergraduate at SVNIT building full-stack applications and researching recommender systems. My applied ML work includes analyzing sentiment in social media posts. I lead cloud computing at GDGC SVNIT and have won prizes at two hackathons, including second place at the IES Hackathon."
    },
    research: [
        {
            position: "Undergraduate Researcher",
            company: "SVNIT",
            period: "Present",
            description: "Under Dr. Rahul Shrivastava, I study how recommender systems can serve both the people using them and the providers whose content they rank. Our OMNI-BAR project uses neural collaborative filtering and multi-objective re-ranking to balance novelty, serendipity, and fair exposure."
        }
    ],
    achievements: [
        {
            position: "IES Hackathon",
            company: "MIT India",
            period: "2026",
            description: "Placed 2nd and won ₹1,00,000 in prize money."
        },
        {
            position: "E-Rakshak Hackathon",
            company: "NEXUS SVNIT",
            period: "2026",
            description: "Placed 4th and won ₹20,000 in prize money."
        },
        {
            position: "Internet of Things",
            company: "NPTEL",
            period: "2026",
            description: "Scored 94/100 and ranked in the top 2% of the course."
        },
        {
            position: "School Head Boy",
            company: "Salmiya Indian Model School, Kuwait",
            period: "2024",
            description: "Represented the student body, coordinated school events, and helped students and faculty stay in touch through the student council."
        }
    ],
    experiences: [
        {
            position: "B.Tech in Artificial Intelligence",
            company: "Sardar Vallabhbhai National Institute of Technology, Surat (SVNIT)",
            period: "2024 - 2028",
            description: "Studying artificial intelligence, with undergraduate research in recommender systems and hands-on experience building machine learning applications."
        },
        {
            position: "Class XII",
            company: "Salmiya Indian Model School, Kuwait",
            period: "Graduated 2024",
            description: "Completed Class XII and served as Head Boy, coordinating school events and representing students on the council."
        }
    ],
    projects: [
        {
            id: "sentinel",
            title: "Sentinel",
            featured: true,
            category: "Applied AI / Multilingual NLP",
            technologies: "FastAPI, React, PyTorch, MuRIL, Gemini Live",
            image: "/images/sentinel-cover.webp",
            repository: "https://github.com/thanay2007/Sentinel",
            description: "Sentinel monitors sentiment across social media platforms in English, Hindi, Gujarati, Hinglish, and Gujlish. A multilingual voice assistant lets users ask questions and navigate the dashboard by speaking."
        },
        {
            id: "stride",
            title: "Stride",
            featured: true,
            category: "E-commerce / 3D Product Studio",
            technologies: "Next.js, TypeScript, Neon Postgres, Python",
            image: "/images/stride-cover.webp",
            repository: "https://github.com/thanay2007/Stride",
            description: "An India-focused footwear storefront with product customization, 360° previews, and a studio for building 3D models from product photos. The admin console manages the catalog, inventory, campaigns, and test orders."
        },
        {
            id: "modelserve",
            title: "ModelServe",
            featured: true,
            category: "ML Infrastructure / Inference",
            technologies: "ONNX Runtime, FastAPI, Python, Next.js",
            image: "/images/modelserve-cover.webp",
            repository: "https://github.com/thanay2007/ModelServe",
            description: "Serves ONNX models over HTTP and batches compatible requests around their deadlines. A web console shows scheduling decisions, benchmarks, and predicted versus measured latency."
        },
        {
            id: "codelens",
            title: "CodeLens",
            featured: true,
            category: "Developer Tools / Applied AI",
            technologies: "Next.js, TypeScript, Gemini, Groq, Pinecone, Mermaid",
            image: "/images/codelens-cover.webp",
            repository: "https://github.com/thanay2007/CodeLens",
            description: "Turns public GitHub repositories into interactive architecture diagrams, explorable file trees, and plain-language documentation. A retrieval-augmented chatbot answers questions using the repository’s source files."
        },
        {
            id: "rail-relay",
            title: "Rail Relay",
            category: "Full-Stack / Travel Planning",
            technologies: "React, TypeScript, FastAPI, AWS",
            image: "/images/rail-relay-cover.webp",
            repository: "https://github.com/MukheshTeja/AWS-FOGMODE",
            description: "An installable railway journey planner for India. Compare direct trains and connecting journeys by travel time, estimated platform walks, and forecast visibility at each transfer."
        },
        {
            id: "rabuste",
            title: "Rabuste",
            category: "Full-Stack / Café E-commerce",
            technologies: "React, TypeScript, Tailwind CSS, Node.js, Gemini API",
            image: "/images/rabuste-cover.webp",
            repository: "https://github.com/ArnavB11/GWOC-26-MOGS",
            description: "A full-stack storefront built for Rabuste Café in Surat during GWOC. Features an interactive menu, cart, simulated checkout, order tracking, and a Gemini-powered menu assistant."
        },
        {
            id: "omni",
            title: "Omni",
            category: "Research / Recommender Systems",
            technologies: "Python, PyTorch, NeuMF, NSGA-II",
            image: "/images/omni-cover.webp",
            repository: researchRepository,
            description: "OMNI-BAR re-ranks movie recommendations to balance personalized genre novelty, unexpected but relevant picks, and fair exposure for content providers."
        },
        {
            id: "verifex",
            title: "Verifex",
            category: "Document Forensics / Computer Vision",
            technologies: "Next.js, FastAPI, OpenCV, PyTorch, OCR",
            image: "/images/verifex-cover.webp",
            repository: "https://github.com/thanay2007/Verifex",
            description: "Helps reviewers inspect PDFs and images for signs of editing. OCR, computer vision, and U-Net heatmaps highlight regions for review. A separate issuer check compares an uploaded copy with a digitally signed record."
        }
    ],
    contact: {
        email: "thanaybodda@gmail.com",
        github: "https://github.com/thanay2007",
        linkedin: "https://www.linkedin.com/in/thanay-bodda-b0972b170/",
        leetcode: "https://leetcode.com/u/thanayb07/"
    },
    activities: [
        {
            title: "Undergraduate Research",
            subtitle: "With Dr. Rahul Shrivastava · SVNIT",
            description: "I work on OMNI-BAR, a movie recommender that re-ranks results to surface novel, unexpectedly relevant picks and give content providers fairer exposure.",
            link: { label: "View the research repository", url: researchRepository }
        },
        {
            title: "Open to Internships",
            subtitle: "Software engineering · Applied AI/ML",
            description: "I’m looking for an internship where I can build web features end to end or work on applied ML, from training and evaluating a model to integrating it into a product.",
            link: { label: "Get in touch", url: "#contact" }
        },
        {
            title: "Cloud Computing Lead",
            subtitle: "Google Developer Groups on Campus · SVNIT",
            description: "I lead the cloud computing track at GDGC SVNIT, helping students learn about cloud tools and share what they’ve learned with peers."
        }
    ]
};
