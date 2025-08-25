"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Bot,
  BarChart3,
  Zap,
  FileSearch,
  Shield,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  Star,
  Sparkles,
  Globe,
  Database,
  Lock,
} from "lucide-react"
import Chatbot from "@/components/chatbot"
import { useEffect, useState } from "react"

const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-primary/20 rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        />
      ))}
    </div>
  )
}

const AnimatedCounter = ({
  end,
  duration = 2000,
  suffix = "",
}: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 animate-pulse" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />

      <FloatingParticles />

      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 transition-all duration-300 hover:bg-background/98">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2 group">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:rotate-12">
                <Bot className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                AutoInsight
              </span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              {["Features", "Solutions", "Pricing", "About"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                className="hidden sm:inline-flex hover:scale-105 transition-transform duration-300"
              >
                Sign In
              </Button>
              <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 via-background to-accent/20 animate-pulse" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[Bot, BarChart3, Zap, FileSearch, Shield, Users].map((Icon, i) => (
            <Icon
              key={i}
              className="absolute w-8 h-8 text-primary/10 animate-bounce"
              style={{
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 2) * 40}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i * 0.5}s`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge
              variant="secondary"
              className="mb-6 px-6 py-3 text-base font-medium bg-gradient-to-r from-secondary to-accent border-0 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 animate-pulse"
            >
              <Sparkles className="mr-2 h-5 w-5 animate-spin" />
              AI-Powered Business Automation
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground mb-8 leading-tight animate-fade-in">
              Transform Your Business with{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-x bg-300% animate-pulse">
                Intelligent Automation
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in-up">
              Streamline operations, generate AI-driven insights, and automate workflows with our comprehensive SaaS
              platform designed for modern enterprises.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-lg px-10 py-4 h-auto shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 hover:-translate-y-1 group"
              >
                Schedule a Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-10 py-4 h-auto border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 bg-transparent hover:scale-110 hover:-translate-y-1"
              >
                Watch Overview
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-12 text-sm text-muted-foreground">
              {[
                { icon: CheckCircle, text: "Free 14-day trial" },
                { icon: CheckCircle, text: "No credit card required" },
                { icon: CheckCircle, text: "Enterprise-ready" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center bg-card/50 px-4 py-2 rounded-full border border-border/50 hover:bg-card/80 hover:scale-105 transition-all duration-300 hover:shadow-lg"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  <item.icon className="mr-2 h-5 w-5 text-primary animate-pulse" />
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-primary/5 to-accent/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/geometric-pattern.png')] opacity-5" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: 10000, suffix: "+", label: "Active Users", icon: Users },
              { number: 99, suffix: "%", label: "Uptime", icon: TrendingUp },
              { number: 500, suffix: "+", label: "Integrations", icon: Globe },
              { number: 24, suffix: "/7", label: "Support", icon: Clock },
            ].map((stat, i) => (
              <div
                key={i}
                className="text-center group hover:scale-110 transition-all duration-300"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">
                  <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <section id="features" className="py-24 bg-gradient-to-b from-secondary/10 to-background relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 animate-fade-in">
              Complete AI-Powered Business Suite
            </h2>
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up">
              Six integrated modules that work together to transform your entire business operation with cutting-edge AI
              and automation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Bot,
                title: "AI Business Assistant",
                description:
                  "Natural language queries for sales trends, customer behavior analysis, and operational insights using advanced LLMs (LLaMA, GPT-J, HuggingFace models).",
                features: [
                  "Sales forecasting queries",
                  "Customer churn analysis",
                  "Operational KPI insights",
                  "Natural language interface",
                ],
                gradient: "from-blue-500/20 to-cyan-500/20",
              },
              {
                icon: BarChart3,
                title: "Predictive Analytics Dashboard",
                description:
                  "Advanced ML models for forecasting, customer segmentation, and trend analysis with interactive visualizations using Prophet, ARIMA, and LSTM networks.",
                features: [
                  "Time-series forecasting",
                  "Customer segmentation",
                  "Churn prediction",
                  "Interactive charts",
                ],
                gradient: "from-green-500/20 to-emerald-500/20",
              },
              {
                icon: Zap,
                title: "Process Automation Engine",
                description:
                  "Intelligent automation for invoice processing, customer support, and workflow management using OCR (Tesseract/PaddleOCR) and NLP models.",
                features: ["Invoice OCR scanning", "Auto-reply systems", "Sentiment analysis", "Workflow automation"],
                gradient: "from-yellow-500/20 to-orange-500/20",
              },
              {
                icon: FileSearch,
                title: "Semantic Document Search",
                description:
                  "Upload and search business documents using vector embeddings and FAISS/Pinecone for intelligent knowledge retrieval across all company data.",
                features: ["Vector embeddings", "Semantic search", "Document upload", "Knowledge base queries"],
                gradient: "from-purple-500/20 to-pink-500/20",
              },
              {
                icon: Globe,
                title: "Enterprise Integrations",
                description:
                  "Seamless connections with ERP/CRM systems (SAP, Salesforce), cloud platforms, and third-party APIs with robust authentication and data sync.",
                features: ["ERP/CRM integration", "API connections", "Data synchronization", "Multi-platform support"],
                gradient: "from-red-500/20 to-rose-500/20",
              },
              {
                icon: Database,
                title: "Advanced Analytics Engine",
                description:
                  "Deep learning models for anomaly detection, pattern recognition, and business intelligence with real-time data processing and visualization.",
                features: ["Anomaly detection", "Pattern recognition", "Real-time processing", "Custom dashboards"],
                gradient: "from-indigo-500/20 to-blue-500/20",
              },
            ].map((feature, i) => (
              <Card
                key={i}
                className="border-border hover:shadow-2xl hover:scale-105 transition-all duration-500 group bg-gradient-to-br from-card to-card/50 hover:from-card/80 hover:to-card/30 relative overflow-hidden"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <CardHeader className="pb-4 relative">
                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                    <feature.icon className="h-7 w-7 text-primary group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-xl mb-3 group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed mb-4">{feature.description}</CardDescription>

                  <div className="space-y-2">
                    {feature.features.map((item, idx) => (
                      <div key={idx} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="relative">
                  <Button
                    variant="ghost"
                    className="p-0 h-auto text-primary hover:text-accent transition-colors duration-300 group-hover:translate-x-2"
                  >
                    Explore Module <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-muted/30 to-secondary/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/geometric-pattern.png')] opacity-5" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Enterprise-Grade Technology Stack</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Built with cutting-edge technologies and frameworks trusted by Fortune 500 companies worldwide.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              { name: "Next.js", category: "Frontend", icon: Globe },
              { name: "FastAPI", category: "Backend", icon: Zap },
              { name: "TensorFlow", category: "AI/ML", icon: Bot },
              { name: "PostgreSQL", category: "Database", icon: Database },
              { name: "Docker", category: "DevOps", icon: Shield },
              { name: "AWS", category: "Cloud", icon: Globe },
              { name: "HuggingFace", category: "AI Models", icon: Bot },
              { name: "FAISS", category: "Vector Search", icon: FileSearch },
              { name: "Scikit-learn", category: "ML", icon: BarChart3 },
              { name: "TailwindCSS", category: "Styling", icon: Sparkles },
              { name: "Prophet", category: "Forecasting", icon: TrendingUp },
              { name: "Tesseract", category: "OCR", icon: FileSearch },
            ].map((tech, i) => (
              <div
                key={i}
                className="text-center group hover:scale-110 transition-all duration-300"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mx-auto mb-3 group-hover:from-primary/20 group-hover:to-accent/20 group-hover:rotate-12 transition-all duration-300 border border-border/50">
                  <tech.icon className="h-8 w-8 text-primary group-hover:text-accent transition-colors duration-300" />
                </div>
                <div className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors duration-300">
                  {tech.name}
                </div>
                <div className="text-xs text-muted-foreground">{tech.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Dashboard Preview */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-10 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">Real-Time Business Intelligence</h2>
              <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Make data-driven decisions with our comprehensive analytics dashboard that provides actionable insights
                at a glance.
              </p>
            </div>

            <div className="relative group">
              <div className="bg-gradient-to-br from-card via-card/90 to-secondary/20 border border-border rounded-2xl p-10 shadow-2xl backdrop-blur-sm hover:shadow-3xl transition-all duration-500 group-hover:scale-[1.02]">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                  {[
                    { value: 47, suffix: "%", label: "Process Efficiency Gain", icon: TrendingUp },
                    { value: 2.3, suffix: "M", label: "Annual Cost Savings", icon: Database, prefix: "$" },
                    { value: 99.9, suffix: "%", label: "Uptime Reliability", icon: Lock },
                  ].map((stat, i) => (
                    <div
                      key={i}
                      className="text-center p-6 bg-background/50 rounded-xl border border-border/50 hover:bg-background/80 hover:scale-105 transition-all duration-300 group"
                    >
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300">
                        <stat.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3">
                        {stat.prefix}
                        <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-base text-muted-foreground font-medium">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="h-80 bg-gradient-to-br from-muted/50 to-secondary/30 rounded-xl flex items-center justify-center border border-border/50 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="text-center relative z-10">
                    <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                      <BarChart3 className="h-10 w-10 text-primary" />
                    </div>
                    <p className="text-lg text-muted-foreground font-medium">Interactive Dashboard Preview</p>
                    <div className="flex justify-center space-x-2 mt-4">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className="w-2 h-2 bg-primary rounded-full animate-pulse"
                          style={{ animationDelay: `${i * 0.2}s` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-background to-secondary/10 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Real Business Impact</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Measurable results that drive growth, efficiency, and competitive advantage across industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                metric: "ROI Increase",
                value: 340,
                suffix: "%",
                description: "Average return on investment within 12 months",
                icon: TrendingUp,
                color: "text-green-500",
              },
              {
                metric: "Time Saved",
                value: 15,
                suffix: " hrs/week",
                description: "Per employee through automation",
                icon: Clock,
                color: "text-blue-500",
              },
              {
                metric: "Cost Reduction",
                value: 45,
                suffix: "%",
                description: "In operational expenses",
                icon: Database,
                color: "text-purple-500",
              },
              {
                metric: "Accuracy Improvement",
                value: 99.2,
                suffix: "%",
                description: "In automated processes",
                icon: CheckCircle,
                color: "text-emerald-500",
              },
            ].map((impact, i) => (
              <Card
                key={i}
                className="text-center border-border hover:shadow-xl hover:scale-105 transition-all duration-300 group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <impact.icon className={`h-6 w-6 ${impact.color}`} />
                  </div>
                  <div className={`text-4xl font-bold ${impact.color} mb-2`}>
                    <AnimatedCounter end={impact.value} suffix={impact.suffix} />
                  </div>
                  <div className="font-semibold text-foreground mb-2">{impact.metric}</div>
                  <div className="text-sm text-muted-foreground">{impact.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Manufacturing Excellence",
                description: "Predictive maintenance, quality control automation, and supply chain optimization",
                benefits: ["40% reduction in downtime", "25% improvement in quality", "30% faster production cycles"],
                icon: Zap,
              },
              {
                title: "Financial Services",
                description: "Fraud detection, risk assessment, and automated compliance reporting",
                benefits: ["99.8% fraud detection accuracy", "60% faster loan processing", "90% compliance automation"],
                icon: Shield,
              },
              {
                title: "Retail & E-commerce",
                description: "Demand forecasting, customer behavior analysis, and inventory optimization",
                benefits: ["35% increase in sales", "50% reduction in stockouts", "20% improvement in margins"],
                icon: Users,
              },
            ].map((useCase, i) => (
              <Card
                key={i}
                className="border-border hover:shadow-xl hover:scale-105 transition-all duration-300 group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                    <useCase.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {useCase.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">{useCase.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {useCase.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 bg-muted/50 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="absolute w-6 h-6 text-primary/10 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Trusted by Industry Leaders</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              See how businesses are transforming their operations with our platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "CTO, TechCorp",
                content:
                  "AutoInsight reduced our manual processing time by 60% and improved our decision-making speed dramatically. The AI insights are incredibly accurate.",
                icon: TrendingUp,
                rating: 5,
              },
              {
                name: "Michael Rodriguez",
                role: "Operations Director, GlobalManufacturing",
                content:
                  "The automation capabilities have transformed our workflow. We're now processing 3x more orders with the same team size.",
                icon: Clock,
                rating: 5,
              },
              {
                name: "Emily Watson",
                role: "CEO, InnovateRetail",
                content:
                  "The predictive analytics helped us identify market trends 3 months ahead of our competitors. ROI was evident within the first quarter.",
                icon: Users,
                rating: 5,
              },
            ].map((testimonial, i) => (
              <Card
                key={i}
                className="border-border hover:shadow-xl hover:scale-105 transition-all duration-300 group relative overflow-hidden"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardContent className="p-6 relative">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-4 w-4 text-primary fill-current animate-pulse"
                        style={{ animationDelay: `${starIndex * 0.1}s` }}
                      />
                    ))}
                  </div>

                  <div className="flex items-center mb-4">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                      <testimonial.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold group-hover:text-primary transition-colors duration-300">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary via-primary to-accent text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent animate-pulse" />
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 animate-fade-in">Ready to Transform Your Business?</h2>
            <p className="text-xl lg:text-2xl mb-10 opacity-90 leading-relaxed animate-fade-in-up">
              Join thousands of companies already using AutoInsight to automate workflows, generate insights, and drive
              growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-10 py-4 h-auto shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 hover:-translate-y-1 group"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-10 py-4 h-auto border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    API
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Integrations
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Press
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Community
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Status
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Security
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Compliance
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 sm:mb-0">
              <div className="h-6 w-6 rounded bg-primary flex items-center justify-center">
                <Bot className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">AutoInsight</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2024 AutoInsight. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <Chatbot />
    </div>
  )
}
