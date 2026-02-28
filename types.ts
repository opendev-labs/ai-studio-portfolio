import React from 'react';

export interface ProjectFeature {
  icon: 'layers' | 'cpu' | 'brain' | 'github' | 'link';
  title: string;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl: string;
  slug?: string;
  features?: ProjectFeature[];
}

export interface Exploration {
  title: string;
  description: string;
  url?: string;
  slug?: string;
  icon: React.ComponentType<{ className?: string }>;
}