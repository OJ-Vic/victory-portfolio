import React from "react";
import { Github, Mail, Phone, MapPin, ExternalLink, GraduationCap, Briefcase, Code2, Server, Database, ShieldCheck, Cpu, Cloud, Linkedin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/**
 * Single‑file portfolio for "Ojei Victory Chioma"
 * - Built with Tailwind + shadcn/ui + lucide-react
 * - Sections: Hero, About, Skills, Projects, Experience, Education, Contact
 * - Ready to iterate: swap text, add links, and deploy on Vercel/Netlify/GitHub Pages
 */

const Section = ({ id, title, subtitle, children }) => (
    <section id={id} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{title}</h2>
            {subtitle && <p className="text-muted-foreground mt-2 max-w-2xl">{subtitle}</p>}
        </div>
        {children}
    </section>
);

const NavLink = ({ href, children }) => (
    <a href={href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
        {children}
    </a>
);

const Pill = ({ children }) => (
    <Badge className="rounded-full px-3 py-1 text-xs font-medium">{children}</Badge>
);

const Skill = ({ icon: Icon, label }) => (
    <div className="flex items-center gap-2">
        <Icon className="h-4 w-4" />
        <span className="text-sm">{label}</span>
    </div>
);

export default function Portfolio() {
    const NAME = "Ojei Victory Chioma";
    const TITLE = "AI & Data Science Graduate — AI Developer / Full‑Stack";
    const LOCATION = "Hull, United Kingdom";
    const EMAIL = "ojeivictory217@gmail.com";
    const PHONE = "+44 7754 145500";
    const GITHUB = "https://github.com/OJ-Vic";
    const LINKEDIN = "#"; // TODO: paste your LinkedIn URL here when ready

    const skills = {
        languages: ["Python", "C#", "C++", "JavaScript", "HTML", "CSS"],
        frameworks: ["ASP.NET", "Node", "React (basic)", "pandas", "NumPy"],
        data: ["MySQL", "SQLite", "SQL (JOIN/AGG)", "Data Viz"],
        cloud: ["Azure", "AWS", "Linux", "CI/CD (basics)"],
        testing: ["Postman", "Parasoft"],
        practices: ["Agile/Scrum", "Git/GitHub", "GDPR & Security"],
    };

    const projects = [
        {
            title: "AI‑Powered Crowd Counting & Compliance Platform",
            client: "UK Public Health Agency",
            role: "AI Developer",
            stack: ["Python", "YOLOv3", "OpenCV", "NumPy", "Matplotlib"],
            blurb:
                "Built a real‑time crowd monitoring tool using YOLOv3 for person detection and Euclidean distance metrics for social‑distancing analytics; reduced manual monitoring time by ~40% during pilot events.",
            actions: [
                { label: "View on GitHub", href: `${GITHUB}/Final-Project.git` }
            ],
        },
        {
            title: "Intelligent Job‑Matching Web Platform",
            client: "Student Career Services",
            role: "Full‑Stack Developer",
            stack: ["HTML", "CSS", "JavaScript", "Agile"],
            blurb:
                "Responsive app aligning students to internships and graduate roles via rules‑based matching on programme metadata; 95% UAT satisfaction in pilot.",
            actions: [
                { label: "View on GitHub", href: `${GITHUB}/job-matching-platform` }
            ],
        },
        {
            title: "Human‑in‑the‑Loop Multi‑Agent Peer Review",
            client: "Academic Research Consortium",
            role: "AI Research Engineer",
            stack: ["Python", "LLMs", "Voting & Self‑Consistency", "PeerRead"],
            blurb:
                "Developed a trust‑weighted multi‑agent LLM pipeline for automated meta‑reviews, improving fairness and decision reliability in experiments.",
            actions: [
                { label: "View on GitHub", href: `${GITHUB}/Agentic-AI-for-Fair-and-Collaborative-Peer-Review.git` }
            ],
        },
        {
            title: "Accident Data Analytics & Visualisation Platform",
            client: "UK Department for Transport (simulated)",
            role: "Data Engineer",
            stack: ["SQLite", "SQL", "Python/pandas", "Matplotlib", "GDPR"],
            blurb:
                "Designed schema, optimised SQL, and built dashboards for 50k+ records; added encryption and audit logging for governance.",
            actions: [
                { label: "View on GitHub", href: `${GITHUB}/Big-Data-and-Data-Mining.git` }
            ],
        },
        {
            title: "Cloud Infrastructure Setup & Cost Management",
            client: "SME Digital Transformation",
            role: "Cloud Engineer",
            stack: ["Azure", "AWS", "Budgets", "Monitoring"],
            blurb:
                "Provisioned VMs and monitoring on Azure & AWS; documented a simple CI/CD workflow reducing deploy time by ~60%.",
            actions: [
            ],
        },
        {
            title: "Data-Science-Programming — Customer Data Preprocessing Pipeline",
            client: "Retail Analytics Team",
            role: "Data Engineer (Python)",
            stack: ["Python", "CSV/JSON", "Pandas", "Seaborn", "Anomaly Detection"],
            blurb:
                "Converted raw customer CSVs into structured nested JSON (Vehicle, Credit Card, Address). Built cleaning, anomaly checks, derived metrics (Salary/Commute), and produced multiple JSON outputs for analysts.",
            actions: [
                { label: "View on GitHub", href: `${GITHUB}/Data-Science-Programming.git` },
            ],
        },
        {
            title: "Understanding-AI — ML Suite (Sales Forecasting, CNN, Ethics)",
            client: "Learning Lab",
            role: "Machine Learning Engineer",
            stack: ["Python", "Regression", "K-Means/DBSCAN", "CNN", "Ethics"],
            blurb:
                "Three-part ML project: 1) Predict global video‑game sales (linear/poly/ANN + clustering), 2) CNN to classify emergency vehicles, 3) Ethical AI analysis focusing on transparency, fairness, and accountability.",
            actions: [
                { label: "View on GitHub", href: `${GITHUB}/Understanding-AI.git` },
            ],
        },
        {
            title: "Data-Science-Fundamentals — Urban Planning Decision Support",
            client: "Town Council (simulated)",
            role: "Data Analyst",
            stack: ["Python", "Pandas", "Data Viz", "Policy Analysis"],
            blurb:
                "Used a mock census dataset to evaluate demographics, commuting, and socioeconomics for a commuter town; produced recommendations for land use, healthcare, and transport investments.",
            actions: [
                { label: "View on GitHub", href: `${GITHUB}/Data-Science-Fundamentals.git` },
            ],
        },
        {
            title: "Applied-Artificial-Intelligence — Clinical NLP Classification",
            client: "Healthcare Data Team",
            role: "NLP Engineer",
            stack: ["Python", "Naive Bayes", "SVM", "LSTM", "Transformer"],
            blurb:
                "Multi-class classification of ~5k medical transcriptions across 40 specialties. Compared NB, SVM, LSTM, and a custom Transformer; addressed class imbalance with macro/weighted F1 evaluation.",
            actions: [
                { label: "View on GitHub", href: `${GITHUB}/Applied-Artificial-Intelligence.git` },
            ],
        },
        {
            title: "Student Wellbeing — Mental Health Support Web App",
            client: "University Wellbeing Service",
            role: "Front-End Developer",
            stack: ["HTML", "CSS", "JavaScript", "JSON (storage)"],
            blurb:
                "Responsive web interface for mental‑health awareness; students can book meetings with Personal Supervisors and Senior Tutors, with lightweight JSON storage for user information.",
            actions: [
                { label: "View on GitHub", href: `${GITHUB}/Individual-Project.git` },
            ],
        },
    ];

    return (
        <main className="min-h-screen bg-linear-to-b from-rose-50 via-white to-white text-foreground">
            {/* Top Nav */}
            <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
                    <a href="#hero" className="font-extrabold tracking-tight">{NAME}</a>
                    <nav className="hidden sm:flex items-center gap-6">
                        <NavLink href="#about">About</NavLink>
                        <NavLink href="#skills">Skills</NavLink>
                        <NavLink href="#projects">Projects</NavLink>
                        <NavLink href="#experience">Experience</NavLink>
                        <NavLink href="#education">Education</NavLink>
                        <NavLink href="#contact">Contact</NavLink>
                    </nav>
                </div>
            </header>

            {/* Hero */}
            <section id="hero" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
                <div className="grid lg:grid-cols-2 gap-10 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-900 rounded-full px-3 py-1 text-xs font-semibold mb-4">
                            <ShieldCheck className="h-3 w-3" /> Open to Graduate/Junior roles
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
                            {NAME}
                        </h1>
                        <p className="mt-3 text-lg text-muted-foreground">{TITLE}</p>
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <a href="/Ojei Victory_CV.pdf" download>
                                <Button size="sm" className="rounded-2xl"><ExternalLink className="h-4 w-4 mr-2" />Download CV</Button>
                            </a>
                            <a href={`mailto:${EMAIL}`}><Button size="sm" className="rounded-2xl"><Mail className="h-4 w-4 mr-2" />Email me</Button></a>
                            <a href={GITHUB} target="_blank" rel="noreferrer">
                                <Button variant="outline" size="sm" className="rounded-2xl"><Github className="h-4 w-4 mr-2" />GitHub</Button>
                            </a>
                            {LINKEDIN !== "#" && (
                                <a href={LINKEDIN} target="_blank" rel="noreferrer">
                                    <Button variant="outline" size="sm" className="rounded-2xl"><Linkedin className="h-4 w-4 mr-2" />LinkedIn</Button>
                                </a>
                            )}
                        </div>
                        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {LOCATION}</div>
                            <div className="flex items-center gap-1"><Phone className="h-4 w-4" /> {PHONE}</div>
                        </div>
                    </div>
                    <Card className="bg-white/60 border shadow-sm">
                        <CardContent className="p-6">
                            <h3 className="font-semibold text-lg">What I do</h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                                I build practical AI and data solutions: computer vision for safety analytics, data engineering & dashboards for decision‑making, and lightweight web apps that turn models into usable tools.
                            </p>
                            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                                <Pill>Computer Vision</Pill>
                                <Pill>Data Engineering</Pill>
                                <Pill>ML APIs</Pill>
                                <Pill>Full‑Stack Basics</Pill>
                                <Pill>Cloud (Azure/AWS)</Pill>
                                <Pill>Agile Delivery</Pill>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* About */}
            <Section id="about" title="About" subtitle="Resourceful AI & Data Science graduate with hands‑on delivery across ML, data engineering, and web tooling.">
                <div className="grid md:grid-cols-3 gap-6">
                    <Card className="md:col-span-2">
                        <CardContent className="p-6">
                            <p className="text-sm leading-7 text-muted-foreground">
                                I’m a collaborative engineer who learns fast and ships value. My recent work includes an AI‑powered crowd counting tool for event safety, a rules‑based job‑matching platform for students, and a multi‑agent LLM prototype for academic meta‑review.
                                I care about clean data pipelines, interpretable models, and building simple UIs that make AI useful.
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6 space-y-3">
                            <Skill icon={Cpu} label="ML / CV (YOLOv3)" />
                            <Skill icon={Database} label="SQL, SQLite, MySQL" />
                            <Skill icon={Server} label="APIs & simple backends" />
                            <Skill icon={Cloud} label="Azure, AWS" />
                            <Skill icon={Code2} label="Python, C#, JS" />
                        </CardContent>
                    </Card>
                </div>
            </Section>

            {/* Skills */}
            <Section id="skills" title="Skills" subtitle="A concise snapshot of tools I use to deliver.">
                <div className="grid md:grid-cols-3 gap-6">
                    <Card><CardContent className="p-6 space-y-3">
                        <h4 className="font-semibold mb-1">Languages</h4>
                        <div className="flex flex-wrap gap-2">{skills.languages.map(s => <Pill key={s}>{s}</Pill>)}</div>
                    </CardContent></Card>
                    <Card><CardContent className="p-6 space-y-3">
                        <h4 className="font-semibold mb-1">Frameworks & Libraries</h4>
                        <div className="flex flex-wrap gap-2">{skills.frameworks.map(s => <Pill key={s}>{s}</Pill>)}</div>
                    </CardContent></Card>
                    <Card><CardContent className="p-6 space-y-3">
                        <h4 className="font-semibold mb-1">Data & Cloud</h4>
                        <div className="flex flex-wrap gap-2">{skills.data.concat(skills.cloud).map(s => <Pill key={s}>{s}</Pill>)}</div>
                    </CardContent></Card>
                </div>
                <div className="mt-6 grid md:grid-cols-2 gap-6">
                    <Card><CardContent className="p-6 space-y-3">
                        <h4 className="font-semibold mb-1">Testing & Tooling</h4>
                        <div className="flex flex-wrap gap-2">{skills.testing.map(s => <Pill key={s}>{s}</Pill>)}</div>
                    </CardContent></Card>
                    <Card><CardContent className="p-6 space-y-3">
                        <h4 className="font-semibold mb-1">Practices</h4>
                        <div className="flex flex-wrap gap-2">{skills.practices.map(s => <Pill key={s}>{s}</Pill>)}</div>
                    </CardContent></Card>
                </div>
            </Section>

            {/* Projects */}
            <Section id="projects" title="Featured Projects" subtitle="Client‑style case studies with outcomes and stacks.">
                <div className="grid md:grid-cols-2 gap-6">
                    {projects.map((p) => (
                        <Card key={p.title} className="hover:shadow-md transition-shadow">
                            <CardContent className="p-6">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="text-xl font-semibold leading-snug">{p.title}</h3>
                                        <p className="text-sm text-muted-foreground mt-1">{p.client} • {p.role}</p>
                                    </div>
                                </div>
                                <p className="text-sm mt-3 text-muted-foreground">{p.blurb}</p>
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {p.stack.map((s) => (<Pill key={s}>{s}</Pill>))}
                                </div>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {p.actions.map((a) => (
                                        <a key={a.label} href={a.href} className="inline-flex items-center text-sm font-medium hover:underline">
                                            {a.label} <ExternalLink className="h-4 w-4 ml-1" />
                                        </a>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Experience */}
            <Section id="experience" title="Experience" subtitle="Computer Science & Data roles only.">
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-2 mb-2"><Briefcase className="h-4 w-4" /><h4 className="font-semibold">ICT Center — University of Delta State, Agbor</h4></div>
                            <p className="text-xs text-muted-foreground">Jul 2021 – Aug 2021 | Instructor (MS Office & Computing Basics)</p>
                            <ul className="list-disc ml-5 mt-3 text-sm text-muted-foreground space-y-2">
                                <li>Delivered small‑group instruction on Word, Excel, PowerPoint; prepared students for certification assessments.</li>
                                <li>Designed practical exercises and walkthroughs improving pass rates and learner confidence.</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </Section>

            {/* Education */}
            <Section id="education" title="Education">
                <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-2 mb-2"><GraduationCap className="h-4 w-4" /><h4 className="font-semibold">MSc AI & Data Science</h4></div>
                            <p className="text-xs text-muted-foreground">University of Hull • Sept 2024 – Sept 2025</p>
                            <p className="text-sm mt-2 text-muted-foreground">Modules: Fundamentals of DS, Programming for AI, Understanding AI, Big Data & Data Mining, Applied AI, Research & Applications.</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-2 mb-2"><GraduationCap className="h-4 w-4" /><h4 className="font-semibold">BSc Computer Science (2:1)</h4></div>
                            <p className="text-xs text-muted-foreground">University of Hull • Sept 2021 – May 2024</p>
                            <p className="text-sm mt-2 text-muted-foreground">Key modules: Algorithms & DS, AI, Data Analysis & Visualisation, Distributed Systems, Databases & Networks, UX, Cloud.</p>
                        </CardContent>
                    </Card>
                </div>
            </Section>

            {/* Contact */}
            <Section id="contact" title="Contact" subtitle="Let’s talk about how I can help your team ship useful AI and data tools.">
                <div className="grid md:grid-cols-3 gap-6">
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-2"><Mail className="h-4 w-4" /><a className="hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-2"><Github className="h-4 w-4" /><a className="hover:underline" href={GITHUB} target="_blank" rel="noreferrer">github.com/OJ-Vic</a></div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-2"><MapPin className="h-4 w-4" />{LOCATION}</div>
                        </CardContent>
                    </Card>
                </div>
            </Section>

            {/* Footer */}
            <footer className="border-t py-8 text-center text-xs text-muted-foreground">
                © {new Date().getFullYear()} {NAME}. Built with React & Tailwind.
            </footer>
        </main>
    );
}
