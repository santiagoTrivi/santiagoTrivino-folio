export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Cloud & Orquestación',
    items: [
      'AWS (ECS, RDS, VPC, Route 53, S3)',
      'GCP (Cloud Run, Artifact Registry)',
      'Kubernetes (K8s) & Helm',
      'Docker',
    ],
  },
  {
    category: 'Infraestructura como Código (IaC)',
    items: [
      'Terraform (Módulos reutilizables)',
      'Remote State en S3 & DynamoDB',
      'HashiCorp Vault',
    ],
  },
  {
    category: 'CI/CD & Automatización',
    items: [
      'GitHub Actions & GitLab CI',
      'SemVer & GitFlow',
      'Bash Scripting avanzado',
      'Diagnóstico asistido por IA',
    ],
  },
  {
    category: 'Observabilidad & Monitoreo',
    items: [
      'Prometheus & Grafana',
      'Gatus (Monitores sintéticos)',
      'Google Cloud Logging',
      'Métricas de uptime, latencia y alertas',
    ],
  },
  {
    category: 'Sistemas, Redes & Seguridad',
    items: [
      'Linux (systemd, journalctl, SSH)',
      'Nginx (Reverse Proxy, Ingress)',
      'TCP/IP, DNS & SSL/TLS',
      'Escaneo de contenedores (Trivy)',
    ],
  },
  {
    category: 'Bases de Datos & Desarrollo',
    items: [
      'PostgreSQL (RDS) & MySQL',
      'Redis (Caché y colas asíncronas)',
      'Google Cloud Firestore & MongoDB',
      'Python, Node.js & TypeScript',
    ],
  },
];

export const skillsList = skillGroups.flatMap((group) => group.items);
