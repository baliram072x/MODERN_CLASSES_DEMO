import { Link } from "react-router-dom";
import { GraduationCap, BookOpen, Users, Trophy, Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold tracking-tight">Modern Classes</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#home" className="transition-colors hover:text-primary">Home</a>
            <a href="#about" className="transition-colors hover:text-primary">About</a>
            <a href="#courses" className="transition-colors hover:text-primary">Courses</a>
            <a href="#contact" className="transition-colors hover:text-primary">Contact</a>
          </nav>
          <div className="flex items-center gap-4">
            <Button asChild variant="default" className="bg-[#F59E0B] hover:bg-[#D97706] text-white rounded-full px-6">
              <Link to={user ? "/dashboard" : "/login"}>
                {user ? "Dashboard" : "Login"}
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="relative py-24 md:py-32 overflow-hidden bg-[#1E293B] text-white">
          <div className="container relative z-10 mx-auto px-4 md:px-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary-foreground mb-6 border border-primary/30">
                ADMISSIONS OPEN 2026
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
                Shape Your Future with <br />
                <span className="text-[#F59E0B]">Modern Classes</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
                Expert coaching for classes 10th, 11th & 12th. Empowering students with quality education, personal mentorship, and a path to success.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-[#F59E0B] hover:bg-[#D97706] text-white gap-2 px-8">
                  Enquire Now <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" className="text-white border-white/20 hover:bg-white/10 px-8">
                  View Courses
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-8 mt-16 border-t border-white/10 pt-12">
                <div className="space-y-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                    <Users className="h-5 w-5 text-[#F59E0B]" />
                    <span className="text-2xl md:text-3xl font-bold">5000+</span>
                  </div>
                  <p className="text-sm text-slate-400">Students</p>
                </div>
                <div className="space-y-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                    <BookOpen className="h-5 w-5 text-[#F59E0B]" />
                    <span className="text-2xl md:text-3xl font-bold">50+</span>
                  </div>
                  <p className="text-sm text-slate-400">Courses</p>
                </div>
                <div className="space-y-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                    <Trophy className="h-5 w-5 text-[#F59E0B]" />
                    <span className="text-2xl md:text-3xl font-bold">95%</span>
                  </div>
                  <p className="text-sm text-slate-400">Success Rate</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="about" className="py-20 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h3 className="text-[#F59E0B] font-bold uppercase tracking-wider text-sm">WHY CHOOSE US</h3>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Education That Makes a Difference</h2>
              <p className="text-slate-600">At Modern Classes, we believe every student has the potential to excel. Our holistic approach combines rigorous academics with personal mentorship.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Focused Learning", icon: CheckCircle2, desc: "Structured curriculum designed to maximize results with regular tests and performance tracking." },
                { title: "Expert Faculty", icon: GraduationCap, desc: "Experienced teachers who simplify complex concepts and mentor students individually." },
                { title: "Personal Attention", icon: Users, desc: "Small batch sizes ensuring every student gets the guidance they deserve." },
                { title: "Proven Results", icon: Trophy, desc: "Consistent top ranks in board exams and competitive entrance tests year after year." }
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="h-12 w-12 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center mb-6">
                    <item.icon className="h-6 w-6 text-[#F59E0B]" />
                  </div>
                  <h4 className="text-xl font-bold mb-3 text-slate-900">{item.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section id="courses" className="py-20">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="max-w-3xl mx-auto mb-16 space-y-4">
              <h3 className="text-[#F59E0B] font-bold uppercase tracking-wider text-sm">OUR PROGRAMS</h3>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Courses We Offer</h2>
              <p className="text-slate-600">Comprehensive programs designed for board excellence and competitive exam success.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Class 10th", badge: "Popular", desc: "Complete board preparation covering all subjects with focus on Science and Mathematics.", tags: ["Mathematics", "Science", "English", "SST"] },
                { title: "Class 11th", badge: "New Batch", desc: "Foundation building for competitive exams alongside board curriculum.", tags: ["Physics", "Chemistry", "Mathematics", "Biology"] },
                { title: "Class 12th", badge: "Flagship", desc: "Intensive board and entrance exam preparation with mock tests and doubt sessions.", tags: ["Physics", "Chemistry", "Maths/Bio", "English"] }
              ].map((course, i) => (
                <div key={i} className="group relative bg-[#1E293B] rounded-2xl overflow-hidden text-white text-left transition-transform hover:-translate-y-1">
                  <div className="p-8 pb-32">
                    <div className="flex justify-between items-start mb-6">
                      <h4 className="text-2xl font-bold">{course.title}</h4>
                      <span className="bg-[#F59E0B] text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">{course.badge}</span>
                    </div>
                    <p className="text-slate-300 text-sm mb-8">{course.desc}</p>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-white p-8 pt-6">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {course.tags.map(tag => (
                        <span key={tag} className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-1 rounded-md">{tag}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> 12 Months</span>
                      <span className="flex items-center gap-1"><Users className="h-3 w-3" /> 100+ Students</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h3 className="text-[#F59E0B] font-bold uppercase tracking-wider text-sm">GET IN TOUCH</h3>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Enquire About Admission</h2>
              <p className="text-slate-600">Fill out the form below and our team will reach out to you within 24 hours.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
              <div className="space-y-8">
                {[
                  { icon: MapPin, title: "Visit Us", content: "123 Education Lane, Knowledge City, Kesnand" },
                  { icon: Phone, title: "Call Us", content: "+91 98765 43210" },
                  { icon: Mail, title: "Email Us", content: "info@modernclasses.com" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="h-10 w-10 rounded-lg bg-[#F59E0B] flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900">{item.title}</h5>
                      <p className="text-slate-600 text-sm">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="Full Name" className="bg-slate-50 border-none h-12" />
                  <Input placeholder="Email Address" className="bg-slate-50 border-none h-12" />
                </div>
                <Input placeholder="Phone Number" className="bg-slate-50 border-none h-12" />
                <Textarea placeholder="Your Message / Enquiry" className="bg-slate-50 border-none min-h-[120px]" />
                <Button className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white h-12 text-base font-bold gap-2">
                  Submit Enquiry <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1E293B] text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-[#F59E0B]" />
              <span className="text-xl font-bold tracking-tight">Modern Classes</span>
            </div>
            <nav className="flex flex-wrap justify-center gap-8 text-sm text-slate-400">
              <a href="#home" className="hover:text-white transition-colors">Home</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#courses" className="hover:text-white transition-colors">Courses</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </nav>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-sm text-slate-500">
            <p>© 2026 Modern Classes. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
