import { ShieldCheckIcon, CloudIcon, ServerStackIcon, RocketLaunchIcon, CpuChipIcon, BoltIcon, ChartBarIcon } from '@heroicons/react/24/outline';

export const services = [
    {
        title: "Infrastructure Services",
        description:
            "Strategic design, modernization, and lifecycle management for your digital foundation.",
        icon: ServerStackIcon,
        href: "/services/infrastructure"
    },
    {
        title: "Cloud Migration & Services",
        description:
            "Seamless transitions to AWS, Azure, and GCP with strategic risk minimization.",
        icon: CloudIcon,
        href: "/services/cloud"
    },
    {
        title: "Data & Analytics",
        description:
            "Transform raw data into actionable intelligence with scalable lakes and AI.",
        icon: ChartBarIcon,
        href: "/services/data-analytics"
    },
    {
        title: "DevOps & Automation",
        description:
            "Accelerate delivery and enhance quality with CI/CD and DevSecOps pipelines.",
        icon: RocketLaunchIcon,
        href: "/services/devops"
    },
    {
        title: "Agentic AI Solutions",
        description:
            "Autonomous agents for process optimization, engagement, and code generation.",
        icon: BoltIcon,
        href: "/services/agentic-ai"
    },
    {
        title: "AI, ML & GenAI",
        description:
            "Democratizing AI with custom models, LLMs, and seamless integration.",
        icon: CpuChipIcon,
        href: "/services/ai-ml"
    },
    {
        title: "Cloud Trust & Compliance",
        description:
            "Security governance and DPDP compliance for the regulated enterprise.",
        icon: ShieldCheckIcon,
        href: "/services/compliance"
    },
];
