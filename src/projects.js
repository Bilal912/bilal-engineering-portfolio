export const projects = [
  {
    name: 'Cloud-Native Microservices Platform',
    slug: 'cloud-native-microservices-platform',
    category: 'Cloud',
    description: 'Order and inventory services with idempotent requests, Kubernetes manifests and operational monitoring.',
    stack: ['Kubernetes', 'Node.js', 'Prometheus'],
    number: '01'
  },
  {
    name: 'MERN Admin Dashboard',
    slug: 'mern-admin-dashboard',
    category: 'Full stack',
    description: 'A responsive management console with role-based access and audit history.',
    stack: ['React', 'Express', 'MongoDB'],
    number: '02'
  },
  {
    name: 'Node.js Production API',
    slug: 'nodejs-production-api',
    category: 'Backend',
    description: 'A TypeScript REST API with request validation, Redis rate limiting and HTTP tests.',
    stack: ['TypeScript', 'Redis', 'MongoDB'],
    number: '03'
  },
  {
    name: 'DevOps VPS Deployment',
    slug: 'devops-vps-deployment',
    category: 'DevOps',
    description: 'Repeatable Linux deployments with Nginx, PM2, health checks and rollback scripting.',
    stack: ['Linux', 'Docker', 'GitHub Actions'],
    number: '04'
  },
  {
    name: 'GCP Private Infrastructure',
    slug: 'gcp-private-infrastructure',
    category: 'Cloud',
    description: 'Modular Terraform for a private VM, IAP access, Cloud NAT and CPU monitoring.',
    stack: ['GCP', 'Terraform', 'Cloud NAT'],
    number: '05'
  }
];

export const categories = ['All', 'Backend', 'Full stack', 'DevOps', 'Cloud'];
