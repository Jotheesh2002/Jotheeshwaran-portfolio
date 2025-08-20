import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink,
  Terminal,
  Play,
  Square,
  Minimize2,
  X,
  ChevronRight,
  User,
  Code,
  Server,
  Cloud,
  Database,
  Monitor,
  Settings,
  Award,
  GraduationCap,
  Briefcase
} from 'lucide-react';

// Terminal Window Component
const TerminalWindow = ({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) => {
  return (
    <div className={`bg-gray-900 border border-gray-700 rounded-lg shadow-2xl ${className}`}>
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 rounded-t-lg border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <div className="text-gray-300 text-sm font-mono">{title}</div>
        <div className="flex items-center space-x-2">
          <Minimize2 size={14} className="text-gray-500" />
          <Square size={14} className="text-gray-500" />
          <X size={14} className="text-gray-500" />
        </div>
      </div>
      <div className="p-4">
        {children}
      </div>
    </div>
  );
};

// Typing Animation Component
const TypingAnimation = ({ text, speed = 50, className = "" }: { text: string; speed?: number; className?: string }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, speed]);

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

// Command Line Component
const CommandLine = ({ command, output, delay = 0 }: { command: string; output?: string; delay?: number }) => {
  const [showCommand, setShowCommand] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowCommand(true), delay);
    const timer2 = setTimeout(() => setShowOutput(true), delay + command.length * 50 + 500);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [command, delay]);

  return (
    <div className="font-mono text-sm">
      <div className="flex items-center text-green-400">
        <span className="text-cyan-400">jotheesh@devops:~$</span>
        <span className="ml-2">
          {showCommand && <TypingAnimation text={command} />}
        </span>
      </div>
      {output && showOutput && (
        <div className="text-gray-300 mt-1 ml-4">
          {output}
        </div>
      )}
    </div>
  );
};

// Floating Matrix Effect
const MatrixRain = () => {
  const chars = "01";
  const [drops, setDrops] = useState<number[]>([]);

  useEffect(() => {
    const canvas = document.getElementById('matrix-canvas') as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops: number[] = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = 1;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff41';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);
    return () => clearInterval(interval);
  }, []);

  return (
    <canvas
      id="matrix-canvas"
      className="fixed inset-0 pointer-events-none opacity-10 z-0"
    />
  );
};

// Navigation Component
const Navigation = () => {
  const [activeSection, setActiveSection] = useState('hero');

  const navItems = [
    { id: 'hero', label: 'whoami', icon: User },
    { id: 'about', label: 'cat about.md', icon: Terminal },
    { id: 'skills', label: 'ls skills/', icon: Code },
    { id: 'experience', label: 'history', icon: Briefcase },
    { id: 'projects', label: 'git log', icon: Server },
    { id: 'education', label: 'cat education.txt', icon: GraduationCap },
    { id: 'contact', label: 'ping contact', icon: Mail }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-green-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-xl font-mono text-green-400">
            <Terminal className="inline mr-2" size={20} />
            root@jotheesh-devops
          </div>
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`font-mono text-sm transition-colors duration-300 flex items-center ${
                    activeSection === item.id
                      ? 'text-green-400'
                      : 'text-gray-400 hover:text-green-400'
                  }`}
                >
                  <Icon size={16} className="mr-2" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <div className="max-w-6xl mx-auto px-4 z-10">
        <TerminalWindow title="~/jotheesh-portfolio/main.sh" className="max-w-4xl mx-auto">
          <div className="space-y-4">
            <CommandLine 
              command="whoami" 
              output="Jotheeshwaran V - Aspiring DevOps & Cloud Engineer"
              delay={0}
            />
            <CommandLine 
              command="cat mission.txt" 
              output="Building scalable, automated, and cloud-native solutions."
              delay={2000}
            />
            <CommandLine 
              command="echo $SKILLS" 
              output="AWS | Docker | Kubernetes | Jenkins | Terraform | Python | Bash"
              delay={4000}
            />
            <CommandLine 
              command="ls -la ~/actions/" 
              delay={6000}
            />
            <div className="ml-4 mt-2 space-y-2 font-mono text-sm">
              <div className="flex flex-wrap gap-4">
                <a
                  href="/Jotheeshwar_DevOps.pdf"
                  download
                  className="inline-flex items-center px-4 py-2 bg-green-500/20 border border-green-500 text-green-400 rounded font-mono hover:bg-green-500/30 transition-all duration-300"
                >
                  <Download className="mr-2" size={16} />
                  ./download-resume.sh
                </a>
                <a
                  href="https://github.com/Jotheesh2002"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-blue-500/20 border border-blue-500 text-blue-400 rounded font-mono hover:bg-blue-500/30 transition-all duration-300"
                >
                  <Github className="mr-2" size={16} />
                  git remote -v
                </a>
                <a
                  href="https://linkedin.com/in/jotheeshwaran-v"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-cyan-500/20 border border-cyan-500 text-cyan-400 rounded font-mono hover:bg-cyan-500/30 transition-all duration-300"
                >
                  <Linkedin className="mr-2" size={16} />
                  curl linkedin.com
                </a>
              </div>
            </div>
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <TerminalWindow title="~/about/profile.md">
          <div className="space-y-4">
            <CommandLine 
              command="cat about.md" 
              delay={0}
            />
            <div className="ml-4 mt-4 space-y-4 font-mono text-sm text-gray-300">
              <div className="border-l-2 border-green-500 pl-4">
                <p className="text-green-400 mb-2"># About Jotheeshwaran V</p>
                <p>
                  Motivated and detail-oriented aspiring DevOps/Cloud Engineer with hands-on experience 
                  in CI/CD pipelines, cloud infrastructure (AWS), and monitoring tools. Passionate about 
                  automation, scalability, and cloud-native practices.
                </p>
              </div>
              <CommandLine 
                command="docker stats --format 'table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}'" 
                delay={2000}
              />
              <div className="ml-4 grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
                  <div className="text-green-400 text-lg font-bold">2+</div>
                  <div className="text-gray-400 text-xs">Years Learning</div>
                </div>
                <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
                  <div className="text-cyan-400 text-lg font-bold">10+</div>
                  <div className="text-gray-400 text-xs">Technologies</div>
                </div>
                <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
                  <div className="text-blue-400 text-lg font-bold">5+</div>
                  <div className="text-gray-400 text-xs">Projects</div>
                </div>
                <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
                  <div className="text-purple-400 text-lg font-bold">3+</div>
                  <div className="text-gray-400 text-xs">Certifications</div>
                </div>
              </div>
            </div>
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
};

// Skills Section
const SkillsSection = () => {
  const skillCategories = [
    {
      title: 'CI/CD & Version Control',
      command: 'ls -la cicd/',
      skills: ['Jenkins', 'Maven', 'Git', 'GitHub'],
      color: 'text-green-400'
    },
    {
      title: 'Cloud Platforms',
      command: 'aws ec2 describe-instances',
      skills: ['AWS EC2', 'AWS S3', 'AWS VPC', 'AWS IAM', 'AWS Lambda'],
      color: 'text-orange-400'
    },
    {
      title: 'Infrastructure as Code',
      command: 'terraform plan',
      skills: ['Terraform', 'Ansible'],
      color: 'text-purple-400'
    },
    {
      title: 'Containerization',
      command: 'kubectl get pods',
      skills: ['Docker', 'Kubernetes', 'Helm'],
      color: 'text-blue-400'
    },
    {
      title: 'Monitoring & Observability',
      command: 'prometheus --config.file=prometheus.yml',
      skills: ['Prometheus', 'Grafana'],
      color: 'text-red-400'
    },
    {
      title: 'Scripting & Tools',
      command: 'python3 --version && bash --version',
      skills: ['Python', 'Bash', 'Linux', 'Jira', 'Networking'],
      color: 'text-cyan-400'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-900/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <TerminalWindow title="~/skills/inventory.sh">
          <div className="space-y-6">
            <CommandLine 
              command="find /usr/local/bin -name '*' -type f | head -20" 
              delay={0}
            />
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              {skillCategories.map((category, index) => (
                <div key={index} className="bg-gray-800/30 rounded border border-gray-700 p-4">
                  <div className="font-mono text-sm space-y-2">
                    <div className="flex items-center text-gray-400">
                      <ChevronRight size={14} className="mr-1" />
                      <span className="text-green-400">root@devops:~$</span>
                      <span className="ml-2">{category.command}</span>
                    </div>
                    <div className={`${category.color} font-semibold`}>
                      # {category.title}
                    </div>
                    <div className="ml-4 space-y-1">
                      {category.skills.map((skill, skillIndex) => (
                        <div key={skillIndex} className="text-gray-300 flex items-center">
                          <span className="text-green-500 mr-2">✓</span>
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
};

// Experience Section
const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <TerminalWindow title="~/experience/work_history.log">
          <div className="space-y-4">
            <CommandLine 
              command="history | grep 'work'" 
              delay={0}
            />
            <div className="ml-4 mt-4 font-mono text-sm">
              <div className="bg-gray-800/50 rounded border border-gray-700 p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-green-400 font-semibold">
                    [2024-06-01 to 2024-12-31] Cloud Engineer Intern
                  </div>
                  <div className="text-cyan-400">Fidility Solutions</div>
                </div>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-start">
                    <span className="text-green-500 mr-2 mt-1">$</span>
                    <span>aws ec2 run-instances --image-id ami-12345 --instance-type t2.micro</span>
                  </div>
                  <div className="ml-4 text-gray-400">
                    → Deployed and managed AWS cloud infrastructure including EC2, VPC, IAM, and S3 services
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-500 mr-2 mt-1">$</span>
                    <span>bash deploy.sh --env production</span>
                  </div>
                  <div className="ml-4 text-gray-400">
                    → Automated deployment processes using AWS CLI and Bash scripting
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-500 mr-2 mt-1">$</span>
                    <span>prometheus --config.file=monitoring.yml</span>
                  </div>
                  <div className="ml-4 text-gray-400">
                    → Implemented monitoring solutions, performance optimization, and incident response procedures
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
};

// Projects Section
const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 bg-gray-900/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <TerminalWindow title="~/projects/capstone-devops/README.md">
          <div className="space-y-4">
            <CommandLine 
              command="git log --oneline --graph" 
              delay={0}
            />
            <div className="ml-4 mt-4 font-mono text-sm">
              <div className="bg-gray-800/50 rounded border border-gray-700 p-6">
                <div className="text-green-400 text-lg font-semibold mb-4">
                  # Capstone DevOps Project
                </div>
                <div className="text-cyan-400 mb-4">
                  ## CI/CD Pipeline with Monitoring & Security
                </div>
                <div className="space-y-3 text-gray-300">
                  <div className="border-l-2 border-blue-500 pl-4">
                    <div className="text-blue-400 font-semibold">Pipeline Architecture:</div>
                    <div className="space-y-1 mt-2">
                      <div>• Jenkins + Maven + SonarQube + Trivy</div>
                      <div>• Dockerized applications deployed to Kubernetes via Helm</div>
                      <div>• Comprehensive monitoring with Prometheus & Grafana dashboards</div>
                      <div>• Automated rollback strategies and notification systems</div>
                    </div>
                  </div>
                  <CommandLine 
                    command="docker build -t myapp:latest . && kubectl apply -f k8s/" 
                    delay={2000}
                  />
                  <div className="flex flex-wrap gap-2 mt-4">
                    {['Jenkins', 'Maven', 'SonarQube', 'Trivy', 'Docker', 'Kubernetes', 'Helm', 'Prometheus', 'Grafana'].map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-700/50 text-green-400 rounded text-xs border border-gray-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
};

// Education Section
const EducationSection = () => {
  return (
    <section id="education" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <TerminalWindow title="~/education/credentials.txt">
          <div className="space-y-4">
            <CommandLine 
              command="cat education.txt && cat certifications.txt" 
              delay={0}
            />
            <div className="ml-4 mt-4 font-mono text-sm space-y-6">
              <div className="bg-gray-800/50 rounded border border-gray-700 p-4">
                <div className="text-green-400 font-semibold mb-3"># Education</div>
                <div className="space-y-3 text-gray-300">
                  <div className="border-l-2 border-cyan-500 pl-4">
                    <div className="text-cyan-400">Master of Computer Applications (MCA)</div>
                    <div className="text-gray-400">SRM Institute of Science and Technology, Chennai</div>
                    <div className="text-green-400">2022 – 2024</div>
                  </div>
                  <div className="border-l-2 border-blue-500 pl-4">
                    <div className="text-blue-400">Bachelor of Science in Computer Science</div>
                    <div className="text-gray-400">Dr. MGR Educational and Research Institute, Chennai</div>
                    <div className="text-green-400">2019 – 2022</div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-800/50 rounded border border-gray-700 p-4">
                <div className="text-green-400 font-semibold mb-3"># Certifications</div>
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center">
                    <Award size={16} className="text-yellow-400 mr-2" />
                    <span>AWS DevOps Certification – Jspider Institute, Bangalore</span>
                  </div>
                  <div className="flex items-center">
                    <Award size={16} className="text-yellow-400 mr-2" />
                    <span>DevOps Fundamentals – Coursera</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-gray-900/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          <TerminalWindow title="~/contact/info.sh">
            <div className="space-y-4">
              <CommandLine 
                command="ping contact.jotheesh.dev" 
                delay={0}
              />
              <div className="ml-4 mt-4 font-mono text-sm space-y-4">
                <div className="space-y-3 text-gray-300">
                  <div className="flex items-center">
                    <Mail className="text-green-400 mr-3" size={16} />
                    <span className="text-gray-400">Email:</span>
                    <a href="mailto:jotheeshwaranv2002@gmail.com" className="text-green-400 ml-2 hover:underline">
                      jotheeshwaranv2002@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Phone className="text-cyan-400 mr-3" size={16} />
                    <span className="text-gray-400">Phone:</span>
                    <a href="tel:+918667782566" className="text-cyan-400 ml-2 hover:underline">
                      +91 8667782566
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Github className="text-purple-400 mr-3" size={16} />
                    <span className="text-gray-400">GitHub:</span>
                    <a 
                      href="https://github.com/Jotheesh2002" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-purple-400 ml-2 hover:underline flex items-center"
                    >
                      github.com/Jotheesh2002
                      <ExternalLink className="ml-1" size={12} />
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Linkedin className="text-blue-400 mr-3" size={16} />
                    <span className="text-gray-400">LinkedIn:</span>
                    <a 
                      href="https://linkedin.com/in/jotheeshwaran-v" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-400 ml-2 hover:underline flex items-center"
                    >
                      linkedin.com/in/jotheeshwaran-v
                      <ExternalLink className="ml-1" size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </TerminalWindow>

          <TerminalWindow title="~/contact/send-message.sh">
            <div className="space-y-4">
              <CommandLine 
                command="nano message.txt" 
                delay={0}
              />
              <form onSubmit={handleSubmit} className="ml-4 mt-4 space-y-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="echo 'Your Name'"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded font-mono text-sm text-green-400 placeholder-gray-500 focus:border-green-400 focus:outline-none"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="echo 'your.email@domain.com'"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded font-mono text-sm text-green-400 placeholder-gray-500 focus:border-green-400 focus:outline-none"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    placeholder="cat > message.txt"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded font-mono text-sm text-green-400 placeholder-gray-500 focus:border-green-400 focus:outline-none resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-green-500/20 border border-green-500 text-green-400 rounded font-mono hover:bg-green-500/30 transition-all duration-300 flex items-center justify-center"
                >
                  <span className="mr-2">./send-message.sh</span>
                  <Play size={16} />
                </button>
              </form>
            </div>
          </TerminalWindow>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-8 border-t border-green-500/30 bg-black/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center font-mono text-sm text-gray-400">
          <p>© 2024 Jotheeshwaran V | Built with React & Terminal Love ❤️</p>
          <p className="mt-2 text-green-400">
            <span className="text-gray-500">root@jotheesh-devops:~$</span> echo "Thanks for visiting!"
          </p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="bg-black text-green-400 min-h-screen font-mono">
      <MatrixRain />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;