/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, SkillCategory, TimelineItem, Publication } from './types';

export const HERO_INFO = {
  firstName: "BRIJITH",
  lastName: "MANIKANDAN P",
  brandInitials: "BMP",
  tagline: "Software Engineer specializing in Full-Stack development, Machine Learning, DevOps, and Cloud Systems.",
  substatements: [
    "Computer Science Engineer (2027)",
    "Full-Stack | ML | DevOps | Cloud",
    "Chennai, India"
  ]
};

export const ABOUT_INFO = {
  statement: "Driven Computer Science Engineering student (2027 batch) with skills in software development, machine learning, cloud computing, and DevOps. Hands-on experience in building AI-based applications, automated CI/CD pipelines, and responsive web solutions using modern technologies. Strong foundation in programming, problem solving, networking, and cloud technologies with the ability to quickly learn and adapt to enterprise environments. Eager to contribute to innovative projects and grow within a technology-driven organization.",
  location: "Chennai, India",
  phone: "+91 638-193-1228",
  email: "brijith54@gmail.com",
  education: {
    degree: "B.E. Computer Science & Engineering",
    institution: "Rajalakshmi Engineering College, Chennai (2023 - 2027) • CGPA: 7.86 / 10",
    schoolDegree: "Senior Secondary (XII) – Science",
    schoolInstitution: "Velumanickam Matriculation Higher Secondary School (2023) • 89.83%"
  }
};

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: "LANGUAGES",
    items: ["Java", "Python", "JavaScript", "SQL", "HTML", "CSS", "Dart"]
  },
  {
    title: "FRAMEWORKS",
    items: ["React", "Node.js", "Express.js", "Flask", "Tailwind CSS", "Flutter"]
  },
  {
    title: "DEVOP & CLOUD",
    items: ["Jenkins", "Docker", "Docker Hub", "Azure VM", "Git", "GitHub", "Linux", "CI/CD"]
  },
  {
    title: "ML & DATA Science",
    items: ["TensorFlow", "Keras", "MobileNetV2", "DenseNet121", "Gradient Boosting", "OpenCV", "Scikit-learn", "SMOTE"]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "cicd-pipeline",
    title: "CI/CD Pipeline",
    subtitle: "Automated Cloud Deployment System",
    tags: ["Jenkins", "Docker", "Azure VM", "GitHub", "DevOps"],
    metrics: [
      { label: "Deployment Host", value: "Azure Virtual Machine" },
      { label: "Pipeline Motor", value: "Jenkins Automation" },
      { label: "Containerization", value: "Docker / Docker Hub" }
    ],
    description: "Designed and implemented a complete CI/CD pipeline using Jenkins, Docker, and Azure, automating the full build-test-deploy lifecycle from code push to live production on an Azure Virtual Machine.",
    details: [
      "Designed and implemented a complete automated build-test-deploy pipeline from scratch using Jenkins automation server.",
      "Containerized applications using Docker for extreme environmental consistency, and published verified images to Docker Hub registry.",
      "Configured secure GitHub Webhooks to trigger instant automated Jenkins pipelines and deploy fresh images on every code commit.",
      "Demonstrated core DevOps principles of automation, extreme scalability, containerization, and secure cloud infrastructure."
    ],
    architecture: [
      "Developer pushes new code changes to the GitHub repository.",
      "GitHub webhook triggers the remote Jenkins Automation server.",
      "Jenkins clones repo, runs unit tests, and compiles the application inside a temporary container.",
      "Docker builds a production-ready image and pushes it to Docker Hub.",
      "Jenkins SSHs into the Azure Virtual Machine, pulls the new Docker image, and restarts the environment with zero downtime."
    ]
  },
  {
    id: "crop-disease",
    title: "Crop Disease AI",
    subtitle: "Multi-Model Plant Disease Diagnosis Platform",
    tags: ["Python", "TensorFlow", "MobileNetV2", "CNN", "Flask", "REST API"],
    metrics: [
      { label: "Model Accuracy", value: "96.5% Validation" },
      { label: "Class Count", value: "15 Disease Classes" },
      { label: "Inference Speed", value: "sub-50ms CPU" }
    ],
    description: "Built a full-stack AI diagnostic platform classifying 15 plant disease classes across 3 crops (Tomato, Potato, Pepper) using a dual-model transfer learning framework to assist farmers with rapid diagnosis.",
    details: [
      "Designed a robust dual-model deep learning architecture trained on the PlantVillage dataset comprising 4,122 validation images.",
      "Fine-tuned MobileNetV2 with transfer learning (ImageNet weights, last 30 layers unfrozen) to achieve an exemplary 96.5% validation accuracy.",
      "Created a baseline custom 3-block convolutional neural network (CNN) which independently reached an 87% accuracy margin.",
      "Developed a production-grade backend REST API with smart lazy model caching, file uploads validation, and top-5 probability scores responses."
    ],
    architecture: [
      "Farmer uploads a leaf photograph through a modern glassmorphic AJAX-driven web dashboard.",
      "Flask REST API validates the image MIME type and file structure.",
      "Server extracts features using the fine-tuned pre-trained MobileNetV2 layers.",
      "Classifier returns a structured and sorted top-5 disease diagnosis with confidence metrics and treatment protocols."
    ]
  },
  {
    id: "diabetic-retinopathy",
    title: "Diabetic Retinopathy Detection",
    subtitle: "DenseNet121 Multi-Label Diagnostic Model",
    tags: ["DenseNet121", "OpenCV", "Transfer Learning", "Medical AI", "Intruder DB"],
    metrics: [
      { label: "Validation Accuracy", value: "87.8%" },
      { label: "Quadratic Kappa", value: "0.9214" },
      { label: "Dataset Sources", value: "APTOS, EyePACS, DRIVE, Messidor" }
    ],
    description: "Developed an advanced medical screening system utilizing the 121-layered DenseNet121 architecture. Trains on thousands of expert-labeled eye fundus images from public archives to diagnose and store cases classified by severity conditions, supported by an automated Outlier & Intruder Detection database layer.",
    details: [
      "Dataset Aggregation: Leverages thousands of masterly annotated fundus scans across varied conditions from public repositories like APTOS 2019 Blindness Detection, DRIVE, EyePACS, and Messidor, stored in sorted folders (normal/, mild/, moderate/, severe/, proliferative/).",
      "Model Training: Conducts multi-epoch transfers on DenseNet121 (121 layers) optimizing categorical cross-entropy loss, with strict validation loops tracking accuracy, sensitivity, and specificity margins to eliminate overfitting.",
      "Traceable File Organization: Automates image staging into predicted folders (e.g., predictions/mild/date_time.jpg) for auditability, future active-learning iterations, and rapid clinical review.",
      "Out-of-Distribution Intruder Database: Registers low-confidence, corrupt, or out-of-distribution unknown scans in a secure clinical Intruder Database to ensure verification loops and real-world system integrity support."
    ],
    architecture: [
      "Clinical fundus images annotated by medical experts from datasets (APTOS, EyePACS, Messidor, DRIVE) are loaded by sorted folders (normal/, mild/, moderate/, severe/, proliferative/).",
      "Inputs undergo contrast-limited adaptive histogram equalization (CLAHE) and noise filters before deep pipeline injection.",
      "DenseNet121 extracts dense structural features over 121 convolutional layers to identify lesions.",
      "Classifier executes categorical severity splits (normal to proliferative) and saves outputs into predictions/{severity}/{date_time}.jpg paths.",
      "Scans with anomalous artifacts or low model confidence are piped to the clinical Intruder Database for human review."
    ]
  }
];

export const PUBLICATION_DATA: Publication = {
  title: "Predicting Cyclonic Events: A Machine Learning Approach Using Weather Data",
  conference: "Proceedings of the 6th International Conference on Emerging Trends in Mathematical Sciences & Computing (IEMSC-25)",
  publisher: "Springer Nature",
  year: "2025",
  bullets: [
    "Co-authored a peer-reviewed research paper published by Springer Nature, comparing Gradient Boosting vs. Logistic Regression for cyclone event prediction using meteorological data (wind speed, air pressure, temperature, humidity).",
    "Addressed real-world extreme data challenges including label noise, missing value imputation, and severe class imbalance using SMOTE oversampling and StandardScaler feature normalization (80/20 train-test split).",
    "Conducted comprehensive mathematical feature importance analysis identifying precipitation probability, wind speed, and atmospheric pressure as the strongest storm triggers, visualized via confusion matrices and ROC curves."
  ]
};

export const TIMELINE_DATA: TimelineItem[] = [
  {
    year: "2025",
    role: "Springer Nature Published Researcher",
    organization: "IEMSC-25 Conference",
    description: "Successfully co-authored and defended a peer-reviewed research paper under Springer Nature comparing machine learning classifiers for high-impact cyclone predictions. Solved intensive meteorological datasets challenges.",
    achievements: [
      "Implemented SMOTE oversampling techniques to resolve acute data imbalance in severe cyclone incidents.",
      "Isolated wind speed and atmospheric drop boundaries as key mathematical indicators of major cyclones."
    ]
  },
  {
    year: "2025",
    role: "DevOps & Cloud Systems Architect",
    organization: "Personal Staging Infrastructure",
    description: "Conducted exhaustive engineering deploying automated pipelines integrating Jenkins, Docker, and Microsoft Azure VM from scratch. Established continuous feedback loops.",
    achievements: [
      "Designed automatic image construction triggers on GitHub commits with instant webhooks callbacks.",
      "Eliminated configuration errors by hosting consistent multi-tier testing zones inside container wrappers."
    ]
  },
  {
    year: "2025",
    role: "Hackathon Participant",
    organization: "Smart India Hackathon (Internal Round)",
    description: "Participated in the internal round of Smart India Hackathon at Rajalakshmi Engineering College. Demonstrated programming, problem-solving, and system design capabilities to build high-performance solutions.",
    achievements: [
      "Engineered robust rail inventory tracking concepts with off-grid data synchronization mechanics.",
      "Collaborated effectively within speed-focused team sprints to formulate conceptual technology architectures."
    ]
  },
  {
    year: "2023 - 2027",
    role: "B.E. Computer Science Undergrad",
    organization: "Rajalakshmi Engineering College, Chennai",
    description: "Undergoing extensive training in programming, theoretical algorithms, databases management, computer networks, and machine learning architectures.",
    achievements: [
      "Maintained a current, consistent CGPA score of 7.86 / 10.",
      "Active participant in technical development clubs and open-source contributions."
    ]
  },
  {
    year: "2023",
    role: "Senior Secondary Graduate (XII)",
    organization: "Velumanickam Matriculation School",
    description: "Completed intensive science, physics, chemistry, and mathematics programs to prepare for advanced mechanical and software computer engineering.",
    achievements: [
      "Achieved a top-tier cumulative percentage score of 89.83%.",
      "Elected science group representational team member."
    ]
  }
];

export const PHILOSOPHY_QUOTE = {
  quote: "I believe technology should amplify human capability, not complicate it. Every system I build starts with a problem worth solving.",
  signature: "Brijith Manikandan P"
};
