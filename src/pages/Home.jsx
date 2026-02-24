import React from 'react';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    GraduationCap,
    Briefcase,
    ShieldCheck,
    BarChart3,
    BookOpen,
    LogIn,
    UserPlus,
    CheckCircle2,
    Users,
    Zap,
    Lock,
    Cloud,
    TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ number, label }) => (
    <motion.div
        whileHover={{ scale: 1.05 }}
        className="flex flex-col items-center px-8 py-6 bg-bg-card rounded-2xl border border-gray-200 hover:border-primary/50 transition-all"
    >
        <div className="text-4xl font-black text-primary mb-2">{number}</div>
        <p className="text-gray-600 font-medium text-center">{label}</p>
    </motion.div>
);

const PortalCard = ({ title, description, icon: Icon, link, color, features }) => (
    <Link to={link} className="no-underline group">
        <motion.div
            whileHover={{ y: -8 }}
            className="h-full flex flex-col p-8 bg-bg-card border border-gray-200 hover:border-primary/60 rounded-2xl transition-all shadow-md hover:shadow-xl"
        >
            <div className={`w-14 h-14 rounded-xl ${color} bg-opacity-10 flex items-center justify-center mb-6 group-hover:bg-opacity-20 transition-all`}>
                <Icon size={28} className={`${color}`} />
            </div>
            
            <h3 className="text-2xl font-bold mb-2 text-gray-900">{title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                {description}
            </p>
            
            <div className="space-y-2 mb-6">
                {features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-700 text-sm">
                        <CheckCircle2 size={16} className="text-green-600 flex-shrink-0" />
                        <span>{feature}</span>
                    </div>
                ))}
            </div>

            <div className="flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-3 transition-all mt-auto">
                Access Portal <ArrowRight size={16} />
            </div>
        </motion.div>
    </Link>
);

const FeatureItem = ({ icon: Icon, title, description }) => (
    <motion.div
        whileHover={{ y: -4 }}
        className="p-6 bg-bg-card border border-gray-200 rounded-xl hover:border-primary/50 transition-all"
    >
        <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-primary/10 text-primary flex-shrink-0">
                <Icon size={24} />
            </div>
            <div>
                <h4 className="font-bold text-gray-900 mb-1">{title}</h4>
                <p className="text-gray-600 text-sm">{description}</p>
            </div>
        </div>
    </motion.div>
);

const Home = () => {
    const selectedCollege = localStorage.getItem('selectedCollege') || "KL | VIT | SRM";

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-bg-primary via-bg-primary to-gray-50">
            {/* HERO SECTION */}
            <section className="relative px-6 py-16 max-w-7xl mx-auto">
                <div className="relative rounded-3xl p-12 md:p-16 bg-gradient-to-br from-bg-card via-bg-card to-bg-secondary border border-gray-200 shadow-lg overflow-hidden">
                    <div className="relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-xs uppercase tracking-wide mb-8 border border-primary/20"
                        >
                            <BookOpen size={14} /> Enterprise Learning Platform
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight tracking-tight text-gray-900">
                                Transform Education with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">NovaLMS</span>
                            </h1>
                            <p className="text-lg text-gray-600 mb-2 font-medium">
                                A comprehensive learning management system designed for modern academic institutions
                            </p>
                            <p className="text-base text-gray-500 mb-8">
                                Serving institutions including {selectedCollege}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Link to="/login" className="btn-primary no-underline px-8 py-4 flex items-center gap-3 text-base font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all rounded-xl">
                                <LogIn size={20} /> Sign In
                            </Link>
                            <Link to="/register" className="px-8 py-4 border-2 border-gray-300 rounded-xl font-bold text-gray-700 no-underline hover:bg-bg-secondary hover:border-primary/40 transition-all flex items-center gap-3 bg-white">
                                <UserPlus size={20} /> New Registration
                            </Link>
                        </motion.div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 blur-3xl rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />
                </div>
            </section>

            {/* STATISTICS SECTION */}
            <section className="px-6 py-16 max-w-7xl mx-auto">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-4 gap-6"
                >
                    <StatCard number="3+" label="Supported Institutions" />
                    <StatCard number="10K+" label="Active Users" />
                    <StatCard number="99.9%" label="Platform Uptime" />
                    <StatCard number="24/7" label="Technical Support" />
                </motion.div>
            </section>

            {/* PORTAL ACCESS SECTION */}
            <section className="px-6 py-16 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center mb-12"
                >
                    <h2 className="text-4xl font-black mb-4 text-gray-900">Access Your Portal</h2>
                    <p className="text-gray-600 max-w-2xl text-lg">
                        Choose your role to access specialized tools and features tailored to your academic responsibilities
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    <PortalCard
                        title="Student Portal"
                        description="Access courses, submit assignments, track progress, and collaborate with peers in a modern learning environment."
                        icon={GraduationCap}
                        link="/login/student"
                        color="text-blue-600"
                        features={[
                            "Browse Available Courses",
                            "View Assignments & Grades",
                            "Download Course Materials",
                            "Track Academic Progress"
                        ]}
                    />
                    <PortalCard
                        title="Instructor Dashboard"
                        description="Create courses, manage assignments, monitor student performance, and publish educational content effortlessly."
                        icon={Briefcase}
                        link="/login/instructor"
                        color="text-indigo-600"
                        features={[
                            "Design Course Curriculum",
                            "Create & Grade Assignments",
                            "Generate Progress Reports",
                            "Publish Rich Media Content"
                        ]}
                    />
                    <PortalCard
                        title="Admin Console"
                        description="Oversee system operations, manage users, configure institutional settings, and ensure platform compliance."
                        icon={ShieldCheck}
                        link="/login/admin"
                        color="text-violet-600"
                        features={[
                            "User & Role Management",
                            "System Configuration",
                            "Analytics Dashboard",
                            "Security & Compliance"
                        ]}
                    />
                </motion.div>
            </section>

            {/* CORE CAPABILITIES SECTION */}
            <section className="px-6 py-16 max-w-7xl mx-auto bg-gray-50 rounded-3xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center mb-12"
                >
                    <h2 className="text-4xl font-black mb-4 text-gray-900">Platform Capabilities</h2>
                    <p className="text-gray-600 max-w-2xl text-lg">
                        Comprehensive tools and features to support every aspect of academic management
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    <FeatureItem
                        icon={BookOpen}
                        title="Course Management"
                        description="Create, organize, and publish courses with multimedia content and structured learning paths."
                    />
                    <FeatureItem
                        icon={CheckCircle2}
                        title="Assignment Management"
                        description="Design assignments, set deadlines, collect submissions, and provide comprehensive feedback."
                    />
                    <FeatureItem
                        icon={BarChart3}
                        title="Performance Analytics"
                        description="Detailed insights into student progress, engagement metrics, and learning outcomes."
                    />
                    <FeatureItem
                        icon={Users}
                        title="Collaboration Tools"
                        description="Facilitate peer interaction and group work through integrated communication features."
                    />
                    <FeatureItem
                        icon={Zap}
                        title="Quick Publishing"
                        description="Rapidly deploy content with our streamlined publishing workflow and instant updates."
                    />
                    <FeatureItem
                        icon={Lock}
                        title="Enterprise Security"
                        description="Role-based access control, data encryption, and compliance with institutional requirements."
                    />
                </motion.div>
            </section>

            {/* CTA SECTION */}
            <section className="px-6 py-16 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative rounded-3xl p-12 md:p-16 bg-gradient-to-r from-primary/10 via-blue-500/10 to-primary/10 border border-primary/30 text-center overflow-hidden"
                >
                    <div className="relative z-10">
                        <h3 className="text-3xl md:text-4xl font-black mb-4 text-gray-900">
                            Ready to Transform Your Learning Experience?
                        </h3>
                        <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto">
                            Join thousands of students, instructors, and administrators already using NovaLMS to revolutionize academic workflows.
                        </p>
                        <Link to="/login" className="btn-primary no-underline px-10 py-4 inline-flex items-center gap-3 font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all rounded-xl">
                            Get Started Now <ArrowRight size={20} />
                        </Link>
                    </div>

                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/5 blur-3xl rounded-full pointer-events-none" />
                </motion.div>
            </section>
        </div>
    );
};

export default Home;
