import { Skills } from '@/lib/types';

export const skillsData: Skills = {
  frontend: {
    languages: ["JavaScript/ES6", "TypeScript"],
    frameworks: ["React", "Vue", "NextJS", "Redux", "MobX", "Vuex"],
    ui: ["Material UI", "Tailwind CSS", "Ant Design", "Vuesax", "Bootstrap UI"],
    mobile: ["Expo"]
  },
  backend: {
    languages: ["Node.js", "Python", "PHP", "C#"],
    frameworks: ["Express.js", "Django", "Laravel", ".Net"],
    apis: ["RESTful", "GraphQL", "WebSocket", "WebRTC"],
    auth: ["JWT", "OAuth2", "Passport.js"]
  },
  database: {
    sql: ["PostgreSQL", "MySQL", "MS SQL Server"],
    nosql: ["MongoDB"],
    cache: ["Redis", "Socket.io"],
    orm: ["Eloquent", "Prisma", "Mongoose", "Entity Framework"]
  },
  devops: {
    cloud: ["AWS", "Vercel"],
    container: ["Docker"],
    ci: ["GitHub Actions", "GitLab CI", "Jenkins"],
    monitoring: ["CloudWatch", "ELK Stack"]
  },
  tools: {
    versionControl: ["Git", "GitHub", "GitLab"],
    testing: ["Jest", "Mocha", "Chai", "PHPUnit"],
    architecture: ["Microservices", "MVC", "Clean Architecture", "Monolithic", "Monorepo"]
  }
};