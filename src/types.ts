import React from 'react';

export interface Metric {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface CaseStudyData {
  client: {
    name: string;
    logoUrl: string;
    industry: string;
    companySize: string;
  };
  hero: {
    title: string;
    subtitle: string;
    imageUrl: string;
  };
  overview: {
    title: string;
    description: string;
  };
  challenge: {
    title: string;
    description: string;
    points: string[];
  };
  solution: {
    title: string;
    description: string;
    features: { title: string; description: string }[];
    imageUrl: string;
  };
  results: {
    title: string;
    description: string;
    metrics: Metric[];
  };
  testimonial: {
    quote: string;
    author: string;
    role: string;
    avatarUrl: string;
  };
  cta: {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
  };
}
