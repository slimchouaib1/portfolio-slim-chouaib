"use client"

import {
  Mail,
  Phone,
  MapPin,
  Download,
  ExternalLink,
  Award,
  Users,
  Mic,
  Code,
  Brain,
  Cloud,
  Database,
  ChevronDown,
  FileText,
  Eye,
  Network,
  GraduationCap,
  Sparkles,
  X,
} from "lucide-react"
import { useState, useEffect, useRef, type ReactNode } from "react"
import Image from "next/image"

function SectionTitle({ title, light = false }: { title: string; light?: boolean }) {
  return (
    <div className="mb-14 text-center md:mb-20">
      <h2 className={`font-display text-4xl md:text-6xl ${light ? "text-gallery" : "text-ink"}`}>{title}</h2>
      <div className="mx-auto mt-6 flex items-center justify-center gap-3" aria-hidden="true">
        <span className={`h-px w-12 ${light ? "bg-gallery/30" : "bg-ink/20"}`} />
        <span className="h-1.5 w-1.5 rotate-45 bg-brass" />
        <span className={`h-px w-12 ${light ? "bg-gallery/30" : "bg-ink/20"}`} />
      </div>
    </div>
  )
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="hairline-tag">{children}</span>
}

function Modal({
  open,
  onClose,
  title,
  actions,
  size = "lg",
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  actions?: ReactNode
  size?: "sm" | "lg"
  children: ReactNode
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-md" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={`animate-fade-in w-full ${size === "sm" ? "max-w-md" : "max-w-5xl"} overflow-hidden rounded-[28px] bg-gallery shadow-[0_40px_100px_-30px_rgba(19,32,58,0.55)]`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-6 py-4">
          <h3 className="font-display text-xl">{title}</h3>
          <div className="flex items-center gap-2">
            {actions}
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close"
              className="rounded-full p-2 text-stone transition-colors hover:bg-ink/5 hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className={size === "sm" ? "p-6" : "p-4"}>{children}</div>
      </div>
    </div>
  )
}

export default function PortfolioFr() {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showMemoraModal, setShowMemoraModal] = useState(false);
  const [showCVModal, setShowCVModal] = useState(false);
  const [language, setLanguage] = useState("french"); // "french" or "english"
  const [isVisible, setIsVisible] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  // Language content object
  const content = {
    french: {
      nav: {
        home: "Accueil",
        about: "À Propos",
        experience: "Expérience",
        projects: "Projets",
        skills: "Compétences",
        contact: "Contact",
        previewCV: "Prévisualiser CV"
      },
      hero: {
        role: "CTO chez BrightByDesign",
        title: "Ingénieur Data & IA",
        description: "Spécialisé en LLMs, RAG, GenAI, MLOps et data engineering, je construis des produits IA de bout en bout: pipelines, APIs, dashboards, automatisation et déploiement cloud.",
        viewProjects: "Voir mes projets",
        learnMore: "En savoir plus"
      },
      about: {
        title: "À Propos de Moi",
        description1: "Je suis un ingénieur Data & IA orienté produit, capable de passer de l'architecture à l'implémentation hands-on sur des systèmes full-stack, data et IA.",
        description2: "Chez BrightByDesign, je pilote la vision technologique d'une plateforme EdTech orientée data/IA. Mes travaux couvrent les LLMs, le RAG, la génération d'images, les pipelines analytics, les APIs, le cloud et les pratiques MLOps.",
        development: "Développement",
        developmentDesc: "Data, GenAI & MLOps",
        leadership: "Leadership",
        leadershipDesc: "Président FJE"
      },
      experience: {
        title: "Expérience Professionnelle",
        brightByDesign: {
          title: "Chief Technology Officer (CTO)",
          company: "BrightByDesign",
          date: "Jan 2026 - Présent",
          description: "Plateforme EdTech / intelligence émotionnelle pour enfants et familles - Belgique",
          tasks: [
            "Direction de la vision technologique et de l'exécution technique, de l'architecture produit au déploiement en production",
            "Développement et maintenance de la plateforme web, des APIs, des interfaces frontend, des services backend, des dashboards et des outils internes",
            "Fine-tuning d'un modèle propriétaire de génération d'images: LoRA rank 16-32 sur un transformer MMDiT (SD3.5) avec rectified-flow sampling, entraîné sur des dizaines de milliers de paires image-caption",
            "Validation du modèle avec FID 11.7, CLIPScore 0.326 et 58% de préférence humaine face au modèle de base",
            "Mise en place des fondations data/IA: pipelines, suivi des progrès utilisateurs, analytics, modèles de données, dashboards et préparation MLOps",
            "Automatisation des workflows avec n8n et intégration de pratiques GDPR/privacy-by-design"
          ],
          technologies: ["SD3.5", "LoRA", "MMDiT", "RAG", "MLOps", "FastAPI", "n8n", "GDPR"]
        },
        timsoft: {
          title: "Stagiaire PFE Data Science & Full Stack",
          company: "Timsoft Tunisia",
          date: "Jan - Juin 2026",
          description: "Application POS intelligente pour cafés/restaurants",
          tasks: [
            "Conception et développement d'une application POS intelligente full-stack avec React, TypeScript, FastAPI et PostgreSQL",
            "Construction d'un pipeline POS de 178 839 transactions, 63 049 commandes, 122 articles et 10 000 clients",
            "Benchmark de modèles de prévision de la demande: Prophet, SARIMA, XGBoost, LightGBM, LSTM et TFT",
            "Développement d'un modèle hybride de détection d'anomalies atteignant 80.6% de précision, 94.3% de recall et F1 = 0.869",
            "Création d'une segmentation RFM + K-Means générant 15 segments actionnables et pipelines de recommandation produit"
          ],
          technologies: ["React", "TypeScript", "FastAPI", "PostgreSQL", "LightGBM", "LSTM", "TFT", "K-Means"]
        },
        biGuard: {
          title: "Stagiaire Data/IA",
          company: "Biware Consulting",
          date: "Juin - Août 2025",
          description: "Application d'Assistant Financier Intelligent",
          tasks: [
            "Développement d'un système de budgétisation prédictive réduisant les anomalies financières de 90%",
            "Conception d'un pipeline ML complet: feature engineering, clustering et évaluation",
            "Déploiement d'un chatbot LLaMA pour l'assistance financière avec FastAPI, Azure et NLP",
            "Intégration de l'API Plaid pour l'analyse en temps réel et la classification transactionnelle"
          ],
          technologies: ["Python", "Scikit-Learn", "Flask", "React.js", "Azure", "SQL", "Plaid API"]
        },
        bfpme: {
          title: "Développeur d'Application RH",
          company: "Banque de Financement des PME (BFPME)",
          date: "Juin - Août 2024",
          tasks: [
            "Développement d'une application de gestion des congés personnalisable",
            "Implémentation de la reconnaissance faciale pour l'authentification",
            "Personnalisation des rôles, départements et hiérarchies"
          ],
          technologies: ["Java", "JavaFX", "MySQL", "AWS Rekognition"]
        }
      },
      projects: {
        title: "Projets Clés",
        nsmVision: {
          title: "NSM Vision",
          subtitle: "Scoring crédit PME avec Django et Power BI",
          tasks: [
            "Moteur de scoring temps réel atteignant AUC = 0.93 et 93% de précision",
            "Feature engineering automatisé pour l'analyse du risque crédit",
            "Dashboards Power BI interactifs et RBAC complet pour les accès métiers"
          ],
          technologies: ["Python", "Django", "Power BI", "Machine Learning", "RBAC"],
          viewProject: "Voir le projet"
        },
        memora: {
          title: "MEMORA",
          subtitle: "Diagnostic Alzheimer avec R, ML et Shiny",
          tasks: [
            "Modèle ML hybride KNN, Random Forest et SVM atteignant 95% de précision et 93% de recall",
            "Interface Shiny pour la prédiction en temps réel",
            "Segmentation patient par clustering"
          ],
          technologies: ["R", "Random Forest", "KNN", "SVM", "Shiny", "Python"],
          viewProject: "Voir le projet",
          viewReport: "Voir le rapport"
        },
        aiHealthcare: {
          title: "Assistant IA Santé",
          subtitle: "Hackathon 2025, Generative AI / RAG",
          tasks: [
            "Assistant médical LLaMA/OpenAI optimisé pour le retrieval et la génération",
            "Évaluation avec ROUGE-L = 1.0588 et F1 = 0.86",
            "Pipeline complet: preprocessing, RAG, optimisation du temps de réponse de 20% et intégration cloud"
          ],
          technologies: ["LLaMA", "OpenAI", "RAG", "NLP", "Azure", "Python"],
          viewProject: "Voir le projet"
        },
        brainScan: {
          title: "BrainScan AI",
          subtitle: "Classification de tumeurs cérébrales avec Deep Learning",
          tasks: [
            "CNN EfficientNetB0 pour classification 4 classes: gliome, méningiome, pituitaire et normal",
            "Performance atteignant 97% d'accuracy",
            "Architecture MLOps avec Docker, FastAPI, tracking MLflow et CI/CD GitHub Actions"
          ],
          technologies: ["EfficientNetB0", "PyTorch", "FastAPI", "Docker", "MLflow", "CI/CD"],
          viewProject: "Voir le projet"
        },
        unmask: {
          title: "UnMask",
          subtitle: "Détection automatique de fake news avec NLP/Transformers",
          tasks: [
            "Classifieur NLP basé sur RoBERTa-Large atteignant environ 98% d'accuracy",
            "Module de génération de contre-arguments avec T5",
            "API d'inférence FastAPI + Docker avec tests, CI/CD et structure de production"
          ],
          technologies: ["RoBERTa", "T5", "Transformers", "FastAPI", "Docker", "CI/CD"],
          viewProject: "Voir le projet"
        },
        biGuard: {
          title: "BiGuard Application",
          subtitle: "Assistant Financier Intelligent avec ML",
          tasks: [
            "Gestion budgétaire avec recommandations automatiques",
            "Classification intelligente des transactions par clustering",
            "Détection d'anomalies pour comportements suspects",
            "Chatbot interactif pour guidance financière"
          ],
          technologies: ["Python", "Scikit-Learn", "Flask", "React.js", "Azure"],
          viewProject: "Voir le projet",
          viewDemo: "Voir la démo"
        }
      },
      skills: {
        title: "Compétences",
        programmingLanguages: "Langages de Programmation",
        machineLearning: "Machine Learning & Deep Learning",
        webFrameworks: "Frameworks Web",
        cloudInfrastructure: "Cloud & Infrastructure",
        dataAnalytics: "Data & Analytics"
      },
      education: {
        title: "Éducation",
        tekup: {
          school: "Université TEK-UP",
          degree1: "Ingénierie en IA & Data Science",
          period1: "Sep 2021 - Présent",
          degree2: "Cycle préparatoire intégré",
          period2: "2021-2023"
        }
      },
      leadership: {
        title: "Leadership & Activités",
        fortum: {
          title: "Président, Fortum Junior Entreprise",
          period: "2024-Présent",
          description: "Direction de l'organisation et pilotage d'initiatives d'innovation. Organisation d'ateliers IA & Cybersécurité et hackathons."
        },
        gameJam: {
          title: "Organisateur Global Game Jam 2022",
          company: "Gaming Lab Tek-up",
          period: "2021-2022",
          description: "Organisation d'événements internationaux de développement de jeux vidéo."
        },
        communication: {
          title: "Responsable Communication",
          company: "Interact Club Hannibal (2019-2021)",
          description: "Direction des stratégies de communication et initiatives de sensibilisation communautaire, développement de compétences en leadership et organisation à travers des projets de service."
        },
        recentEvents: {
          title: "Événements Récents",
          period: "2025",
          description: "Organisation de l'événement Fortum Junior Entreprise IA & Cybersécurité avec ateliers et hackathon de 12h, démonstrant des capacités de gestion d'événements et de leadership technique."
        }
      },
      certifications: {
        title: "Certifications",
        download: "Télécharger le certificat",
        view: "Voir le certificat",
        azure: {
          title: "Microsoft Certified: Azure AI Fundamentals (AI-900)",
          description: "Validation des bases de l'IA sur Azure, incluant Computer Vision, NLP et services cognitifs."
        },
        oracleFoundations: {
          title: "Oracle Cloud Infrastructure 2025 AI Foundations Associate (1Z0-1122-25)",
          description: "Certification avancée en infrastructure Cloud, incluant l'intégration de l'IA, deep learning, generative AI, et les solutions de Machine Learning sur Oracle Cloud."
        },
        oracleGenerative: {
          title: "Oracle Cloud Infrastructure 2025 Generative AI Professional (1Z0-1127-25)",
          description: "Certification professionnelle avancée en IA générative sur Oracle Cloud, incluant les LLMs, RAG, agents conversationnels et l'intégration avec Oracle Database 23ai."
        },
        oracleDataScience: {
          title: "Oracle Cloud Infrastructure 2025 Data Science Professional (1Z0-1126-25)",
          description: "Certification professionnelle avancée en Data Science, couvrant la préparation et l'analyse des données, l'entraînement et l'évaluation de modèles de Machine Learning, le déploiement de modèles en production, ainsi que l'utilisation de techniques modernes de gestion des workflows ML."
        },
        neo4j: {
          title: "Neo4j Certified Professional",
          description: "Certification professionnelle Neo4j validant l'expertise en bases de données graphiques, requêtes Cypher, modélisation de données relationnelles et développement d'applications graphiques."
        }
      },
      contact: {
        title: "Travaillons Ensemble",
        description: "Je suis toujours intéressé par de nouvelles opportunités et des projets stimulants. Discutons de la façon dont je peux contribuer au succès de votre équipe.",
        email: "Email",
        phone: "Téléphone",
        location: "Localisation",
        contactMe: "Me Contacter"
      },
      footer: {
        rights: "Tous droits réservés."
      },
      modals: {
        emailProvider: "Choisissez votre service d'email",
        cancel: "Annuler",
        other: "Autre (App par défaut)",
        demoTitle: "BiGuard - Démo de l'Application",
        memoraTitle: "MEMORA 2025 - Rapport du Projet",
        videoNotSupported: "Votre navigateur ne supporte pas la lecture de vidéos."
      },
      images: {
        awardCeremony: "Slim Chouaib recevant un prix lors de l'événement TEK-UP Clubs 2025",
        teamPhoto: "Équipe Fortum Junior Entreprise avec Slim Chouaib",
        teamLabel: "Équipe FJE",
        speakingEvent: "Slim Chouaib présentant lors de l'événement TEK-UP",
        speakerLabel: "Conférencier",
        eventLabel: "TEK-UP Clubs Event 2025"
      },
      cvFile: "/Slim_Chouaib_CV.pdf"
    },
    english: {
      nav: {
        home: "Home",
        about: "About",
        experience: "Experience",
        projects: "Projects",
        skills: "Skills",
        contact: "Contact",
        previewCV: "Preview CV"
      },
      hero: {
        role: "CTO at BrightByDesign",
        title: "Data & AI Engineer",
        description: "Focused on LLMs, RAG, GenAI, MLOps and data engineering, I build AI products end to end: pipelines, APIs, dashboards, automation and cloud deployment.",
        viewProjects: "View my projects",
        learnMore: "Learn more"
      },
      about: {
        title: "About Me",
        description1: "I am a product-minded Data & AI engineer who can move from architecture to hands-on implementation across full-stack, data and AI systems.",
        description2: "At BrightByDesign, I lead the technology vision for a data/AI-driven EdTech platform. My work spans LLMs, RAG, image generation, analytics pipelines, APIs, cloud deployment and MLOps practices.",
        development: "Development",
        developmentDesc: "Data, GenAI & MLOps",
        leadership: "Leadership",
        leadershipDesc: "FJE President"
      },
      experience: {
        title: "Professional Experience",
        brightByDesign: {
          title: "Chief Technology Officer (CTO)",
          company: "BrightByDesign",
          date: "Jan 2026 - Present",
          description: "EdTech / emotional intelligence platform for children and families - Belgium",
          tasks: [
            "Lead the technology vision and technical execution from product architecture to production deployment",
            "Develop and maintain the web platform, APIs, frontend interfaces, backend services, dashboards and internal tools",
            "Fine-tuned a proprietary image-generation model: LoRA rank 16-32 on an MMDiT transformer (SD3.5) with rectified-flow sampling, trained on tens of thousands of image-caption pairs",
            "Validated the model at FID 11.7, CLIPScore 0.326 and 58% human preference over the base model",
            "Built the data/AI foundations: pipelines, user progress tracking, analytics, data models, dashboards and MLOps preparation",
            "Automated workflows with n8n and integrated GDPR/privacy-by-design practices"
          ],
          technologies: ["SD3.5", "LoRA", "MMDiT", "RAG", "MLOps", "FastAPI", "n8n", "GDPR"]
        },
        timsoft: {
          title: "Final-Year Data Science & Full-Stack Intern",
          company: "Timsoft Tunisia",
          date: "Jan - June 2026",
          description: "Intelligent POS application for cafes/restaurants",
          tasks: [
            "Designed and developed a full-stack intelligent POS application with React, TypeScript, FastAPI and PostgreSQL",
            "Built a POS data pipeline with 178,839 transactions, 63,049 orders, 122 items and 10,000 customers",
            "Benchmarked demand forecasting models: Prophet, SARIMA, XGBoost, LightGBM, LSTM and TFT",
            "Developed a hybrid anomaly detection model reaching 80.6% precision, 94.3% recall and F1 = 0.869",
            "Created RFM + K-Means segmentation with 15 actionable segments and product recommendation pipelines"
          ],
          technologies: ["React", "TypeScript", "FastAPI", "PostgreSQL", "LightGBM", "LSTM", "TFT", "K-Means"]
        },
        biGuard: {
          title: "Data/AI Intern",
          company: "Biware Consulting",
          date: "June - August 2025",
          description: "Intelligent Financial Assistant Application",
          tasks: [
            "Developed a predictive budgeting system reducing financial anomalies by 90%",
            "Designed a complete ML pipeline: feature engineering, clustering and evaluation",
            "Deployed a LLaMA-based financial assistance chatbot with FastAPI, Azure and NLP",
            "Integrated the Plaid API for real-time analysis and transactional classification"
          ],
          technologies: ["Python", "Scikit-Learn", "Flask", "React.js", "Azure", "SQL", "Plaid API"]
        },
        bfpme: {
          title: "HR Application Developer",
          company: "Bank for Financing Small and Medium Enterprises (BFPME)",
          date: "June - August 2024",
          tasks: [
            "Development of a customizable leave management application",
            "Implementation of facial recognition for authentication",
            "Customization of roles, departments and hierarchies"
          ],
          technologies: ["Java", "JavaFX", "MySQL", "AWS Rekognition"]
        }
      },
      projects: {
        title: "Key Projects",
        nsmVision: {
          title: "NSM Vision",
          subtitle: "SME credit scoring with Django and Power BI",
          tasks: [
            "Real-time scoring engine reaching AUC = 0.93 and 93% accuracy",
            "Automated feature engineering for credit risk analysis",
            "Interactive Power BI dashboards and full RBAC for business access control"
          ],
          technologies: ["Python", "Django", "Power BI", "Machine Learning", "RBAC"],
          viewProject: "View project"
        },
        memora: {
          title: "MEMORA",
          subtitle: "Alzheimer diagnosis with R, ML and Shiny",
          tasks: [
            "Hybrid ML model with KNN, Random Forest and SVM reaching 95% accuracy and 93% recall",
            "Shiny interface for real-time prediction",
            "Patient segmentation through clustering"
          ],
          technologies: ["R", "Random Forest", "KNN", "SVM", "Shiny", "Python"],
          viewProject: "View project",
          viewReport: "View report"
        },
        aiHealthcare: {
          title: "Healthcare AI Assistant",
          subtitle: "2025 Hackathon, Generative AI / RAG",
          tasks: [
            "LLaMA/OpenAI medical assistant optimized for retrieval and generation",
            "Evaluation with ROUGE-L = 1.0588 and F1 = 0.86",
            "Full pipeline: preprocessing, RAG, 20% response-time optimization and cloud integration"
          ],
          technologies: ["LLaMA", "OpenAI", "RAG", "NLP", "Azure", "Python"],
          viewProject: "View project"
        },
        brainScan: {
          title: "BrainScan AI",
          subtitle: "Brain tumor classification with Deep Learning",
          tasks: [
            "EfficientNetB0 CNN for 4-class classification: glioma, meningioma, pituitary and normal",
            "Model performance reaching 97% accuracy",
            "MLOps architecture with Docker, FastAPI, MLflow tracking and GitHub Actions CI/CD"
          ],
          technologies: ["EfficientNetB0", "PyTorch", "FastAPI", "Docker", "MLflow", "CI/CD"],
          viewProject: "View project"
        },
        unmask: {
          title: "UnMask",
          subtitle: "Automated fake news detection with NLP/Transformers",
          tasks: [
            "RoBERTa-Large NLP classifier reaching about 98% accuracy",
            "Counter-argument generation module built with T5",
            "FastAPI + Docker inference API with tests, CI/CD and production-ready structure"
          ],
          technologies: ["RoBERTa", "T5", "Transformers", "FastAPI", "Docker", "CI/CD"],
          viewProject: "View project"
        },
        biGuard: {
          title: "BiGuard Application",
          subtitle: "Intelligent Financial Assistant with ML",
          tasks: [
            "Budget management with automatic recommendations",
            "Intelligent transaction classification through clustering",
            "Anomaly detection for suspicious behaviors",
            "Interactive chatbot for financial guidance"
          ],
          technologies: ["Python", "Scikit-Learn", "Flask", "React.js", "Azure"],
          viewProject: "View project",
          viewDemo: "View demo"
        }
      },
      skills: {
        title: "Skills",
        programmingLanguages: "Programming Languages",
        machineLearning: "Machine Learning & Deep Learning",
        webFrameworks: "Web Frameworks",
        cloudInfrastructure: "Cloud & Infrastructure",
        dataAnalytics: "Data & Analytics"
      },
      education: {
        title: "Education",
        tekup: {
          school: "TEK-UP University",
          degree1: "AI & Data Science Engineering",
          period1: "Sep 2021 - Present",
          degree2: "Integrated preparatory cycle",
          period2: "2021-2023"
        }
      },
      leadership: {
        title: "Leadership & Activities",
        fortum: {
          title: "President, Fortum Junior Enterprise",
          period: "2024-Present",
          description: "Organization management and innovation initiatives leadership. Organization of AI & Cybersecurity workshops and hackathons."
        },
        gameJam: {
          title: "Global Game Jam 2022 Organizer",
          company: "Gaming Lab Tek-up",
          period: "2021-2022",
          description: "Organization of international video game development events."
        },
        communication: {
          title: "Communication Manager",
          company: "Interact Club Hannibal (2019-2021)",
          description: "Direction of communication strategies and community awareness initiatives, leadership skills development and organization through service projects."
        },
        recentEvents: {
          title: "Recent Events",
          period: "2025",
          description: "Organization of the Fortum Junior Enterprise AI & Cybersecurity event with workshops and 12-hour hackathon, demonstrating event management and technical leadership capabilities."
        }
      },
      certifications: {
        title: "Certifications",
        download: "Download certificate",
        view: "View certificate",
        azure: {
          title: "Microsoft Certified: Azure AI Fundamentals (AI-900)",
          description: "Validation of AI fundamentals on Azure, including Computer Vision, NLP and cognitive services."
        },
        oracleFoundations: {
          title: "Oracle Cloud Infrastructure 2025 AI Foundations Associate (1Z0-1122-25)",
          description: "Advanced certification in Cloud infrastructure, including AI integration, deep learning, generative AI, and Machine Learning solutions on Oracle Cloud."
        },
        oracleGenerative: {
          title: "Oracle Cloud Infrastructure 2025 Generative AI Professional (1Z0-1127-25)",
          description: "Advanced professional certification in generative AI on Oracle Cloud, including LLMs, RAG, conversational agents and integration with Oracle Database 23ai."
        },
        oracleDataScience: {
          title: "Oracle Cloud Infrastructure 2025 Data Science Professional (1Z0-1126-25)",
          description: "Advanced professional certification in Data Science, covering data preparation and analysis, training and evaluation of Machine Learning models, model deployment in production, and the use of modern ML workflow management techniques."
        },
        neo4j: {
          title: "Neo4j Certified Professional",
          description: "Neo4j professional certification validating expertise in graph databases, Cypher queries, relational data modeling and graph application development."
        }
      },
      contact: {
        title: "Let's Work Together",
        description: "I'm always interested in new opportunities and challenging projects. Let's discuss how I can contribute to your team's success.",
        email: "Email",
        phone: "Phone",
        location: "Location",
        contactMe: "Contact Me"
      },
      footer: {
        rights: "All rights reserved."
      },
      modals: {
        emailProvider: "Choose your email service",
        cancel: "Cancel",
        other: "Other (Default App)",
        demoTitle: "BiGuard - Application Demo",
        memoraTitle: "MEMORA 2025 - Project Report",
        videoNotSupported: "Your browser does not support video playback."
      },
      images: {
        awardCeremony: "Slim Chouaib receiving an award at the TEK-UP Clubs 2025 event",
        teamPhoto: "Fortum Junior Enterprise team with Slim Chouaib",
        teamLabel: "FJE Team",
        speakingEvent: "Slim Chouaib presenting at the TEK-UP event",
        speakerLabel: "Speaker",
        eventLabel: "TEK-UP Clubs Event 2025"
      },
      cvFile: "/Slim_Chouaib_Resume.pdf"
    }
  }

  const t = content[language as keyof typeof content]
  const projectCards = [
    {
      project: t.projects.aiHealthcare,
      Icon: Brain,
      gradient: "from-green-500 to-teal-500",
      textColor: "text-green-100",
      href: "https://github.com/slimchouaib1/AI-ARTSS-Hackathon",
    },
    {
      project: t.projects.brainScan,
      Icon: Brain,
      gradient: "from-sky-500 to-blue-600",
      textColor: "text-sky-100",
    },
    {
      project: t.projects.unmask,
      Icon: FileText,
      gradient: "from-rose-500 to-red-600",
      textColor: "text-rose-100",
    },
    {
      project: t.projects.nsmVision,
      Icon: Database,
      gradient: "from-blue-500 to-indigo-500",
      textColor: "text-blue-100",
      href: "https://github.com/slimchouaib1/NSM-Vision-AI-Project",
    },
    {
      project: t.projects.memora,
      Icon: Database,
      gradient: "from-purple-500 to-pink-500",
      textColor: "text-purple-100",
      href: "https://github.com/slimchouaib1/Memora-R-Project",
      report: true,
    },
  ]

  const [scrolled, setScrolled] = useState(false)

  const jobs = [
    t.experience.brightByDesign,
    t.experience.timsoft,
    t.experience.biGuard,
    t.experience.bfpme,
  ] as Array<{ title: string; company: string; date: string; description?: string; tasks: string[]; technologies: string[] }>

  const skillCases = [
    { title: t.skills.programmingLanguages, Icon: Code, swatch: "from-[#13203A] to-[#2D4068]", items: ["Python", "SQL", "R", "Java", "C++", "JavaScript", "TypeScript", "Linux"] },
    { title: t.skills.machineLearning, Icon: Brain, swatch: "from-[#A8844F] to-[#D6BC8C]", items: ["Scikit-learn", "TensorFlow", "PyTorch", "XGBoost", "LightGBM", "LSTM", "TFT", "MLflow"] },
    { title: t.skills.webFrameworks, Icon: Code, swatch: "from-[#B9CBD6] to-[#E4ECF1]", items: ["React", "Next.js", "TypeScript", "FastAPI", "Django", "Flask"] },
    { title: t.skills.cloudInfrastructure, Icon: Cloud, swatch: "from-[#5D6678] to-[#9AA2B1]", items: ["AWS", "Azure", "OCI", "Docker", "CI/CD", "DevOps", "DevSecOps", "MLOps"] },
    { title: t.skills.dataAnalytics, Icon: Database, swatch: "from-[#2F5D62] to-[#7FA7A3]", items: ["Pandas", "NumPy", "Spark", "Kafka", "Hadoop", "PostgreSQL", "MongoDB", "Power BI", "Tableau"] },
    { title: "GenAI / LLMs", Icon: Sparkles, swatch: "from-[#6E5A8A] to-[#B7A8CC]", items: ["GPT", "LLaMA", "Mistral", "BERT", "Transformers", "RAG", "Fine-tuning", "Prompt Engineering", "LoRA", "SD3.5"] },
  ]

  const certs = [
    { ...t.certifications.azure, Icon: Cloud, href: "/Azure-AI-900.pdf", download: true, tags: ["Cloud", "AI", "Machine Learning", "NLP", "Computer Vision", "Generative AI", "Azure"] },
    { ...t.certifications.oracleGenerative, Icon: Brain, href: "/Oracle-GenerativeAI-Professional.pdf", download: true, tags: ["Generative AI", "LLMs", "RAG", "Conversational AI", "Oracle Database 23ai", "AI Integration", "Natural Language Processing"] },
    { ...t.certifications.oracleDataScience, Icon: Database, href: "/Oracle-DataScience-Professional.pdf", download: true, tags: ["Data Science", "Machine Learning", "Deep Learning", "Python", "Oracle Cloud", "Data Engineering", "MLOps"] },
    { ...t.certifications.oracleFoundations, Icon: Cloud, href: "/Oracle-AI-Foundations.pdf", download: true, tags: ["Cloud", "AI", "Machine Learning", "Deep Learning", "Generative AI", "Oracle"] },
    { ...t.certifications.neo4j, Icon: Network, href: "https://graphacademy.neo4j.com/c/190d2bf2-ecea-49cb-a10f-683b4f4f8ca4", download: false, tags: ["Graph Database", "Cypher", "Neo4j", "Data Modeling", "Graph Analytics", "NoSQL"] },
  ]

  const leadershipItems = [
    { ...t.leadership.fortum, Icon: Users, sub: t.leadership.fortum.period },
    { ...t.leadership.gameJam, Icon: Mic, sub: t.leadership.gameJam.period },
    { ...t.leadership.communication, Icon: Users, sub: t.leadership.communication.company },
    { ...t.leadership.recentEvents, Icon: Award, sub: t.leadership.recentEvents.period },
  ]

  useEffect(() => {
    setIsVisible(true)

    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      const sections = ["hero", "about", "experience", "projects", "skills", "education"]
      const scrollPosition = window.scrollY + 120

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language === "french" ? "fr" : "en"
  }, [language])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  const navLeft = [
    { id: "hero", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "experience", label: t.nav.experience },
  ]
  const navRight = [
    { id: "projects", label: t.nav.projects },
    { id: "skills", label: t.nav.skills },
  ]

  const NavLink = ({ id, label }: { id: string; label: string }) => (
    <button
      onClick={() => scrollToSection(id)}
      className={`relative py-1 text-[0.95rem] transition-colors hover:text-ink ${activeSection === id ? "text-ink" : "text-stone"}`}
    >
      {label}
      <span className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-brass transition-all duration-300 ${activeSection === id ? "w-full" : "w-0"}`} />
    </button>
  )

  const mail = "slimchouaib2003@gmail.com"
  const mailOptions = [
    { name: "Gmail", href: `https://mail.google.com/mail/?view=cm&to=${mail}&su=Contact%20depuis%20portfolio` },
    { name: "Outlook", href: `https://outlook.live.com/mail/0/deeplink/compose?to=${mail}&subject=Contact%20depuis%20portfolio` },
    { name: "Yahoo", href: `https://compose.mail.yahoo.com/?to=${mail}&subj=Contact%20depuis%20portfolio` },
    { name: t.modals.other, href: `mailto:${mail}?subject=Contact%20depuis%20portfolio` },
  ]

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Navigation: boutique-style, monogram in the middle */}
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-gallery/80 shadow-[0_1px_0_rgba(19,32,58,0.08)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-4 md:px-8">
          <div className="hidden items-center gap-8 lg:flex">
            {navLeft.map((item) => (
              <NavLink key={item.id} {...item} />
            ))}
          </div>
          <div className="flex items-center gap-1 lg:hidden">
            <div className="flex items-center rounded-full border border-ink/15 bg-white/60 p-0.5">
              {(["french", "english"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLanguage(l)}
                  aria-pressed={language === l}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${language === l ? "bg-ink text-gallery" : "text-stone"}`}
                >
                  {l === "french" ? "FR" : "EN"}
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => scrollToSection("hero")} className="text-center">
            <span className="whitespace-nowrap font-display text-2xl tracking-tight md:text-[1.7rem]">Slim Chouaib</span>
          </button>

          <div className="flex items-center justify-end gap-5">
            <div className="hidden items-center gap-8 lg:flex">
              {navRight.map((item) => (
                <NavLink key={item.id} {...item} />
              ))}
            </div>
            <div className="hidden items-center rounded-full border border-ink/15 bg-white/60 p-0.5 lg:flex">
              {(["french", "english"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLanguage(l)}
                  aria-pressed={language === l}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${language === l ? "bg-ink text-gallery" : "text-stone hover:text-ink"}`}
                >
                  {l === "french" ? "FR" : "EN"}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowCVModal(true)}
              className="hidden items-center gap-2 whitespace-nowrap text-[0.95rem] text-stone transition-colors hover:text-ink 2xl:inline-flex"
            >
              <Eye className="h-4 w-4" />
              {t.nav.previewCV}
            </button>
            <button
              onClick={() => setShowEmailModal(true)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm text-gallery transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">{t.nav.contact}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero: the portrait displayed in a lit vitrine */}
      <section id="hero" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32 md:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_75%_10%,#ffffff_0%,transparent_60%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#e3e7ec]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className={`transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
            <p className="plaque inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-[#7a5f35]">
              <Award className="h-4 w-4" />
              {t.hero.role}
            </p>

            <h1 className="mt-8 font-display leading-[0.92] tracking-tight">
              <span className="block text-[clamp(3.8rem,9vw,8rem)]">Slim</span>
              <span className="block pl-[0.6em] text-[clamp(3.8rem,9vw,8rem)] italic">Chouaib</span>
            </h1>

            <p className="mt-8 text-xl font-medium text-ink md:text-2xl">{t.hero.title}</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-stone">{t.hero.description}</p>

            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-[0.95rem] text-stone">
              <a href={`mailto:${mail}`} className="inline-flex items-center gap-2 transition-colors hover:text-ink">
                <Mail className="h-4 w-4 text-brass" />
                {mail}
              </a>
              <span className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-brass" />
                +216 55588192
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brass" />
                Manar 2, Ariana, Tunisie
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {["Python", "R", "Machine Learning", "Deep Learning", "Azure", "Sql/NoSql", "Data Engineering", "Data Science", "Leadership"].map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                onClick={() => scrollToSection("projects")}
                className="rounded-full bg-ink px-7 py-3.5 text-gallery shadow-[0_14px_30px_-14px_rgba(19,32,58,0.7)] transition-transform hover:-translate-y-0.5"
              >
                {t.hero.viewProjects}
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="border-b border-ink/30 pb-0.5 text-ink transition-colors hover:border-brass"
              >
                {t.hero.learnMore}
              </button>
            </div>
          </div>

          {/* The vitrine */}
          <div className="relative order-first mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:order-none">
            <div aria-hidden="true" className="light-on pointer-events-none absolute -inset-x-24 -top-40 h-[480px] bg-[radial-gradient(ellipse_45%_70%_at_50%_0%,rgba(255,240,210,0.85),transparent_70%)]" />
            <div className="rise-in relative" style={{ animationDelay: "150ms" }}>
              <div className="vitrine sheen sweep-once rounded-t-[200px] rounded-b-[6px] p-3">
                <div className="relative aspect-square overflow-hidden rounded-t-[190px] rounded-b-[2px] bg-glass">
                  <Image
                    src="/images/slim-profile.jpg"
                    alt="Slim Chouaib - Portrait professionnel"
                    fill
                    sizes="380px"
                    className="object-cover"
                    priority
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.28)_0%,transparent_35%,transparent_70%,rgba(255,255,255,0.12)_100%)]" />
                </div>
              </div>
              {/* plinth */}
              <div className="relative mx-[-14px] h-24 rounded-b-[10px] border border-t-0 border-ink/10 bg-gradient-to-b from-white to-[#e2e6eb] shadow-[0_40px_60px_-30px_rgba(19,32,58,0.45)]">
                <div className="plaque absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-[4px] px-5 py-2 text-center">
                  <p className="font-display text-base italic text-ink">Slim Chouaib</p>
                  <p className="text-[0.7rem] text-[#7a5f35]">{t.hero.title}</p>
                </div>
              </div>
              <div aria-hidden="true" className="mx-auto mt-3 h-4 w-[90%] rounded-[50%] bg-ink/15 blur-md" />
            </div>
          </div>
        </div>

        <button
          onClick={() => scrollToSection("about")}
          aria-label={t.hero.learnMore}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce text-stone motion-reduce:animate-none lg:block"
        >
          <ChevronDown className="h-6 w-6" />
        </button>
      </section>

      {/* À propos */}
      <section id="about" className="bg-gallery px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title={t.about.title} />
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <p className="font-display text-2xl leading-snug md:text-3xl">{t.about.description1}</p>
              <p className="mt-8 text-lg leading-relaxed text-stone">{t.about.description2}</p>
              <div className="mt-12 grid grid-cols-2 gap-5">
                {[
                  { Icon: Code, title: t.about.development, desc: t.about.developmentDesc },
                  { Icon: Users, title: t.about.leadership, desc: t.about.leadershipDesc },
                ].map(({ Icon, title, desc }) => (
                  <div key={title} className="vitrine sheen rounded-2xl p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-porcelain">
                      <Icon className="h-5 w-5 text-brass" />
                    </span>
                    <h3 className="mt-5 font-display text-xl">{title}</h3>
                    <p className="mt-1 text-sm text-stone">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Framed photo with passe-partout */}
            <figure className="relative">
              <div className="vitrine rounded-[6px] p-5 md:p-8">
                <div className="relative aspect-[3/2] overflow-hidden rounded-[2px]">
                  <Image src="/images/award-ceremony.png" alt={t.images.awardCeremony} fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
                </div>
              </div>
              <figcaption className="plaque absolute -bottom-5 right-8 inline-flex items-center gap-2 rounded-[4px] px-4 py-2 text-sm">
                <Award className="h-4 w-4 text-brass" />
                {t.images.eventLabel}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Expérience */}
      <section id="experience" className="px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-6xl">
          <SectionTitle title={t.experience.title} />
          <div className="space-y-8">
            {jobs.map((job) => (
              <article key={job.company} className="vitrine sheen grid gap-8 rounded-[24px] p-7 md:grid-cols-[240px_1fr] md:p-10">
                <div className="md:border-r md:border-ink/10 md:pr-8">
                  <p className="plaque inline-block rounded-[4px] px-3 py-1 text-sm text-[#7a5f35]">{job.date}</p>
                  <p className="mt-5 font-display text-2xl leading-tight">{job.company}</p>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-ink md:text-2xl">{job.title}</h3>
                  {job.description && <p className="mt-2 italic text-stone">{job.description}</p>}
                  <ul className="mt-6 space-y-3">
                    {job.tasks.map((task, i) => (
                      <li key={i} className="relative pl-6 leading-relaxed text-[#3a4559]">
                        <span aria-hidden="true" className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rotate-45 bg-brass" />
                        {task}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {job.technologies.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Projets: a showroom of display cases */}
      <section id="projects" className="bg-gallery px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title={t.projects.title} />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
            {projectCards.map(({ project, Icon, href, report }, i) => (
              <article
                key={project.title}
                className={`group flex flex-col ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "md:col-span-2 lg:col-span-2" : ""}`}
              >
                {/* the case */}
                <div className={`vitrine sheen relative overflow-hidden rounded-t-[28px] rounded-b-[6px] ${i < 2 ? "aspect-[16/8]" : "aspect-[5/3]"}`}>
                  <div className="spotlight absolute inset-0" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-[0_18px_30px_-12px_rgba(19,32,58,0.35)] ring-1 ring-brass/40 ring-offset-[6px] ring-offset-[#e4eaef] transition-transform duration-500 group-hover:-translate-y-2 md:h-24 md:w-24">
                      <Icon className="h-9 w-9 text-ink md:h-10 md:w-10" strokeWidth={1.3} />
                    </span>
                    {/* pedestal shadow */}
                    <span aria-hidden="true" className="mt-5 h-3 w-24 rounded-[50%] bg-ink/15 blur-[3px] transition-all duration-500 group-hover:w-20 group-hover:bg-ink/10" />
                  </div>
                  {/* glass shelf */}
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-[16%] h-px bg-white/80 shadow-[0_1px_0_rgba(19,32,58,0.08)]" />
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-b from-white/50 to-white/10" />
                </div>
                {/* the label card */}
                <div className="flex flex-1 flex-col px-1 pt-6">
                  <h3 className="font-display text-2xl md:text-3xl">{project.title}</h3>
                  <p className="mt-1 text-stone">{project.subtitle}</p>
                  <ul className="mt-5 space-y-2.5 text-[0.95rem]">
                    {project.tasks.map((task, k) => (
                      <li key={k} className="relative pl-5 leading-relaxed text-[#3a4559]">
                        <span aria-hidden="true" className="absolute left-0 top-[0.65em] h-1 w-1 rotate-45 bg-brass" />
                        {task}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                  {(href || report) && (
                    <div className="mt-auto flex flex-wrap gap-3 pt-6">
                      {href && (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-gallery"
                        >
                          <ExternalLink className="h-4 w-4" />
                          {project.viewProject}
                        </a>
                      )}
                      {report && "viewReport" in project && (
                        <button
                          onClick={() => setShowMemoraModal(true)}
                          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-gallery transition-transform hover:-translate-y-0.5"
                        >
                          <FileText className="h-4 w-4" />
                          {project.viewReport}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Compétences: material swatches */}
      <section id="skills" className="px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title={t.skills.title} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillCases.map(({ title, Icon, swatch, items }) => (
              <div key={title} className="vitrine sheen overflow-hidden rounded-[22px]">
                <div className={`relative h-28 bg-gradient-to-br ${swatch}`}>
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.35)_0%,transparent_40%)]" />
                  <span className="absolute bottom-0 left-6 flex h-12 w-12 translate-y-1/2 items-center justify-center rounded-full border border-ink/10 bg-white shadow-md">
                    <Icon className="h-5 w-5 text-ink" strokeWidth={1.6} />
                  </span>
                </div>
                <div className="p-6 pt-10">
                  <h3 className="font-display text-xl">{title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {items.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Activités: lookbook */}
      <section className="bg-gallery px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title={t.leadership.title} />
          <div className="grid gap-6 lg:grid-cols-12">
            <figure className="relative lg:col-span-7">
              <div className="vitrine rounded-[6px] p-4">
                <div className="relative aspect-[3/2] overflow-hidden rounded-[2px]">
                  <Image src="/images/team-photo.jpeg" alt={t.images.teamPhoto} fill sizes="(min-width:1024px) 700px, 100vw" className="object-cover" />
                </div>
              </div>
              <figcaption className="plaque absolute -bottom-4 left-8 inline-flex items-center gap-2 rounded-[4px] px-4 py-2 text-sm">
                <Users className="h-4 w-4 text-brass" />
                {t.images.teamLabel}
              </figcaption>
            </figure>
            <figure className="relative lg:col-span-5">
              <div className="vitrine h-full rounded-[6px] p-4">
                <div className="relative aspect-[3/2] h-full overflow-hidden rounded-[2px] lg:aspect-auto">
                  <Image src="/images/speaking-event.png" alt={t.images.speakingEvent} fill sizes="(min-width:1024px) 500px, 100vw" className="object-cover" />
                </div>
              </div>
              <figcaption className="plaque absolute -bottom-4 right-8 inline-flex items-center gap-2 rounded-[4px] px-4 py-2 text-sm">
                <Mic className="h-4 w-4 text-brass" />
                {t.images.speakerLabel}
              </figcaption>
            </figure>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {leadershipItems.map(({ title, sub, description, Icon }) => (
              <div key={title} className="vitrine sheen rounded-[22px] p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-porcelain">
                    <Icon className="h-5 w-5 text-brass" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl">{title}</h3>
                    <p className="mt-1 text-sm text-[#7a5f35]">{sub}</p>
                    <p className="mt-3 leading-relaxed text-stone">{description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Éducation */}
      <section id="education" className="px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-6xl">
          <SectionTitle title={t.education.title} />
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { mark: "3A", degree: t.education.tekup.degree1, period: t.education.tekup.period1 },
              { mark: "CP", degree: t.education.tekup.degree2, period: t.education.tekup.period2 },
            ].map((e) => (
              <div key={e.mark} className="vitrine sheen flex items-center gap-6 rounded-[22px] p-7">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-brass/50 bg-[radial-gradient(circle_at_30%_30%,#fbf8f2,#efe6d6)] font-display text-lg italic text-[#7a5f35]">
                  {e.mark}
                </span>
                <div>
                  <h3 className="font-display text-xl">{e.degree}</h3>
                  <p className="mt-1 inline-flex items-center gap-2 text-stone">
                    <GraduationCap className="h-4 w-4 text-brass" />
                    {t.education.tekup.school}
                  </p>
                  <p className="mt-1 text-sm text-[#7a5f35]">{e.period}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications: certificates of authenticity */}
      <section id="certifications" className="bg-gallery px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title={t.certifications.title} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certs.map(({ title, description, Icon, href, download, tags }) => (
              <div key={title} className="vitrine sheen flex flex-col rounded-[22px] p-7">
                <div className="flex items-center justify-between">
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-brass/60 bg-[radial-gradient(circle_at_30%_30%,#fbf8f2,#e9dcc4)] shadow-inner">
                    <span aria-hidden="true" className="absolute inset-1.5 rounded-full border border-dashed border-brass/50" />
                    <Icon className="h-6 w-6 text-[#7a5f35]" strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-lg italic text-brass">2025</span>
                </div>
                <h3 className="mt-6 font-display text-xl leading-snug">{title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-stone">{description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
                <a
                  href={href}
                  {...(download ? { download: true } : {})}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm text-ink"
                >
                  <span className="inline-flex items-center gap-2 border-b border-ink/30 pb-0.5 transition-colors hover:border-brass">
                    {download ? <Download className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                    {download ? t.certifications.download : t.certifications.view}
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact: the evening window */}
      <section className="relative overflow-hidden bg-ink px-5 py-28 text-gallery md:px-8 md:py-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_40%_70%_at_50%_0%,rgba(255,236,200,0.18),transparent_70%)]" />
        <div className="relative mx-auto max-w-6xl text-center">
          <SectionTitle title={t.contact.title} light />
          <p className="mx-auto -mt-6 max-w-2xl text-lg leading-relaxed text-gallery/70">{t.contact.description}</p>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { Icon: Mail, label: t.contact.email, value: mail, href: `mailto:${mail}` },
              { Icon: Phone, label: t.contact.phone, value: "+216 55588192", href: "tel:+21655588192" },
              { Icon: MapPin, label: t.contact.location, value: "Manar 2, Ariana, Tunisie" },
            ].map(({ Icon, label, value, href }) => {
              const inner = (
                <>
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-brass/50">
                    <Icon className="h-5 w-5 text-brass" />
                  </span>
                  <h3 className="mt-4 font-display text-lg">{label}</h3>
                  <p className="mt-1 break-all text-gallery/70">{value}</p>
                </>
              )
              const cls = "rounded-[22px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-colors hover:border-brass/50 hover:bg-white/[0.07]"
              return href ? (
                <a key={label} href={href} className={cls}>
                  {inner}
                </a>
              ) : (
                <div key={label} className={cls}>
                  {inner}
                </div>
              )
            })}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setShowEmailModal(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gallery px-7 py-3.5 text-ink transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-5 w-5" />
              {t.contact.contactMe}
            </button>
            <button
              onClick={() => setShowCVModal(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 transition-colors hover:border-brass"
            >
              <Eye className="h-4 w-4" />
              {t.nav.previewCV}
            </button>
            <a
              href="https://github.com/slimchouaib1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 transition-colors hover:border-brass"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.867 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.529 2.341 1.088 2.91.832.091-.646.35-1.088.636-1.339-2.221-.253-4.555-1.111-4.555-4.945 0-1.092.39-1.987 1.029-2.687-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.687 0 3.842-2.337 4.688-4.566 4.937.359.309.678.919.678 1.852 0 1.336-.012 2.417-.012 2.747 0 .268.18.579.688.481C19.135 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" /></svg>
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/slim-chouaib-824a44351"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 transition-colors hover:border-brass"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm15.5 11.268h-3v-5.604c0-1.337-.025-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.968v5.699h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.841-1.563 3.039 0 3.6 2.001 3.6 4.601v5.595z"/></svg>
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-ink px-5 pb-10 text-center text-sm text-gallery/50">
        <div className="mx-auto max-w-6xl border-t border-white/10 pt-8">
          <p>&copy; 2025 Slim Chouaib. {t.footer.rights}</p>
        </div>
      </footer>

      {/* Email provider */}
      <Modal open={showEmailModal} onClose={() => setShowEmailModal(false)} title={t.modals.emailProvider} size="sm">
        <div className="flex flex-col gap-2">
          {mailOptions.map((m) => (
            <a
              key={m.name}
              href={m.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setShowEmailModal(false)}
              className="flex items-center justify-between rounded-2xl border border-ink/10 bg-white px-5 py-3.5 transition-colors hover:border-brass"
            >
              <span className="inline-flex items-center gap-3">
                <Mail className="h-4 w-4 text-brass" />
                {m.name}
              </span>
              <ExternalLink className="h-4 w-4 text-stone" />
            </a>
          ))}
          <button
            onClick={() => setShowEmailModal(false)}
            className="mt-3 rounded-full border border-ink/15 py-2.5 text-stone transition-colors hover:text-ink"
          >
            {t.modals.cancel}
          </button>
        </div>
      </Modal>

      {/* Demo */}
      <Modal open={showDemoModal} onClose={() => setShowDemoModal(false)} title={t.modals.demoTitle}>
        <video controls autoPlay className="max-h-[70vh] w-full rounded-2xl">
          <source src="/Biguard Demo.mp4" type="video/mp4" />
          {t.modals.videoNotSupported}
        </video>
      </Modal>

      {/* MEMORA report */}
      <Modal open={showMemoraModal} onClose={() => setShowMemoraModal(false)} title={t.modals.memoraTitle}>
        <iframe src="/Rapport.pdf" className="h-[75vh] w-full rounded-2xl bg-white" title="Rapport MEMORA 2025" />
      </Modal>

      {/* CV preview */}
      <Modal
        open={showCVModal}
        onClose={() => setShowCVModal(false)}
        title={language === "french" ? "CV Preview - Slim Chouaib" : "Resume Preview - Slim Chouaib"}
        actions={
          <>
            <a href={t.cvFile} download className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-gallery">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">{language === "french" ? "Télécharger" : "Download"}</span>
            </a>
            <a
              href={t.cvFile}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm sm:inline-flex"
            >
              <ExternalLink className="h-4 w-4" />
              {language === "french" ? "Ouvrir dans un nouvel onglet" : "Open in New Tab"}
            </a>
          </>
        }
      >
        <iframe src={t.cvFile} className="h-[75vh] w-full rounded-2xl border border-ink/10 bg-white" title={language === "french" ? "CV Slim Chouaib" : "Resume Slim Chouaib"} />
      </Modal>
    </div>
  )
}
