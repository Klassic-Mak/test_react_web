import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';
import { toast } from '@/components/ui/use-toast';
import { Vote, Shield, Users, BarChart3, CheckCircle, ArrowRight, Globe, Lock, Zap } from 'lucide-react';

function App() {
    const handleFeatureClick = () => {
        toast({
            title: "🚧 Feature Coming Soon!",
            description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
    };

    const features = [
        {
            icon: Shield,
            title: "Secure & Transparent",
            description: "Military-grade encryption ensures every vote is protected and verifiable"
        },
        {
            icon: Users,
            title: "Easy Participation",
            description: "Intuitive interface makes voting accessible to everyone, anywhere"
        },
        {
            icon: BarChart3,
            title: "Real-time Results",
            description: "Watch results update live with beautiful analytics and insights"
        },
        {
            icon: Globe,
            title: "Global Access",
            description: "Vote from anywhere in the world with our cloud-based platform"
        }
    ];

    const benefits = [
        "Blockchain-verified vote integrity",
        "Instant result tabulation",
        "Mobile-first responsive design",
        "Multi-language support",
        "Advanced fraud detection",
        "Audit trail transparency"
    ];

    return (
        <>
            <Helmet>
                <title>eVote - Secure Digital Voting Platform</title>
                <meta name="description" content="Revolutionary digital voting platform with blockchain security, real-time results, and transparent democracy for the modern world." />
            </Helmet>

            <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white overflow-hidden">
                {/* Hero Section */}
                <section className="relative min-h-screen flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-3xl"></div>
                    <div className="absolute top-0 left-0 w-full h-full">
                        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    </div>

                    <div className="relative z-10 text-center max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="mb-8"
                        >
                            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-full px-6 py-3 mb-8">
                                <Vote className="w-8 h-8 text-blue-400" />
                                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                                    eVote
                                </span>
                            </div>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
                        >
                            The Future of
                            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Digital Democracy
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
                        >
                            Secure, transparent, and accessible voting for the modern world.
                            Experience democracy reimagined with blockchain technology and real-time results.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                        >
                            <Button
                                onClick={handleFeatureClick}
                                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
                            >
                                Start Voting Now
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                            <Button
                                onClick={handleFeatureClick}
                                variant="outline"
                                className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full backdrop-blur-md"
                            >
                                Watch Demo
                            </Button>
                        </motion.div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-20 px-4 relative">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                Why Choose <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">eVote?</span>
                            </h2>
                            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                                Revolutionary features that make digital voting secure, accessible, and transparent for everyone
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    whileHover={{ scale: 1.05 }}
                                    className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-purple-400/50 transition-all duration-300 cursor-pointer"
                                    onClick={handleFeatureClick}
                                >
                                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                                        <feature.icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                                    <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Benefits Section */}
                <section className="py-20 px-4 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="text-4xl md:text-5xl font-bold mb-8">
                                    Trusted by <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Millions</span>
                                </h2>
                                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                                    Join organizations worldwide who trust eVote for their most important decisions.
                                    Our platform combines cutting-edge security with user-friendly design.
                                </p>

                                <div className="grid gap-4">
                                    {benefits.map((benefit, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -30 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.5, delay: index * 0.1 }}
                                            viewport={{ once: true }}
                                            className="flex items-center gap-4"
                                        >
                                            <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                                            <span className="text-gray-300">{benefit}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-md rounded-3xl p-8 border border-white/10">
                                    <img
                                        alt="Digital voting interface showing secure ballot casting"
                                        className="w-full h-80 object-cover rounded-2xl"
                                        src="https://images.unsplash.com/photo-1634237104349-a1ba5a318d36" />

                                    <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-blue-500 rounded-full p-4">
                                        <Lock className="w-8 h-8 text-white" />
                                    </div>

                                    <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-4">
                                        <Zap className="w-8 h-8 text-white" />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 backdrop-blur-md rounded-3xl p-12 border border-white/10"
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                Ready to Transform
                                <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                                    Your Voting Experience?
                                </span>
                            </h2>
                            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                                Join thousands of organizations already using eVote for secure, transparent, and efficient digital voting.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button
                                    onClick={handleFeatureClick}
                                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
                                >
                                    Get Started Free
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                                <Button
                                    onClick={handleFeatureClick}
                                    variant="outline"
                                    className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full backdrop-blur-md"
                                >
                                    Contact Sales
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="py-12 px-4 border-t border-white/10">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                            <div className="flex items-center gap-3 mb-4 md:mb-0">
                                <Vote className="w-8 h-8 text-blue-400" />
                                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                                    eVote
                                </span>
                            </div>

                            <div className="flex gap-8 text-gray-400">
                                <span className="hover:text-white cursor-pointer transition-colors" onClick={handleFeatureClick}>Privacy</span>
                                <span className="hover:text-white cursor-pointer transition-colors" onClick={handleFeatureClick}>Terms</span>
                                <span className="hover:text-white cursor-pointer transition-colors" onClick={handleFeatureClick}>Support</span>
                                <span className="hover:text-white cursor-pointer transition-colors" onClick={handleFeatureClick}>About</span>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/10 text-center text-gray-400">
                            <p>&copy; 2024 eVote. Securing democracy through technology.</p>
                        </div>
                    </div>
                </footer>

                <Toaster />
            </div>
        </>
    );
}

export default App;