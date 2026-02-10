import { ServiceLayout } from '@/components/layout/ServiceLayout';
import { AcademicCapIcon, RocketLaunchIcon, CodeBracketSquareIcon, UserGroupIcon, PlayCircleIcon } from '@heroicons/react/24/outline';
import { FeaturedCaseStudies } from '@/components/ui/FeaturedCaseStudies';

export default function TrainingPage() {
    return (
        <ServiceLayout
            title="Enterprise Training & Workforce Enablement Services"
            subtitle="Established 2016 • Bengaluru • Global Reach"
            description="At Stratoz AI, we are transforming workforces by continuing world-class training. We provide premier enterprise technology solutions and certified training to empower businesses through elite technical certifications."
        >
            {/* About Section */}
            <div className="mb-32 py-16 border-y border-white/5">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-white mb-8">Our Mission</h2>
                    <p className="text-xl text-gray-400 leading-relaxed">
                        Established in 2016 and headquartered in Bengaluru, India’s tech capital, Stratoz AI provides premier technology solutions. Our mission is to empower businesses through elite technical certifications and high-level authorizations across all major platforms. With a global reach supporting PAN India, the ASEAN region, and worldwide clients, we are your partner for scalable, industry-recognized training.
                    </p>
                </div>
            </div>

            {/* Comprehensive Training Catalog */}
            <div className="mb-32">
                <div className="text-center mb-16">
                    <span className="text-blue-500 font-bold tracking-widest uppercase text-xs">Curriculum</span>
                    <h2 className="text-4xl font-bold text-white mt-2">Comprehensive Training Catalog</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            num: "01",
                            title: "AI, Machine Learning & Generative AI",
                            subtitle: "Master the infrastructure and applications of the intelligence age.",
                            points: [
                                "Generative AI Mastery: Specializing in Diffusion Models and RAG using LlamaIndex and LangChain.",
                                "NVIDIA Certified Skills: Cutting-edge infrastructure and ML Ops training.",
                                "AI Bootcamps: Bridging the gap between theory and real-world deployment."
                            ],
                            color: "from-violet-500/20 to-purple-500/20",
                            accent: "bg-violet-500"
                        },
                        {
                            num: "02",
                            title: "NetApp Unified Data Storage & Cloud Mastery",
                            subtitle: "Leverage a single OS to deliver comprehensive data services.",
                            points: [
                                "ONTAP Specializations: Cluster Administration, Data Protection, and Troubleshooting.",
                                "Automation: Automating ONTAP REST APIs with Python and Ansible.",
                                "BlueXP & Hybrid Cloud: Integrating hybrid clouds with AWS, Azure, and Google Cloud."
                            ],
                            color: "from-blue-500/20 to-cyan-500/20",
                            accent: "bg-blue-500"
                        },
                        {
                            num: "03",
                            title: "Virtualization & Cloud Infrastructure",
                            subtitle: "Building robust, scalable enterprise foundations (VMware & Nutanix).",
                            points: [
                                "VMware vSphere (V8): Install, Configure, Manage; Fast Track; and Scale & Secure.",
                                "Modern Apps & vSAN: vSphere with Tanzu and vSAN Management.",
                                "Nutanix Hybrid Cloud: Enterprise Cloud Administration (ECA) and NC2 on AWS/Azure."
                            ],
                            color: "from-indigo-500/20 to-blue-500/20",
                            accent: "bg-indigo-500"
                        },
                        {
                            num: "04",
                            title: "Google Cloud Platform (GCP)",
                            subtitle: "Official certification tracks for the modern cloud architect.",
                            points: [
                                "Core Infrastructure: Fundamentals, Networking, and Security certifications.",
                                "Architecture & Kubernetes: Professional Cloud Architect and GKE tracks.",
                                "Specializations: Data Engineering and Machine Learning on GCP."
                            ],
                            color: "from-emerald-500/20 to-teal-500/20",
                            accent: "bg-emerald-500"
                        },
                        {
                            num: "05",
                            title: "Microsoft Azure",
                            subtitle: "End-to-end training for administrators, developers, and security professionals.",
                            points: [
                                "Foundations & Security: AZ-900, AZ-500 (Security), and AZ-700 (Networking).",
                                "Administration & Development: AZ-104 (Admin) and AZ-204 (Development).",
                                "DevOps Excellence: Designing Microsoft DevOps Solutions (AZ-400)."
                            ],
                            color: "from-sky-500/20 to-blue-500/20",
                            accent: "bg-sky-500"
                        },
                        {
                            num: "06",
                            title: "Red Hat OpenShift & Kubernetes",
                            subtitle: "Mastering container orchestration and automated DevOps pipelines.",
                            points: [
                                "OpenShift Administration: Operating, Configuring, and Scaling clusters.",
                                "Automation: Certified Specialist in OpenShift Automation and Integration.",
                                "Cloud-Native Foundations: KCNA and CKA certification tracks."
                            ],
                            color: "from-red-500/20 to-orange-500/20",
                            accent: "bg-red-500"
                        }
                    ].map((item, i) => (
                        <div key={i} className="relative group bg-[#151A21] border border-white/5 rounded-3xl p-8 overflow-hidden hover:border-white/10 transition-all duration-300">
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} blur-3xl group-hover:opacity-100 opacity-50 transition-opacity`} />
                            <div className="relative z-10">
                                <span className={`inline-block px-3 py-1 rounded-full ${item.accent}/10 text-white text-xs font-bold mb-6`}>
                                    Category {item.num}
                                </span>
                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">{item.title}</h3>
                                <p className="text-gray-400 mb-8 text-base">{item.subtitle}</p>
                                <ul className="space-y-4">
                                    {item.points.map((point, idx) => (
                                        <li key={idx} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                                            <span className={`w-1.5 h-1.5 rounded-full ${item.accent} mt-1.5 flex-shrink-0`} />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Industry Focus Section */}
            <div className="mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white">Industries We Empower</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    <div className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 p-12 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />
                        <h3 className="text-3xl font-bold text-white mb-6">Manufacturing</h3>
                        <p className="text-xl text-blue-100 italic font-medium leading-relaxed">
                            “Driving innovation across industries through intelligent IT solutions.”
                        </p>
                    </div>

                    <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-12 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px]" />
                        <h3 className="text-3xl font-bold text-white mb-6">Healthcare</h3>
                        <p className="text-xl text-purple-100 italic font-medium leading-relaxed mb-6">
                            “Empowering healthcare providers with powerful AI tools for smarter, faster care.”
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed">
                            “Transform Your Healthcare IT with Advanced Solutions Designed to Streamline Workflows, Improve Collaboration, and Deliver Better Patient Outcomes.”
                        </p>
                    </div>
                </div>
            </div>

            {/* Alumni / Case Studies */}
            <div className="mb-12">
                <FeaturedCaseStudies
                    title="Alumni Success"
                    subtitle="Empowered Teams"
                    items={[
                        {
                            title: "Upskilling 200+ Engineers",
                            image: "/images/generated/case_study_techgiant_upskilling.png",
                            logo: "TECHGIANT",
                            tags: ["Training", "DevOps"],
                            href: "/case-studies",
                            description: ""
                        },
                        {
                            title: "Certified Security Champions",
                            image: "/images/generated/case_study_cyberforce_security.png",
                            logo: "CYBERFORCE",
                            tags: ["Security", "Certification"],
                            href: "/case-studies",
                            description: ""
                        },
                        {
                            title: "Cloud Native Transformation",
                            image: "/images/generated/case_study_nextgen_cloud.png",
                            logo: "NEXTGEN",
                            tags: ["Cloud", "Kubernetes"],
                            href: "/case-studies",
                            description: ""
                        }
                    ]}
                />
            </div>
        </ServiceLayout>
    );
}
