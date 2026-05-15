import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      company: 'Tech Innovations Inc.',
      role: 'Senior Software Engineer',
      duration: '2022 - Present',
      achievements: [
        'Led a team of 5 engineers in developing a microservices architecture',
        'Improved application performance by 40% through code optimization',
        'Implemented CI/CD pipelines reducing deployment time by 60%',
        'Mentored junior developers and conducted technical interviews',
      ],
    },
    {
      company: 'Digital Solutions Corp.',
      role: 'Full Stack Developer',
      duration: '2020 - 2022',
      achievements: [
        'Built scalable web applications serving 100K+ daily active users',
        'Designed and implemented RESTful APIs with comprehensive documentation',
        'Integrated third-party services including payment gateways and analytics',
        'Reduced bug reports by 35% through comprehensive testing strategies',
      ],
    },
    {
      company: 'StartUp Ventures',
      role: 'Software Developer',
      duration: '2018 - 2020',
      achievements: [
        'Developed responsive web applications using React and Node.js',
        'Collaborated with designers to implement pixel-perfect UI components',
        'Optimized database queries reducing load times by 50%',
        'Participated in agile development and sprint planning',
      ],
    },
    {
      company: 'CodeCraft Studios',
      role: 'Junior Developer',
      duration: '2016 - 2018',
      achievements: [
        'Contributed to multiple client projects using modern web technologies',
        'Fixed bugs and implemented new features based on client feedback',
        'Learned best practices in software development and version control',
        'Assisted in code reviews and documentation efforts',
      ],
    },
  ];

  return (
    <section id="experience" ref={ref} className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            My professional journey and key accomplishments
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-600 to-purple-600" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-gray-50 dark:border-gray-800" />

                {/* Content Card */}
                <div className="md:w-1/2">
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all"
                  >
                    {/* Header */}
                    <div className="mb-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {exp.role}
                        </h3>
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 p-2 rounded-lg"
                        >
                          <Briefcase className="text-blue-600 dark:text-blue-400" size={20} />
                        </motion.div>
                      </div>
                      <p className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {exp.company}
                      </p>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mt-2">
                        <Calendar size={16} />
                        <span className="text-sm">{exp.duration}</span>
                      </div>
                    </div>

                    {/* Achievements */}
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: index * 0.2 + i * 0.1 }}
                          className="flex items-start gap-2 text-gray-600 dark:text-gray-400"
                        >
                          <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                          <span className="text-sm">{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Spacer for timeline alignment */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
