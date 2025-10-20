import { Project } from '@/lib/types';

export const projectsData: Project[] = [
  {
    name: "FreshClinics",
    period: "5/2023 - 7/2025",
    team: "Team: 11",
    role: "Fullstack Developer | Technical Lead",
    tech: ["Vue.js", "Node.js", "MongoDB", "AWS", "SFTP", "Push Notifications(FCM)", "Cron Jobs", "Prismic CMS", "REST APIs"],
    description: "A web-based business system for cosmetics professionals around Australia.",
    link: "https://app.freshclinics.com.au",
    frontend: [
      "Developed Tiered Pricing discount, Resource Hub, Frello Integration, EMR modules",
      "Bug fixing and performance optimization",
      "Optimize user permission and role management routing",
      "Optimized UI/UX for better user engagement & retention",
    ],
    backend: [
      "Designed and implemented RESTful APIs for business logic",
      "Developed cron jobs for automated tasks like expected delivery & low balance notifications",
      "Optimized database queries for performance improvements",
      "Integrated third-party services like Prismic CMS, Evolus, Frello",
      "Implemented secure SFTP file transfers for order details",
    ]
  },
  {
    name: "Bruno - Video Screen Recorder",
    period: "2020 - 2021",
    team: "Team: 8",
    role: "Software Engineer | Fullstack Developer",
    tech: ["Vue.js", "Django", "Postgre", "AWS", "WebRTC", "Vite", "Chrome Extensions", "REST APIs"],
    description: "brüno is a video recording and messaging application with quick sharing features.",
    link: "https://chromewebstore.google.com/detail/br%C3%BCno-video-recording-mes/njdlopcbehpmicflpneggjceddmoeoei?hl=en",
    frontend: [
      "Developed Workspace, Recording, Sharing Recording, Video Transcribe, Video Translation, and Workspace Settings modules",
      "Bug fixing and performance optimization",
      "Optimized UI/UX for better user engagement & retention",
      "Implemented Chrome Extension for easy access to recording features(play, replay, & w/ timestamp)",
    ],
    backend: [
      "Designed and implemented RESTful APIs for business logic",
      "Developed video processing workflows triggering AWS Transcribe & AWS Translate after video upload to S3",
    ]
  },
  {
    name: "Chiteki Zaisan",
    period: "2019 - 2020",
    team: "Team: 6",
    role: "Software Engineer | Fullstack Developer",
    tech: ["Nextjs", "React", ".NET C#(API)", "MS SQL Server", "TypeScript", "Tailwind CSS", "MobX", "REST APIs"],
    description: "A Joint Master Application that is a record keeping of the \"products/inventions\" relating to patents, grants, insurances.",
    link: "#",
    frontend: [
      "Developed Patent Form & Patent Insurance & Grant Report  modules",
      "Bug fixing and performance optimization",
      "Optimized UI/UX for better user engagement & retention",
    ],
    backend: [
      "Designed and implemented RESTful APIs for business logic",
      "Developed CSV report generation for various records(patents, grants, insurances, etc.)",
      "Optimized database queries for performance improvements",
    ]
  },
  {
    name: "ReviewBuzz",
    period: "2018 - 2019",
    team: "Team: 14",
    role: "Software Engineer | Fullstack Developer",
    tech: ["Vue.js", "Django", "Postgres", "AWS", "Twilio", "Docker", "Socket.io", "REST APIs"],
    description: "ReviewBuzz features an easy way to earn, track, and manage all your online reviews in one place",
    link: "https://management.rbfeedback.com/",
    frontend: [
      "Developed Dashboard, Company Information, Reviews, & Employees modules",
      "Bug fixing and performance optimization",
      "Optimized UI/UX for better user engagement & retention",
    ],
    backend: [
      "Designed and implemented RESTful APIs for business logic",
    ]
  }
];