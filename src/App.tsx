import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, Phone, Github, Linkedin, ExternalLink, Code, Database, Server, Globe, Trophy, Download, Star, MapPin, Calendar, Award, Terminal, Braces, FileCode, Cpu, Monitor } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const skills = [
    { name: 'Java', icon: '☕', color: 'text-blue-600' },
    { name: 'JavaScript', icon: '🟨', color: 'text-yellow-600' },
    { name: 'HTML', icon: '🌐', color: 'text-orange-600' },
    { name: 'CSS', icon: '🎨', color: 'text-blue-500' },
    { name: 'Tailwind', icon: '💨', color: 'text-cyan-600' },
    { name: 'Node.js', icon: '🟢', color: 'text-green-600' },
    { name: 'Express', icon: '⚡', color: 'text-gray-700' },
    { name: 'MongoDB', icon: '🍃', color: 'text-green-700' },
    { name: 'SQL', icon: '🗄️', color: 'text-blue-700' },
    { name: 'React', icon: '⚛️', color: 'text-blue-600' },
    { name: 'Git', icon: '📝', color: 'text-red-600' },
    { name: 'VS Code', icon: '💻', color: 'text-blue-800' }
  ];

  const projects = [
    {
      title: 'Crypto Marketplace',
      description: 'A comprehensive cryptocurrency trading platform with real-time price tracking, portfolio management, and secure transaction processing.',
      technologies: ['Node.js', 'Express', 'MongoDB', 'JavaScript', 'Tailwind CSS'],
      features: ['Real-time price updates', 'Secure wallet integration', 'Portfolio tracking', 'Trading interface'],
      category: 'Web Application',
      liveUrl: 'https://gentle-dieffenbachia-e6ad65.netlify.app/',
      githubUrl: 'https://github.com/shivajadoun/Crypto_project',
      gradient: 'from-blue-600 to-indigo-700',
      color: 'blue'
    },
    {
      title: 'Car Price Prediction',
      description: 'Machine learning-powered application that predicts car prices based on various parameters like make, model, year, and condition.',
      technologies: ['Java', 'SQL', 'JavaScript', 'HTML/CSS'],
      features: ['ML price prediction', 'Car database', 'Price comparison', 'Market analysis'],
      category: 'Data Science',
      liveUrl: null,
      githubUrl: 'https://github.com/shivajadoun/CarPrice-Pridiction',
      gradient: 'from-emerald-600 to-teal-700',
      color: 'emerald'
    },
    {
      title: 'Pet Adoption Application',
      description: 'A platform connecting pet shelters with potential adopters, featuring detailed pet profiles and adoption management system.',
      technologies: ['Node.js', 'Express', 'MongoDB', 'JavaScript', 'Tailwind CSS'],
      features: ['Pet profiles', 'Adoption tracking', 'Shelter management', 'User matching'],
      category: 'Social Impact',
      liveUrl: null,
      githubUrl: null,
      gradient: 'from-purple-600 to-violet-700',
      color: 'purple'
    }
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Get form values
    const name = (document.getElementById('senderName') as HTMLInputElement)?.value || '';
    const email = (document.getElementById('senderEmail') as HTMLInputElement)?.value || '';
    const message = (document.getElementById('messageContent') as HTMLTextAreaElement)?.value || '';
    
    // Create email subject and body
    const subject = `Portfolio Contact: Message from ${name}`;
    const body = `Hello Shiva,

I'm reaching out through your portfolio website.

Name: ${name}
Email: ${email}

Message:
${message}

Best regards,
${name}`;
    
    // Create mailto link
    const mailtoLink = `mailto:shivajadoun7452@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open email client
    window.location.href = mailtoLink;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 text-gray-900 overflow-x-hidden">
      {/* Subtle Background Pattern */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-gray-100"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl"></div>
        <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-purple-100/30 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-xl z-50 border-b border-gray-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Code className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Shiva Jadoun
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 capitalize font-medium ${
                    activeSection === item
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200">
              <div className="px-4 py-4 space-y-2">
                {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 capitalize font-medium"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 min-h-screen flex items-center relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left side - Content */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-5xl lg:text-7xl font-bold">
                    <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      Shiva Jadoun
                    </span>
                  </h1>
                  <h2 className="text-2xl lg:text-3xl text-gray-700 font-light">
                    Full-Stack Developer
                  </h2>
                  <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
                    Passionate about creating innovative web applications with modern technologies. 
                    Specializing in Java, JavaScript, and full-stack development.
                  </p>
                </div>

                {/* Professional Code Element */}
                <div className="bg-gray-900 border border-gray-200 rounded-lg p-6 font-mono text-sm shadow-lg">
                  <div className="text-green-400">
                    <span className="text-gray-500">const</span> developer = {`{`}<br/>
                    &nbsp;&nbsp;name: <span className="text-blue-400">"Shiva Jadoun"</span>,<br/>
                    &nbsp;&nbsp;role: <span className="text-blue-400">"Full-Stack Developer"</span>,<br/>
                    &nbsp;&nbsp;skills: [<span className="text-blue-400">"Java"</span>, <span className="text-blue-400">"JavaScript"</span>, <span className="text-blue-400">"Node.js"</span>]<br/>
                    {`}`};
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => scrollToSection('projects')}
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 flex items-center shadow-lg hover:shadow-xl transform hover:scale-105 font-medium"
                  >
                    <Code className="w-5 h-5 mr-2" />
                    View Projects
                  </button>
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center font-medium"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Contact Me
                  </button>
                </div>

                {/* Professional Social Links */}
                <div className="flex space-x-4">
                  <a
                    href="https://github.com/shivajadoun"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-900 hover:text-gray-900 transition-all duration-300 shadow-sm font-medium"
                  >
                    <Github className="w-5 h-5 mr-2" />
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/shiva-jadoun-1b73a429b/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-2 bg-blue-600 border-2 border-blue-600 text-white rounded-lg hover:bg-blue-700 hover:border-blue-700 transition-all duration-300 shadow-sm font-medium"
                  >
                    <Linkedin className="w-5 h-5 mr-2" />
                    LinkedIn
                  </a>
                  <a
                    href="https://leetcode.com/u/shivajadoun7452/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-2 bg-orange-500 border-2 border-orange-500 text-white rounded-lg hover:bg-orange-600 hover:border-orange-600 transition-all duration-300 shadow-sm font-medium"
                  >
                    <Trophy className="w-5 h-5 mr-2" />
                    LeetCode
                  </a>
                </div>
              </div>

              {/* Right side - Professional Profile */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <div className="w-80 h-80 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl border-4 border-white shadow-2xl flex items-center justify-center overflow-hidden">
                    <img 
                      src="/image/shiva.jpg" 
                      alt="Shiva Jadoun" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Professional floating elements */}
                  <div className="absolute -top-4 -right-4 bg-white border-2 border-blue-200 rounded-lg px-3 py-2 text-sm text-blue-700 font-mono shadow-lg">
                    {"{ coding: true }"}
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-white border-2 border-indigo-200 rounded-lg px-3 py-2 text-sm text-indigo-700 font-mono shadow-lg">
                    npm run dev
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              About Me
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Who I Am</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  I'm a passionate Full-Stack Developer with a strong foundation in both frontend and backend technologies. 
                  I love creating innovative web applications that solve real-world problems.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  My journey in programming started with Java, and I've since expanded my skills to include modern web technologies 
                  like JavaScript, Node.js, React, and various databases.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">What I Do</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Globe className="w-5 h-5 text-blue-600 mr-3" />
                    <span className="text-gray-700 font-medium">Full-Stack Web Development</span>
                  </div>
                  <div className="flex items-center">
                    <Database className="w-5 h-5 text-indigo-600 mr-3" />
                    <span className="text-gray-700 font-medium">Database Design & Management</span>
                  </div>
                  <div className="flex items-center">
                    <Server className="w-5 h-5 text-purple-600 mr-3" />
                    <span className="text-gray-700 font-medium">Backend API Development</span>
                  </div>
                  <div className="flex items-center">
                    <Monitor className="w-5 h-5 text-emerald-600 mr-3" />
                    <span className="text-gray-700 font-medium">Responsive UI/UX Design</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-blue-600 mr-4" />
                  <div>
                    <p className="text-gray-600 text-sm">Email</p>
                    <p className="text-gray-900 font-medium">shivajadoun7452@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-indigo-600 mr-4" />
                  <div>
                    <p className="text-gray-600 text-sm">Phone</p>
                    <p className="text-gray-900 font-medium">+91 7452049760</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-purple-600 mr-4" />
                  <div>
                    <p className="text-gray-600 text-sm">Location</p>
                    <p className="text-gray-900 font-medium">India</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-gray-700 text-center italic font-medium">
                  "Clean code, creative solutions, continuous learning"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              Skills & Technologies
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-4"></div>
            <p className="text-gray-600">Technologies I work with</p>
          </div>

          {/* Professional Skills Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group hover:scale-105">
                <div className="text-center">
                  <div className={`text-4xl mb-3 ${skill.color} group-hover:scale-110 transition-transform`}>
                    {skill.icon}
                  </div>
                  <h4 className="font-semibold text-gray-900 text-sm">{skill.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              Featured Projects
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-4"></div>
            <p className="text-gray-600">Some applications I've built that solve real-world problems</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-blue-300 hover:shadow-xl transition-all duration-300 group hover:scale-105 cursor-pointer" onClick={() => setSelectedProject(selectedProject === index ? null : index)}>
                {/* Project Header */}
                <div className="relative h-48 overflow-hidden">
                  <div className={`w-full h-full bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                    <Code className="w-16 h-16 text-white/80" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 bg-white/90 text-${project.color}-600 text-xs rounded-full font-medium shadow-sm`}>
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`text-xl font-bold text-gray-900 group-hover:text-${project.color}-600 transition-colors`}>
                      {project.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className={`text-${project.color}-600 font-semibold mb-2 text-sm flex items-center`}>
                      <Star className="w-4 h-4 mr-1 text-yellow-500" />
                      Features:
                    </h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className={`text-gray-600 text-xs flex items-center`}>
                          <span className={`text-${project.color}-500 mr-2`}>&gt;</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className={`text-${project.color}-600 font-semibold mb-2 text-sm`}>Tech Stack:</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className={`px-2 py-1 bg-${project.color}-100 text-${project.color}-700 text-xs rounded font-medium`}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {selectedProject === index && (
                    <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <h4 className={`text-${project.color}-600 font-semibold mb-2 text-sm`}>Project Details:</h4>
                      <p className="text-gray-600 text-xs leading-relaxed mb-3">
                        This project showcases modern web development practices with a focus on user experience and performance optimization.
                      </p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className={`text-${project.color}-600`}>
                          <span className="text-gray-600">Status:</span> Completed
                        </div>
                        <div className={`text-${project.color}-600`}>
                          <span className="text-gray-600">Year:</span> 2024
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 flex items-center justify-center px-3 py-2 bg-gradient-to-r ${project.gradient} text-white rounded-lg text-sm hover:scale-105 transition-all duration-300 font-medium shadow-sm`}
                      >
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 flex items-center justify-center px-3 py-2 bg-white border-2 border-${project.color}-600 text-${project.color}-600 rounded-lg text-sm hover:bg-${project.color}-600 hover:text-white transition-all duration-300 font-medium`}
                      >
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </a>
                    )}
                    {!project.liveUrl && !project.githubUrl && (
                      <button className={`w-full flex items-center justify-center px-3 py-2 bg-${project.color}-100 border-2 border-${project.color}-600 text-${project.color}-600 rounded-lg text-sm hover:bg-${project.color}-600 hover:text-white transition-all duration-300 font-medium`}>
                        <Code className="w-4 h-4 mr-1" />
                        View Details
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              Get In Touch
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-4"></div>
            <p className="text-gray-600">Ready to collaborate? Let's build something amazing together</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Email</p>
                    <p className="text-gray-900 font-semibold">shivajadoun7452@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mr-4">
                    <Phone className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Phone</p>
                    <p className="text-gray-900 font-semibold">+91 7452049760</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                    <MapPin className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Location</p>
                    <p className="text-gray-900 font-semibold">India</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="text-gray-900 font-semibold mb-4">Follow Me</h4>
                <div className="flex space-x-4">
                  <a
                    href="https://github.com/shivajadoun"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-900 hover:text-white transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/shiva-jadoun-1b73a429b/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="https://leetcode.com/u/shivajadoun7452/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors"
                  >
                    <Trophy className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Message</h3>
              <form className="space-y-6" id="contactForm">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">Name</label>
                  <input
                    id="senderName"
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">Email</label>
                  <input
                    id="senderEmail"
                    type="email"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                    placeholder="your.email@domain.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="messageContent"
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
                <button
                  onClick={handleSendMessage}
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-105 font-medium"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-gray-900 mb-2 flex items-center justify-center font-medium">
            <Code className="w-5 h-5 mr-2 text-blue-600" />
            Shiva Jadoun
          </div>
          <p className="text-gray-600 text-sm">
            © 2025 Shiva Jadoun | Built with React & Tailwind CSS | Made with ❤️
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;