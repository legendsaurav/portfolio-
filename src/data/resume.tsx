import { Icons } from "@/components/icons";
import { FileText, HomeIcon } from "lucide-react";

export const DATA = {
  name: "Saurav Saha",
  initials: "SS",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://github.com/legendsaurav",
  location: "India",
  description:
    "Engineering Physics undergraduate building full-stack products and applied AI systems.",
  summary:
    "I'm a B.Tech Engineering Physics undergraduate at the Indian Institute of Technology, Ropar. I enjoy building end-to-end software, exploring practical AI, and applying scientific computing to research problems. My work spans career tools, desktop AI, computational neuroscience, semiconductor device simulation, and embedded systems.",
  avatarUrl: "https://avatars.githubusercontent.com/u/193032901?v=4",
  skills: [
    { name: "Python" },
    { name: "C++" },
    { name: "MATLAB" },
    { name: "React" },
    { name: "TypeScript" },
    { name: "Vite" },
    { name: "Supabase" },
    { name: "Electron" },
    { name: "Node.js" },
    { name: "REST APIs" },
    { name: "GitHub API" },
    { name: "LLM Integration" },
    { name: "Browser Automation" },
    { name: "Brian2" },
    { name: "Scientific Computing" },
    { name: "Data Visualization" },
    { name: "Silvaco ATLAS TCAD" },
    { name: "Arduino" },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/legendsaurav",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/saurav-saha-b3198b324/",
        icon: Icons.linkedin,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "Indian Institute of Technology, Ropar",
      href: "https://www.iitrpr.ac.in/",
      location: "Rupnagar, India",
      title: "Project Intern — Full-Stack Web Development",
      logoUrl: "/iit-ropar-logo.png",
      start: "May 2026",
      end: undefined,
      description:
        "Architected Career Booster, a full-stack platform for students, alumni, professors, and recruiters across six integrated career and networking modules. Built a GitHub repository analyzer, exam question generator, and CV builder; developed a token-based professor internship portal and integrated the GitHub API.",
    },
    {
      company: "Indian Institute of Technology, Kharagpur",
      href: "https://www.iitkgp.ac.in/",
      location: "Kharagpur, India",
      title: "Research Intern — Semiconductor Devices & VLSI",
      logoUrl: "/iit-kharagpur-logo.png",
      start: "May 2026",
      end: undefined,
      description:
        "Simulated AlPN/GaN HEMT devices with Silvaco ATLAS TCAD and achieved greater than 95% agreement between simulated and theoretical Id–Vg characteristics.",
    },
    {
      company: "Perplexity AI",
      href: "https://www.perplexity.ai/",
      location: "Remote",
      title: "Campus Partner",
      logoUrl: "/perplexity-logo.svg",
      start: "September 2025",
      end: "December 2025",
      description:
        "Selected as a campus partner and organized AI and LLM awareness workshops at IIT Ropar.",
    },
    {
      company: "Indian Institute of Technology, Kharagpur",
      href: "https://www.iitkgp.ac.in/",
      location: "Kharagpur, India",
      title: "Research Intern — Computational Neuroscience",
      logoUrl: "/iit-kharagpur-logo.png",
      start: "May 2025",
      end: "July 2025",
      description:
        "Used Python and Brian2 to analyze spiking dynamics across multiple sensory stimulation frequencies. Compressed a Drosophila neural model from one million neurons to 10,000 while preserving spike-frequency patterns, and produced visualizations for ongoing lab research.",
    },
    {
      company: "Indian Institute of Technology, Kharagpur",
      href: "https://www.iitkgp.ac.in/",
      location: "Kharagpur, India",
      title: "Project Intern — Embedded Systems",
      logoUrl: "/iit-kharagpur-logo.png",
      start: "May 2025",
      end: "July 2025",
      description:
        "Designed a compact Arduino Uno-controlled Peltier thermal cycler with a four-state control system for biological experiments.",
    },
  ],
  education: [
    {
      school: "Indian Institute of Technology, Ropar",
      href: "https://www.iitrpr.ac.in/",
      degree: "B.Tech in Engineering Physics",
      logoUrl: "/iit-ropar-logo.png",
      start: "2024",
      end: "2028",
    },
    {
      school: "Kendriya Vidyalaya",
      href: "https://kvsangathan.nic.in/",
      degree: "Senior Secondary · CBSE",
      logoUrl: "/kendriya-vidyalaya-logo.png",
      start: "2024",
      end: "2024",
    },
    {
      school: "Kendriya Vidyalaya",
      href: "https://kvsangathan.nic.in/",
      degree: "Secondary · CBSE",
      logoUrl: "/kendriya-vidyalaya-logo.png",
      start: "2022",
      end: "2022",
    },
  ],
  projects: [
    {
      title: "Career Booster",
      href: "https://career-booster-didy.vercel.app",
      dates: "December 2025 - July 2026",
      description:
        "Built a role-based career platform for students, alumni, professors, and recruiters with six feature modules, real-time announcements, and three AI tools for CV creation, exam preparation, and GitHub project analysis.",
      technologies: [
        "React",
        "TypeScript",
        "Vite",
        "Supabase",
        "GitHub API",
        "LLM Integration",
      ],
      image: undefined,
      imageAlt: undefined,
      video: "/career-booster-demo.mp4",
      embedUrl: undefined,
      links: [
        {
          type: "Live Site",
          href: "https://career-booster-didy.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/legendsaurav/career_BOOSTER",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "Desktop AI Copilot",
      href: undefined,
      dates: "April 2026 - Present",
      description:
        "Created an Electron assistant that captures screen context and streams responses from local and cloud LLMs. Added project-based memory to carry context across sessions and a browser automation workflow for interacting with multiple LLM platforms.",
      technologies: ["Electron", "TypeScript", "LLM Integration", "Automation"],
      image: undefined,
      imageAlt: undefined,
      video: undefined,
      embedUrl: "https://www.youtube-nocookie.com/embed/C_cp952y6sE?rel=0",
      links: [
        {
          type: "YouTube",
          href: "https://youtu.be/C_cp952y6sE",
          icon: <Icons.youtube className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/legendsaurav/MINI_PERPLEXITY-AI-API-DONIMATOR-",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "Drosophila Neural Response Simulation",
      href: "https://github.com/legendsaurav/neuron",
      dates: "April 2025 - July 2025",
      description:
        "Built a Brian2 spiking-network simulation for a 10,000-neuron Drosophila model, compressed from a one-million-neuron connectome while preserving spike-rate patterns. Analyzed stimulation trials in Python and created neuron-activity visualizations.",
      technologies: ["Python", "Brian2", "Computational Neuroscience"],
      image: "/neural-response-simulation.svg",
      imageAlt: "Stylized Drosophila neural network and spike-response visualization",
      video: undefined,
      embedUrl: undefined,
      links: [
        {
          type: "Source",
          href: "https://github.com/legendsaurav/neuron",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "AlPN/GaN HEMT Device Simulation",
      href: "https://github.com/legendsaurav/semiconductors",
      dates: "April 2026 - July 2026",
      description:
        "Simulated AlPN/GaN HEMT structures with Silvaco ATLAS TCAD and generated Id–Vd and Id–Vg characteristics, validated within 5% of published experimental benchmarks.",
      technologies: ["Silvaco ATLAS TCAD", "VLSI", "Semiconductor Devices"],
      image: "/alpn-gan-hemt-schematic.png",
      imageAlt: "Schematic of AlPN/GaN HEMT layer structure",
      video: undefined,
      embedUrl: undefined,
      links: [
        {
          type: "Source",
          href: "https://github.com/legendsaurav/semiconductors",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Download report",
          href: "/alpn-gan-hemt-report.docx",
          download: true,
          icon: <FileText className="size-3" />,
        },
      ],
    },
    {
      title: "Arduino Peltier Thermal Cycler",
      href: undefined,
      dates: "April 2025 - July 2025",
      description:
        "Designed a compact, four-state Arduino Uno control system for a Peltier-based thermal cycler, targeting stable temperature control for biological experiments.",
      technologies: ["Arduino Uno", "Embedded Systems", "Control Logic"],
      image: undefined,
      imageAlt: undefined,
      video: "/peltier-thermal-cycler-demo.mp4",
      embedUrl: undefined,
      links: [
        {
          type: "Download PPT",
          href: "/peltier-thermal-cycler.pptx",
          download: true,
          icon: <FileText className="size-3" />,
        },
      ],
    },
  ],
  certifications: [
    {
      name: "Introduction to Generative AI",
      issuer: "Google Cloud",
    },
    {
      name: "AI-Powered Shopping Ads Certification",
      issuer: "Google Skillshop · 85% · April 2025",
    },
    {
      name: "Certificate of Excellence",
      issuer: "Indian Institute of Technology, Ropar",
    },
  ],
} as const;
