import { CaseStudyData } from '../types';

export const mockCaseStudy: CaseStudyData = {
  client: {
    name: "Acme Corp",
    logoUrl: "https://picsum.photos/seed/acmelogo/200/80?grayscale",
    industry: "Financial Services",
    companySize: "1,000+ Employees",
  },
  hero: {
    title: "How Acme Corp Increased Revenue by 45% in 6 Months",
    subtitle: "A complete digital transformation journey that streamlined operations and unlocked new growth channels.",
    imageUrl: "https://picsum.photos/seed/office/1920/1080?blur=2",
  },
  overview: {
    title: "Client Overview",
    description: "Acme Corp is a leading financial services provider with over 20 years of experience. Despite their strong market position, they were struggling to adapt to the digital-first expectations of modern consumers, leading to stagnant growth and increasing customer churn.",
  },
  challenge: {
    title: "The Challenge",
    description: "The primary obstacle was an outdated legacy system that siloed data across departments. This resulted in slow response times, a disjointed customer experience, and an inability to launch new digital products quickly.",
    points: [
      "Legacy infrastructure causing 30% slower processing times.",
      "Data silos preventing a unified view of the customer.",
      "High customer churn rate of 15% annually.",
      "Inability to scale operations without proportional headcount increases."
    ],
  },
  solution: {
    title: "Our Strategy & Solution",
    description: "We partnered with Acme Corp to architect and implement a modern, cloud-native platform. Our approach focused on decoupling their monolithic architecture into microservices, enabling rapid iteration and seamless data flow.",
    features: [
      {
        title: "Cloud Migration",
        description: "Migrated core services to a scalable cloud infrastructure, ensuring 99.99% uptime and reducing infrastructure costs."
      },
      {
        title: "Unified Data Platform",
        description: "Implemented a centralized data lake to break down silos, providing real-time analytics and customer insights."
      },
      {
        title: "Omnichannel Experience",
        description: "Redesigned the customer portal and mobile app for a frictionless, intuitive user journey across all touchpoints."
      }
    ],
    imageUrl: "https://picsum.photos/seed/dashboard/1200/800",
  },
  results: {
    title: "The Results",
    description: "The transformation yielded immediate and significant impact across the organization. Acme Corp not only reversed their churn trend but also established a new standard for digital agility in their sector.",
    metrics: [
      {
        value: "45%",
        label: "Increase in Digital Revenue",
      },
      {
        value: "3x",
        label: "Faster Time-to-Market",
      },
      {
        value: "-60%",
        label: "Reduction in Customer Churn",
      },
      {
        value: "$2.5M",
        label: "Annual Operational Savings",
      }
    ],
  },
  testimonial: {
    quote: "The transformation we achieved together was nothing short of remarkable. We've not only modernized our tech stack but fundamentally changed how we serve our customers and grow our business.",
    author: "Jane Doe",
    role: "Chief Technology Officer, Acme Corp",
    avatarUrl: "https://picsum.photos/seed/janedoe/150/150",
  },
  cta: {
    title: "Ready to achieve similar results?",
    description: "Let's discuss how we can help your organization overcome its unique challenges and unlock new growth.",
    buttonText: "Schedule a Consultation",
    buttonLink: "#",
  },
};
