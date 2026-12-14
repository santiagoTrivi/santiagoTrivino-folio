export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  type: 'Experiencia' | 'Educación' | 'Certificación';
  description: string;
  credentialUrl?: string;
  credentialLabel?: string;
}

export interface ProjectItem {
  heading: string;
  role: string;
  coverImgUrl: string;
  description: string;
  highlights: string[];
  demoUrl: string;
  gitHubRepoUrl: string;
  techStack: string[];
}

export const personalInfo = {
  fullName: 'Santiago Triviño',
  role: 'Cloud Infrastructure & Platform Engineer',
  linkedinHeadline:
    'Cloud Infrastructure & Platform Engineer | AWS, GCP, Terraform & Kubernetes | Construyo plataformas automatizadas con 99.9%+ uptime para equipos remotos LATAM',
  greeting: 'Santiago Triviño',
  description:
    'AWS, GCP, Terraform & Kubernetes. Construyo plataformas automatizadas con 99.9%+ uptime para equipos remotos LATAM.',
  mainDescription:
    'Ingeniero de Sistemas enfocado en Cloud & DevOps con sólida base en desarrollo de software. Experiencia práctica en automatización de pipelines CI/CD, contenedorización con Docker y Kubernetes, Infraestructura como Código (Terraform) y observabilidad en AWS y GCP, orientado a construir flujos de entrega ágiles, seguros y reproducibles.',
  linkedinAvatarUrl:
    'https://media.licdn.com/dms/image/v2/D4E03AQG5dxJHyn4QAQ/profile-displayphoto-scale_200_200/B4EaBixQvHHoAc-/0/1788363480120?e=1798675200&v=beta&t=vT5-M_84Yh0w3tKDiJHjfzSNFDs5RHcw-0_acSWabsk',
  fallbackAvatarUrl: 'profilepicture.jpg',
  networkLinks: {
    linkedin: 'https://www.linkedin.com/in/santiago-trivi%C3%B1o/',
    github: 'https://github.com/santiagoTrivi',
  },
  email: 'santiagocarvajal103@gmail.com',
  phone: '+58 412 247 66 90',
};

export const timelineEntries: TimelineEntry[] = [
  {
    period: 'Feb 2024 – Presente',
    title: 'Ingeniero DevOps & Cloud',
    organization: 'SafeSchoolSolutions · Remoto',
    type: 'Experiencia',
    description:
      'Reduje en 60 % los ciclos de entrega con CI/CD en GitHub Actions y multi-stage Docker builds, disminuí 38 % los costos en GCP (Cloud Run, Artifact Registry), automaticé diagnósticos con Bash/IA (-40 % mantenimiento) y aseguré 99.9 % de disponibilidad en Firestore.',
  },
  {
    period: 'Nov 2022 – Ene 2024',
    title: 'Ingeniero DevOps',
    organization: 'TUTU (Startup de Red de Transporte) · Remoto',
    type: 'Experiencia',
    description:
      'Estandaricé AWS multi-ambiente (Dev/QA/Prod) con módulos Terraform y estado remoto en S3/DynamoDB. Mantuve 100 % de uptime con Prometheus, Grafana y Gatus, y optimicé Docker/Kubernetes (Nginx Ingress, Load Balancers, VPC) calibrando HPA con k6.',
  },
  {
    period: 'May 2023 – Nov 2023',
    title: 'Consultor DevOps & Cloud (Part-time)',
    organization: 'Lenders Consulting · Remoto',
    type: 'Experiencia',
    description:
      'Implementé Zero Downtime Deployments con GitHub Actions en Linux, aceleré más de 4,500 transacciones mensuales mediante colas asíncronas en Redis y reduje en 50 % las discrepancias entre ambientes con Docker y migraciones en MySQL.',
  },
  {
    period: 'Jul 2021 – Nov 2022',
    title: 'Ingeniero DevOps / Cloud Junior',
    organization: 'Saint Patrick · Remoto',
    type: 'Experiencia',
    description:
      'Automaticé la validación de código y empaquetado de artefactos en CI con Docker, y protegí clústeres MongoDB con políticas de seguridad de red, cifrado en reposo/tránsito y respaldos automatizados.',
  },
  {
    period: '2021 – 2025',
    title: 'Ingeniero de Sistemas',
    organization: 'Universidad de Margarita (UNIMAR)',
    type: 'Educación',
    description:
      'Formación universitaria en ingeniería de sistemas, arquitectura de software, redes y administración de bases de datos.',
  },
  {
    period: '2023',
    title: 'EF English Proficiency Level (EF SET)',
    organization: 'EF Education First',
    type: 'Certificación',
    description:
      'Certificación oficial de competencia en inglés para trabajo en equipos remotos internacionales.',
  },
  {
    period: '2017 – 2019',
    title: 'English Course',
    organization: 'FUNDAUC',
    type: 'Educación',
    description: 'Programa de formación en idioma inglés.',
  },
];

export const CreatedProjects: ProjectItem[] = [];
