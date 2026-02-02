
import { CVData } from './types';

export const SENAL_CV_DATA: CVData = {
  personalInfo: {
    name: "Senal Dharmasiri",
    title: "PhD Candidate in Computer Science",
    bio: "Passionate researcher focused on Distributed Systems, Machine Learning optimization, and High-Performance Computing. Currently exploring the intersection of scalable AI and green computing paradigms.",
    email: "senal.dharmasiri@example.edu",
    location: "Colombo, Sri Lanka / Virtual",
    links: {
      github: "https://github.com/senal-dharmasiri",
      linkedin: "https://linkedin.com/in/senal-dharmasiri",
      scholar: "https://scholar.google.com/citations?user=placeholder",
      twitter: "https://twitter.com/senal_d"
    }
  },
  researchInterests: [
    "Scalable Machine Learning",
    "Distributed Consensus Protocols",
    "Resource-Efficient Cloud Computing",
    "Privacy-Preserving AI"
  ],
  education: [
    {
      degree: "Ph.D. in Computer Science",
      institution: "Leading Global University",
      location: "USA",
      period: "2022 — Present",
      description: "Focusing on decentralized training of large-scale neural networks."
    },
    {
      degree: "B.Sc. (Hons) in Engineering",
      institution: "University of Moratuwa",
      location: "Sri Lanka",
      period: "2017 — 2021",
      description: "Specialized in Computer Science & Engineering. First Class Honors."
    }
  ],
  experience: [
    {
      role: "Graduate Research Assistant",
      organization: "Cloud Systems Lab",
      location: "Remote/Campus",
      period: "2022 — Present",
      highlights: [
        "Developing a novel framework for gradient compression in distributed SGD.",
        "Collaborating with industry partners to implement energy-efficient inference pipelines.",
        "Mentoring 3 undergraduate students on senior design projects."
      ]
    },
    {
      role: "Software Engineering Intern",
      organization: "Tech Giant Inc.",
      location: "California, USA (Remote)",
      period: "Summer 2021",
      highlights: [
        "Optimized backend data pipelines resulting in a 15% reduction in latency.",
        "Implemented automated testing for mission-critical microservices.",
        "Contributed to the core internal ML infrastructure used by 100+ teams."
      ]
    }
  ],
  publications: [
    {
      title: "Efficient Federated Learning via Adaptive Gradient Quantization",
      authors: "S. Dharmasiri, J. Doe, A. Smith",
      venue: "International Conference on Machine Learning (ICML)",
      year: "2024",
      type: "Conference",
      link: "#"
    },
    {
      title: "Towards Carbon-Neutral Distributed Systems: A Survey",
      authors: "S. Dharmasiri, R. Kumar",
      venue: "Journal of Sustainable Computing",
      year: "2023",
      type: "Journal",
      link: "#"
    },
    {
      title: "Scalable Consensus for Private Blockchains",
      authors: "S. Dharmasiri, M. Silva",
      venue: "IEEE Cloud Computing",
      year: "2022",
      type: "Conference",
      link: "#"
    }
  ],
  projects: [
    {
      name: "DistriPipe",
      description: "A Python library for distributed pipeline parallelism in deep learning.",
      tech: ["Python", "PyTorch", "gRPC", "Docker"],
      link: "https://github.com/senal-dharmasiri/distripipe"
    },
    {
      name: "GreenScheduler",
      description: "Energy-aware kubernetes scheduler that prioritizes low-carbon footprint regions.",
      tech: ["Go", "Kubernetes", "Prometheus"],
      link: "https://github.com/senal-dharmasiri/greenscheduler"
    }
  ],
  skills: [
    {
      category: "Programming",
      items: ["Python", "C++", "Go", "TypeScript", "Rust"]
    },
    {
      category: "Machine Learning",
      items: ["PyTorch", "TensorFlow", "JAX", "HuggingFace"]
    },
    {
      category: "Systems & Infrastructure",
      items: ["Docker", "Kubernetes", "AWS/GCP", "Linux Kernel"]
    }
  ]
};
