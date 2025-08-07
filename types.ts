import { ReactNode } from 'react';

export interface Script {
  label: string;
  content: string;
}

export interface ActionItem {
  title: string;
  description?: ReactNode;
  scripts?: Script[];
}

export interface CourseTopic {
  id: number;
  title: string;
  icon: ReactNode;
  mindset: {
    title: string;
    content: ReactNode;
  };
  action: {
    title: string;
    content?: ReactNode;
    items?: ActionItem[];
  };
}