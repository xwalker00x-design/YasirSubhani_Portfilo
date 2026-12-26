import { motion } from "framer-motion";
import { usePageTitle } from "../../hooks/usePageTitle";

const AboutPage = () => {
  usePageTitle(
    "About Yasir Subhani | AI Agent Manager & Full-Stack Developer",
    "About Yasir Subhani — AI Agent Manager and full-stack developer in Kolkata. 6+ years in React/Next/TypeScript, Flutter, SaaS, and AI agents for client workflows including RealtorOne.",
    "/about",
  );
  return (
    <div className="w-full min-h-screen bg-primary py-20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 left-20 w-32 h-32 bg-[#d4784a] bg-opacity-10 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1.2, 1, 1.2],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-40 right-20 w-24 h-24 bg-[#c9845c] bg-opacity-10 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-40 left-1/4 w-16 h-16 bg-[#d4784a] bg-opacity-20 rounded-full blur-lg"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Enhanced Header with Floating Animation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          viewport={{ once: true, amount: 0.25 }}
          className="text-center mb-20"
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-block mb-6"
          >
            <div className="w-24 h-24 bg-gradient-to-r from-[#d4784a] to-[#c9845c] rounded-full flex items-center justify-center mx-auto shadow-2xl">
              <span className="text-4xl">👨‍💻</span>
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white font-black md:text-[70px] sm:text-[60px] xs:text-[50px] text-[40px] mb-6 bg-gradient-to-r from-white via-[#d4784a] to-white bg-clip-text text-transparent"
          >
            About Yasir Subhani
          </motion.h1>

          {/* Small QR badge linking to portfolio */}
          <div className="flex justify-center mt-2">
            <a href="https://yasirsubhani.tech" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-secondary border border-gray-700 rounded-lg px-3 py-1 hover:text-white hover:border-[#d4784a] transition-colors">
              <span>Portfolio</span>
              <span className="inline-block w-3 h-3 bg-gradient-to-r from-[#d4784a] to-[#c9845c] rounded-sm" />
            </a>
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="sm:text-[20px] text-[16px] text-secondary uppercase tracking-wider"
          >
            Get to know me better
          </motion.p>
        </motion.div>

        {/* Enhanced Personal Information Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20"
        >
          {/* Left Column - Personal Details with Hover Effects */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            viewport={{ once: true, amount: 0.25 }}
            className="space-y-8"
          >
            <motion.div
              whileHover={{ 
                scale: 1.02,
                // use Tailwind shadow utilities instead of animating boxShadow
              }}
              transition={{ duration: 0.3 }}
              className="bg-black-100 p-8 rounded-2xl border border-gray-800 backdrop-blur-sm relative overflow-hidden group"
            >
              {/* Animated Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#d4784a] via-transparent to-[#c9845c] opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
              
              <h3 className="text-white text-2xl font-bold mb-6 flex items-center">
                <motion.span 
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  className="text-[#d4784a] mr-3 text-2xl"
                >
                  👤
                </motion.span>
                Personal Information
              </h3>
              <div className="space-y-4">
                {[
                  { icon: "📛", label: "Name:", value: "Yasir Subhani" },
                  { icon: "📧", label: "Email:", value: "yasir.subhani123@gmail.com" },
                  { icon: "📱", label: "Phone:", value: "+91 8271819813" },
                  { icon: "📍", label: "Location:", value: "Kolkata, India" },
                  { icon: "🎯", label: "Role:", value: "Full-Stack Developer" }
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="flex items-center space-x-3 group/item"
                  >
                    <motion.span 
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      className="text-[#d4784a] text-lg"
                    >
                      {item.icon}
                    </motion.span>
                    <span className="text-secondary">{item.label}</span>
                    <span className="text-white font-medium group-hover/item:text-[#d4784a] transition-colors duration-300">
                      {item.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Enhanced Education Section */}
            <motion.div
              whileHover={{ 
                scale: 1.02,
                // use Tailwind shadow utilities instead of animating boxShadow
              }}
              transition={{ duration: 0.3 }}
              className="bg-black-100 p-8 rounded-2xl border border-gray-800 backdrop-blur-sm relative overflow-hidden group"
            >
              {/* Animated Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#d4784a] via-transparent to-[#c9845c] opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
              
              <h3 className="text-white text-2xl font-bold mb-6 flex items-center">
                <motion.span 
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  className="text-[#d4784a] mr-3 text-2xl"
                >
                  🎓
                </motion.span>
                Education
              </h3>
              <div className="space-y-6">
                {[
                  {
                    title: "MCA (Master of Computer Applications)",
                    institution: "Amity University",
                    duration: "2024 - Present",
                    location: "India",
                    tags: ["Advanced CS", "Software Engineering", "Research"],
                    isCurrent: true
                  },
                  {
                    title: "BCA (Bachelor of Computer Applications)",
                    institution: "Amity University",
                    duration: "2019 - 2023",
                    location: "India",
                    tags: ["Computer Science", "Programming", "Web Development"],
                    isCurrent: false
                  },
                  {
                    title: "12th (Higher Secondary)",
                    institution: "High School Sabour",
                    duration: "2018",
                    location: "India",
                    tags: ["Science Stream", "Mathematics"],
                    isCurrent: false
                  },
                  {
                    title: "10th (Matriculation)",
                    institution: "Millia Convent English School",
                    duration: "2014 - 2015",
                    location: "India",
                    tags: ["English Medium", "General Studies"],
                    isCurrent: false
                  }
                ].map((edu, index) => (
                  <motion.div
                    key={edu.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                    className="border-l-4 border-[#d4784a] pl-4 group/edu"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-semibold text-lg group-hover/edu:text-[#d4784a] transition-colors duration-300">
                        {edu.title}
                      </h4>
                      {edu.isCurrent && (
                        <motion.span
                          animate={{ 
                            scale: [1, 1.05, 1],
                            // remove unsupported boxShadow animation
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="px-3 py-1 bg-green-500 bg-opacity-20 text-green-400 rounded-full text-xs font-medium border border-green-500"
                        >
                          CURRENT
                        </motion.span>
                      )}
                    </div>
                    <p className="text-secondary group-hover/edu:text-white transition-colors duration-300">
                      {edu.institution}
                    </p>
                    <p className="text-secondary text-sm group-hover/edu:text-white transition-colors duration-300">
                      {edu.duration}
                    </p>
                    <p className="text-secondary text-sm group-hover/edu:text-white transition-colors duration-300">
                      {edu.location}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {edu.tags.map((tag, tagIndex) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: 1.2 + index * 0.1 + tagIndex * 0.05 }}
                          whileHover={{ scale: 1.1, y: -2 }}
                          className="px-3 py-1 bg-[#d4784a] bg-opacity-20 text-[#d4784a] rounded-full text-xs font-medium hover:bg-[#d4784a] hover:text-white transition-all duration-300 cursor-pointer"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Skills & Expertise with Enhanced Animations */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true, amount: 0.25 }}
            className="space-y-8"
          >
            <motion.div
              whileHover={{ 
                scale: 1.02,
                // use Tailwind shadow utilities instead of animating boxShadow
              }}
              transition={{ duration: 0.3 }}
              className="bg-black-100 p-8 rounded-2xl border border-gray-800 backdrop-blur-sm relative overflow-hidden group"
            >
              {/* Animated Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#d4784a] via-transparent to-[#c9845c] opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
              
              <h3 className="text-white text-2xl font-bold mb-6 flex items-center">
                <motion.span 
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="text-[#d4784a] mr-3 text-2xl"
                >
                  🚀
                </motion.span>
                Core Expertise
              </h3>
              <div className="space-y-4">
                {[
                  { icon: "💻", skill: "Full-Stack Development" },
                  { icon: "📱", skill: "Mobile App Development (Flutter/Dart)" },
                  { icon: "🤖", skill: "AI Integration & Automation" },
                  { icon: "☁️", skill: "Cloud & Hosting Solutions (AWS/Hostinger)" },
                  { icon: "🗄️", skill: "Database Design & Optimization" },
                  { icon: "🎨", skill: "UI/UX Design" }
                ].map((item, index) => (
                  <motion.div
                    key={item.skill}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1.0 + index * 0.1 }}
                    className="flex items-center space-x-3 group/skill"
                  >
                    <motion.span 
                      whileHover={{ scale: 1.3, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="text-[#d4784a] text-lg"
                    >
                      {item.icon}
                    </motion.span>
                    <span className="text-white group-hover/skill:text-[#d4784a] transition-colors duration-300">
                      {item.skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              whileHover={{ 
                scale: 1.02,
                // use Tailwind shadow utilities instead of animating boxShadow
              }}
              transition={{ duration: 0.3 }}
              className="bg-black-100 p-8 rounded-2xl border border-gray-800 backdrop-blur-sm relative overflow-hidden group"
            >
              {/* Animated Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#d4784a] via-transparent to-[#c9845c] opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
              
              <h3 className="text-white text-2xl font-bold mb-6 flex items-center">
                <motion.span 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  className="text-[#d4784a] mr-3 text-2xl"
                >
                  🎯
                </motion.span>
                Professional Focus
              </h3>
              <p className="text-secondary leading-relaxed group-hover:text-white transition-colors duration-300">
                I specialize in creating innovative digital solutions that drive business growth. 
                My expertise lies in integrating AI tools, optimizing databases, and building 
                scalable applications that deliver exceptional user experiences.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Enhanced Detailed Description with Parallax Effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          viewport={{ once: true, amount: 0.25 }}
          className="bg-black-100 p-8 rounded-2xl border border-gray-800 mb-20 backdrop-blur-sm relative overflow-hidden group"
        >
          {/* Animated Border */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#d4784a] via-transparent to-[#c9845c] opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
          
          <h3 className="text-white text-2xl font-bold mb-6 flex items-center">
            <motion.span 
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="text-[#d4784a] mr-3 text-2xl"
            >
              📖
            </motion.span>
            My Story
          </h3>
          <div className="space-y-6 text-secondary leading-relaxed">
            {[
              "I build products people can open and use: web apps, Flutter apps, and SaaS. Six years of that, from WordPress and full-stack roles through mobile work, and now AI inside the product.",
              "This year, 2026, has two current jobs. I manage AI agents for client workflows, and I build Pull SaaS for RealtorOne under R.N. Tiger — multi-tenant features, dashboards, and the APIs that keep them running.",
              "Before the freelance shift I was a full-stack developer at WorkSaar (Firmbeginners It Solutions Pvt Ltd) from January 2024 to June 2026. I still study for my MCA at Amity University, started in 2024.",
              "I stay on a build until it is live. Outside that I play guitar and keep the next project smaller and faster than the last one."
            ].map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
                className="group-hover:text-white transition-colors duration-300"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.div>

        {/* Beyond Code Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          viewport={{ once: true, amount: 0.25 }}
          className="text-center mb-12"
        >
          <motion.h3
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-white text-2xl font-bold mb-4"
          >
            Beyond Code
          </motion.h3>
          <motion.p
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-secondary mb-6"
          >
            Explore my other passions and interests outside of development
          </motion.p>
          <motion.button
            whileHover={{ 
              scale: 1.05,
              // remove unsupported boxShadow typing
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/beyond-code'}
            className="group bg-transparent border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105 transform backdrop-blur-sm"
          >
            <span className="flex items-center justify-center gap-2">
              Explore Beyond Code
              <svg className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </span>
          </motion.button>
        </motion.div>

        {/* Resume CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          viewport={{ once: true, amount: 0.25 }}
          className="text-center mt-10"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05,
              // remove unsupported boxShadow typing
            }}
            whileTap={{ scale: 0.95 }}
            onClick={async () => {
              const { loadResumeDataAsync, toPdfOptions } = await import("../../data/resumeStore");
              const { downloadResumePdf } = await import("../../utils/resumePdf");
              const data = await loadResumeDataAsync();
              downloadResumePdf(data.personal, "YasirSubhani-Resume.pdf", toPdfOptions(data));
            }}
            className="bg-gradient-to-r from-[#d4784a] to-[#c9845c] hover:from-[#c9845c] hover:to-[#d4784a] text-white px-10 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg text-lg"
          >
            Download Resume
          </motion.button>
        </motion.div>

        {/* Enhanced Contact CTA with Floating Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
          viewport={{ once: true, amount: 0.25 }}
          className="text-center"
        >
          <motion.h3
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-white text-2xl font-bold mb-4"
          >
            Let's Work Together
          </motion.h3>
          <motion.p
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-secondary mb-6"
          >
            Ready to bring your ideas to life? Let's discuss your project!
          </motion.p>
          <motion.button
            whileHover={{ 
              scale: 1.05,
              // remove unsupported boxShadow typing
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { window.location.href = "/#contact"; }}
            className="bg-gradient-to-r from-[#d4784a] to-[#c9845c] hover:from-[#c9845c] hover:to-[#d4784a] text-white px-10 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg text-lg"
          >
            Get In Touch
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;
