import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  Code2, 
  Database, 
  Cloud, 
  Container, 
  Smartphone,
  Palette,
  Layout,
  GitBranch,
  Server,
  Cpu,
  Terminal,
  Globe,
  Layers,
  Package,
  FileJson,
  Settings,
  Shield,
  Zap,
  Boxes,
  Workflow
} from 'lucide-react';

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { name: 'React', icon: Code2, color: 'from-blue-500 to-cyan-500' },
    { name: 'Next.js', icon: Layout, color: 'from-gray-700 to-gray-900' },
    { name: 'TypeScript', icon: FileJson, color: 'from-blue-600 to-blue-800' },
    { name: 'JavaScript', icon: Zap, color: 'from-yellow-400 to-yellow-600' },
    { name: 'Node.js', icon: Server, color: 'from-green-500 to-green-700' },
    { name: 'Python', icon: Terminal, color: 'from-blue-500 to-yellow-500' },
    { name: 'PostgreSQL', icon: Database, color: 'from-blue-700 to-indigo-700' },
    { name: 'MongoDB', icon: Boxes, color: 'from-green-600 to-emerald-600' },
    { name: 'GraphQL', icon: GitBranch, color: 'from-pink-500 to-purple-600' },
    { name: 'REST APIs', icon: Globe, color: 'from-orange-500 to-red-500' },
    { name: 'Docker', icon: Container, color: 'from-blue-500 to-blue-700' },
    { name: 'Kubernetes', icon: Workflow, color: 'from-blue-600 to-indigo-600' },
    { name: 'AWS', icon: Cloud, color: 'from-orange-400 to-orange-600' },
    { name: 'Azure', icon: Cloud, color: 'from-blue-500 to-blue-600' },
    { name: 'Tailwind CSS', icon: Palette, color: 'from-cyan-400 to-blue-500' },
    { name: 'Vue.js', icon: Layers, color: 'from-green-500 to-teal-500' },
    { name: 'Redis', icon: Package, color: 'from-red-600 to-red-700' },
    { name: 'CI/CD', icon: Settings, color: 'from-purple-500 to-indigo-600' },
    { name: 'React Native', icon: Smartphone, color: 'from-blue-400 to-purple-500' },
    { name: 'Terraform', icon: Shield, color: 'from-purple-600 to-purple-800' },
  ];

  return (
    <section id="skills" ref={ref} className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit built over years of hands-on experience
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ 
                delay: index * 0.05,
                duration: 0.5,
                ease: "easeOut"
              }}
              whileHover={{ 
                scale: 1.08, 
                y: -8,
                transition: { duration: 0.2 }
              }}
              className="group relative"
            >
              {/* Glow Effect on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`} />
              
              {/* Card */}
              <div className="relative bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col items-center justify-center gap-3">
                {/* Icon Container */}
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                  className={`w-14 h-14 bg-gradient-to-br ${skill.color} rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}
                >
                  <skill.icon className="text-white" size={28} strokeWidth={2.5} />
                </motion.div>

                {/* Skill Name */}
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white text-center">
                  {skill.name}
                </h3>

                {/* Decorative Line */}
                <motion.div
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  className={`h-0.5 bg-gradient-to-r ${skill.color} rounded-full`}
                />
              </div>

              {/* Corner Accent */}
              <div className={`absolute top-2 right-2 w-2 h-2 bg-gradient-to-br ${skill.color} rounded-full opacity-0 group-hover:opacity-100 transition-opacity`} />
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Continuously learning and adapting to new technologies. Always exploring innovative solutions to solve complex problems efficiently.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
