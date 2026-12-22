/**
 * Centralized portfolio data & feature flags.
 *
 * Content populated from Seelam Lakshmi Sai Krishna's resume.
 * - Portrait image: drop your photo at `public/images/profile.jpg` and update `hero.avatar`.
 * - Resume PDF: drop your resume PDF at `public/resume.pdf`.
 * - Projects section: add Markdown case studies in `src/content/projects/`
 *   and flip `features.showProjects` to `true`.
 */

export interface ExperienceProject {
  title: string;
  highlights: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  projects: ExperienceProject[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  icon: 'code' | 'layers' | 'sparkles' | 'wrench';
  items: string[];
}

export interface PatentItem {
  title: string;
}

export interface AchievementItem {
  title: string;
  date: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export type AnalyticsConfig =
  | { provider: 'none' }
  | { provider: 'plausible'; domain: string; scriptSrc?: string }
  | { provider: 'umami'; websiteId: string; scriptSrc: string }
  | { provider: 'cloudflare'; token: string };

export interface SiteProfile {
  brand: {
    monogram: string;
    name: string;
    fullName: string;
    jobTitle: string;
  };
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
    twitterHandle?: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    tagline: string;
    location: string;
    avatar: string;
    avatarAlt: string;
    avatarCaption?: string;
    focusTags: string[];
    resumeUrl: string;
    resumeFileName: string;
  };
  contact: {
    email: string;
    linkedin: string;
    github: string;
    scholar?: string;
    kaggle?: string;
  };
  features: {
    /** Flip to `true` once you add real project case studies in `src/content/projects/` */
    showProjects: boolean;
  };
  analytics: AnalyticsConfig;
  experience: ExperienceItem[];
  skills: SkillGroup[];
  patents: PatentItem[];
  achievements: AchievementItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
}

export const profile: SiteProfile = {
  brand: {
    monogram: 'SK',
    name: 'Sai Krishna',
    fullName: 'Seelam Lakshmi Sai Krishna',
    jobTitle: 'Software Engineer III at Google · ML & Computer Vision',
  },
  seo: {
    title: 'Seelam Lakshmi Sai Krishna — AI, ML & Computer Vision Engineer',
    description:
      'Software Engineer III at Google and ex-Staff Engineer with 7+ years building production agentic workflows, computer vision systems, deep learning pipelines, and quantization workflows. B.Tech CSE, IIT Delhi.',
    siteUrl: 'https://slskrishna.github.io',
    ogImage: '/images/og-image.jpg',
  },
  hero: {
    eyebrow: 'Software Engineer III @ Google · Ex-Staff Engineer',
    headline: 'Building vision systems,',
    headlineAccent: 'production ML & tool-use agents.',
    tagline:
      '7+ years designing, optimizing, and deploying agentic workflows and complex computer vision deep learning models—alongside scalable ML pipelines.',
    location: 'Hyderabad',
    avatar: '/images/profile-optimized.jpg',
    avatarAlt: 'Portrait of Seelam Lakshmi Sai Krishna',
    avatarCaption: 'CV · AI AGENTS',
    focusTags: ['Computer Vision', 'Production ML', 'AI Agents', 'PyTorch', 'Quantization'],
    resumeUrl: '/resume.pdf',
    resumeFileName: 'Sai_Krishna_Resume.pdf',
  },
  contact: {
    email: 'slskrishna1998@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sai-krishna-065917118/',
    github: 'https://github.com/slskrishna',
  },
  features: {
    // Hidden by default until real project case studies are added in `src/content/projects/`.
    showProjects: false,
  },
  analytics: {
    // Hook ready for post-hosting setup: 'plausible' | 'umami' | 'cloudflare' | 'none'
    provider: 'none',
  },
  experience: [
    {
      role: 'Software Engineer III',
      company: 'Google',
      location: 'Hyderabad',
      period: 'Aug 2025 – Present',
      projects: [
        {
          title: 'ML-Driven Outlier Detection Framework',
          highlights: [
            'Designed and engineered an end-to-end Python ML outlier detection stack, scaling automated anomaly detection from **0 to 80+ distinct compensation plans**.',
            'Engineered multivariate Isolation Forest pipelines integrating mixed numeric and categorical training cohorts with contamination quantile scoring and DIFFI-based feature importance diagnostics.',
            'Built a robust model persistence layer featuring LRU caching and transient network I/O retry logic to ensure **100% reproducible pipeline scoring** and low-latency execution.',
          ],
        },
      ],
      stack: ['Python', 'Isolation Forest', 'DIFFI', 'LRU Caching', 'ML Pipelines'],
    },
    {
      role: 'Staff Engineer',
      company: 'Enphase Solar Private Limited',
      location: 'Bengaluru',
      period: 'Oct 2021 – Aug 2025',
      projects: [
        {
          title: 'Auto-Roof Detection & Classification',
          highlights: [
            'Led a team of engineers to architect a deep learning model for roof-line detection in 2D orthogonal imagery, achieving a **7% improvement in accuracy** through optimized model architecture.',
            'Engineered a robust data pipeline architecture that automated data curation from an in-built design tool, increasing curated data from **3k to 15k**.',
            'Refined the detection model to classify roof edges, aiding in 3D reconstruction with **92% rooftype accuracy** and **85% wall accuracy**.',
            'Developed a post-processing algorithm that improved output accuracy by **2%** compared to the baseline model.',
          ],
        },
        {
          title: 'Roof Obstruction Detection',
          highlights: [
            'Optimized RCNN architecture to accurately detect pre-placed panels and porch regions on roofs, achieving **92% and 95% accuracy** respectively.',
            'Quantized the model to an **8-bit architecture**, reducing inference time by **4×**.',
            'Proposed and implemented an algorithm to enhance the visual experience by addressing obstructions on the tool, increasing usable roof space by **5%**.',
          ],
        },
      ],
      stack: ['PyTorch', 'OpenCV', 'RCNN', 'Quantization', '3D Reconstruction', 'AWS'],
    },
    {
      role: 'Research Engineer',
      company: 'OnePlus R&D Private Limited',
      location: 'Hyderabad',
      period: 'July 2019 – Sept 2021',
      projects: [
        {
          title: 'Background Scene Classification',
          highlights: [
            'Leveraged state-of-the-art classification architecture to enhance scene classification accuracy by **1.2% to 98.3%**.',
            'Refined model layers for quantization-aware training, resulting in a **5× performance improvement** in deployed environments with minimal loss of accuracy.',
            'Implemented an efficient dataloader pipeline to mitigate class imbalance in the dataset, improving accuracy by **0.8%**.',
          ],
        },
        {
          title: 'Glare Removal from Eyeglasses',
          highlights: [
            'Reconstructed eye regions by removing glare from external light sources, achieving a **Peak Signal-to-Noise Ratio (PSNR) of 33**.',
            'Designed a novel data pipeline for datasets derived from **3D OBJ files** of faces and glasses.',
            'Introduced artificial glare and varied pose structures using **GAN architectures**, resulting in the creation of **3k images**.',
          ],
        },
      ],
      stack: ['PyTorch', 'TensorFlow', 'QAT', 'GANs', 'OpenCV', '3D OBJ'],
    },
  ],
  skills: [
    {
      category: 'Languages',
      description: 'Production programming across ML systems, backend services, and analytics.',
      icon: 'code',
      items: ['Python', 'Java', 'TypeScript', 'SQL'],
    },
    {
      category: 'Frameworks',
      description: 'Deep learning, computer vision, and decision-forest tooling.',
      icon: 'layers',
      items: ['PyTorch', 'TensorFlow', 'OpenCV', 'Keras', 'YDF'],
    },
    {
      category: 'Specializations',
      description: 'Core applied AI domains from perception to efficient deployment and agents.',
      icon: 'sparkles',
      items: [
        'Neural Networks',
        'Computer Vision',
        'Transformers',
        'Quantization',
        'AI Agents / Tool Calling',
      ],
    },
    {
      category: 'Tools',
      description: 'Cloud infrastructure, containers, observability, and distributed databases.',
      icon: 'wrench',
      items: ['AWS', 'Git', 'Docker', 'Kubernetes', 'Mezmo', 'Dynatrace', 'Spanner'],
    },
  ],
  patents: [
    {
      title: 'Rule-Based Pre-Execution Validation of Financial Transactions with Generative Explanations.',
    },
    {
      title: 'System and Method for Automated Device Selection Utilizing Noiseless Voice Recognition.',
    },
    {
      title: 'Method and System for Remote Control of IoT Devices over Secure Cellular Networks.',
    },
    {
      title: 'System and Method for Automated Filtering of Irrelevant Files from Social Media Applications.',
    },
  ],
  achievements: [
    {
      title: 'Received **Enphase Energizer** award for deployment of key ARD features.',
      date: 'March 2023',
    },
    {
      title: 'Received **OnePlus Performer** award for development of the scene classification model.',
      date: 'Nov 2020',
    },
    {
      title: 'Ranked **512** in the Joint Entrance Examination (JEE) Advanced.',
      date: '2015',
    },
  ],
  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Indian Institute of Technology, Delhi',
      location: 'New Delhi',
      period: 'July 2015 – May 2019',
    },
  ],
  certifications: [],
};
