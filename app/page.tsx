"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import emailjs from "@emailjs/browser";


export default function Home() {
const [statusPopup, setStatusPopup] = useState(false); // email status popup
const [statusMessage, setStatusMessage] = useState("");


const [formData, setFormData] = useState({
  name: "",
  email: "",
  message: "",
});

const [loading, setLoading] = useState(false);

const [showChat, setShowChat] = useState(false);
const [currentMsgIndex, setCurrentMsgIndex] = useState(0);
const [isTyping, setIsTyping] = useState(false);

const messages = [
  "👋 Hello Mate!",
  "I'm Danish's assistant 🤖",
  "Explore my projects 🚀",
  "Or drop a message below 💬",
];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);

  emailjs.send(
        "service_ui4ow5l",
        "template_uba8myv",
        {
          name: formData.name,
          email: formData.email,
          title: formData.message,
        },
        "vQryKbf2ZKEYrrgW-"
      )
    .then(() => {
      setLoading(false);
      setFormData({ name: "", email: "", message: "" });

      setStatusMessage("✅ Message sent successfully! He’ll get back to you soon.");
      setStatusPopup(true); // ✅ CORRECT
    })
    .catch((error) => {
      setLoading(false);
      console.log(error);

      setStatusMessage("❌ Failed to send message. Try again.");
      setStatusPopup(true); // ✅
    });
    };

  const projects = [
    {
      title: "NexGen Waste Classifier",
      desc: "Waste Classifier using CLIP + OpenCV – Real-time object detection and waste categorization with voice output.",
      tech: ["Python", "ML", "Pandas","OpenCV"],
      github: "https://github.com/Thunder11455/NexGen-Waste-Classifier",
      
    },
    {
      title: "Portfolio Website",
      desc: "Modern animated portfolio using Next.js + Framer Motion.",
      tech: ["Next.js", "Tailwind", "Framer Motion"],
      github: "#",
      
    },
    {
      title: "Data Dashboard",
      desc: "Analytics dashboard with charts and real-time insights.",
      tech: ["React", "Chart.js", "API"],
      github: "#",
      
    },
  ];
  
  
  {/* HII I"M PART */}
  const words = [
    "Danish Nawaz",
    "an MCA Graduate",
    "a Tech Enthusiast",
    "a Fresher",
    "an MCA Graduate",
    "Open for Work"
  ];

        const [index, setIndex] = useState(0);
        const [subIndex, setSubIndex] = useState(0);
        const [deleting, setDeleting] = useState(false);
        const [text, setText] = useState("");

        useEffect(() => {
          const currentWord = words[index];

          const timeout = setTimeout(() => {
            if (!deleting) {
              setText(currentWord.substring(0, subIndex + 1));
              setSubIndex((prev) => prev + 1);

              if (subIndex + 1 === currentWord.length) {
                setTimeout(() => setDeleting(true), 1000);
              }
            } else {
              setText(currentWord.substring(0, subIndex - 1));
              setSubIndex((prev) => prev - 1);

              if (subIndex === 0) {
                setDeleting(false);
                setIndex((prev) => (prev + 1) % words.length);
              }
            }
          }, deleting ? 60 : 120);

          return () => clearTimeout(timeout);
        }, [subIndex, deleting, index]);

  return (
    <main className="relative min-h-screen bg-[#0a0a0a] text-white overflow-hidden font-sans">

      {/* 🌌 BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-purple-900/20" />
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,white_1px,transparent_6px)] [background-size:40px_40px]" />

      {/* 👤 AVATAR (RIGHT SIDE) */}
      <motion.div
        className="fixed bottom-6 right-6 z-50 flex flex-col items-center cursor-pointer"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={() => {
              setShowChat(true);
              setCurrentMsgIndex(0);

              let i = 0;

              const runChat = () => {
                setIsTyping(true);

                setTimeout(() => {
                  setIsTyping(false);

                  setTimeout(() => {
                    i++;
                    if (i < messages.length) {
                      setCurrentMsgIndex(i);
                      runChat();
                    } else {
                      setTimeout(() => setShowChat(false), 2000);
                    }
                  }, 1500); // wait after message
                }, 1200); // typing duration
              };

              runChat();
            }}>
          
        <motion.img
          src="/character.svg"
          alt="avatar"
          className="w-20 drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          whileHover={{ scale: 1.15 }}
        />
        <span className="text-xs mt-1 bg-white/10 px-2 py-1 rounded backdrop-blur">
      
        </span>
      </motion.div>

      {/* 🚀 HERO */}
      <section className="flex flex-col items-center justify-center text-center h-screen px-6 relative z-10">
         {/* 👤 PROFILE IMAGE */}
          <motion.img
          src="/profile.png"
          alt="Danish Nawaz"
          className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white/10 shadow-xl mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        />

         {/* 👋 NAME */}
          <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl font-bold text-center"
            >
              Hi, I'm{" "}
              <motion.span
                className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent inline-block"
              >
                {text}
                <span className="animate-pulse">|</span>
              </motion.span>
            </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 mt-4 text-lg"
        >
          MCA Graduate • Fresher • Tech Enthusiast
        </motion.p>

        <motion.div
          className="flex gap-4 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          <a href="/resume.pdf" download>
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition">
              Download My Resume
            </button>
          </a>

        </motion.div>
      </section>

      {/* 👨‍💻 ABOUT ME */}
      <section className="relative z-10 px-6 py-20 max-w-5xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold mb-6">

          About <span className="text-purple-400">Me</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 text-lg leading-relaxed">

          <Typewriter
            words={[
              "I am an MCA graduate passionate about Software Development and Data Analytics.",
              "I build intelligent systems using Machine Learning and Computer Vision.",
              "I love creating real-time applications that solve real-world problems.",
              "Currently exploring AI, Web Development, and scalable systems." ]}

                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={60}
                deleteSpeed={40}
                delaySpeed={1400}
          />
        </motion.p>

      </section>

      {/* 💼 PROJECTS */}
      <section className="relative z-10 px-6 py-20 max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          My <span className="text-blue-400">Projects</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 30px rgba(59,130,246,0.4)",
              }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg"
            >
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>

              <p className="text-gray-400 text-sm mb-4">{project.desc}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 bg-white/10 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 text-sm">
                <a href={project.github} className="text-blue-400 hover:underline">
                  GitHub →
                </a>
                 
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🎓 EDUCATION */}
      <section className="relative z-10 px-6 py-20 max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12">

          My <span className="text-blue-400">Education</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Post Graduation */}
          <motion.div
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 25px rgba(139,92,246,0.4)"
            }}
            className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-lg">
            <h3 className="font-semibold text-lg mb-2 text-purple-400">Post Graduation</h3>
            <p className="text-sm text-gray-300">MCA (Master of Computer Applications)</p>
            <p className="text-sm text-gray-400">Surana College (Bangalore University )</p> {/* 👈 ADD THIS */}
            <p className="text-sm text-gray-400 mt-2">Marks: 82 %</p>

            
          </motion.div>

          {/* Graduation */}
          <motion.div
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 25px rgba(139,92,246,0.4)"
            }}
            className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-lg">
            <h3 className="font-semibold text-lg mb-2 text-blue-400">Graduation</h3>
            <p className="text-sm text-gray-300">Bachelor of Science</p>
            <p className="text-sm text-gray-400">Deen Dayal Upadhyaya College (University of Delhi )</p> {/* 👈 ADD THIS */}
            <p className="text-sm text-gray-400 mt-2">Marks: 79 %</p>
          </motion.div>

          {/* Intermediate */}
          <motion.div
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 25px rgba(139,92,246,0.4)"
            }}
            className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-lg">
            <h3 className="font-semibold text-lg mb-2 text-green-400">Intermediate</h3>
            <p className="text-sm text-gray-300">Science (PCMB)</p>
            <p className="text-sm text-gray-400">TATA DAV School Jamadoba</p> {/* 👈 ADD THIS */}
            <p className="text-sm text-gray-400 mt-2">Marks: 70 %</p>
          </motion.div>

          {/* Matriculation */}
          <motion.div
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 25px rgba(139,92,246,0.4)"
            }}
            className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-lg">
            <h3 className="font-semibold text-lg mb-2 text-yellow-400">Matriculation</h3>
            <p className="text-sm text-gray-300">CBSE Board</p>
            <p className="text-sm text-gray-400">TATA DAV School Jamadoba</p> {/* 👈 ADD THIS */}
            <p className="text-sm text-gray-400 mt-2">Marks:74 %</p>
          </motion.div>

        </div>
      </section>

      {/* 🌐 SOCIAL ICONS (FIXED + VISIBLE + COLORED) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-4 bg-white/5 backdrop-blur-md px-5 py-3 rounded-full border border-white/10 z-50">

        {/* GitHub */}
        <a href="https://github.com/Thunder11455" target="_blank" rel="noreferrer"
          className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 .5C5.7.5.5 5.8.5 12.3c0 5.2 3.4 9.6 8.1 11.1.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.5-4-1.5-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.3 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2 1-.3 2-.4 3-.4s2 .1 3 .4c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.9 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.3v3.3c0 .3.2.7.8.6C21.6 21.9 25 17.5 25 12.3 25 5.8 19.8.5 12 .5z"/>
          </svg>
        </a>

        {/* LinkedIn */}
        <a href="https://linkedin.com/in/danish-nawaz-00424b255" target="_blank" rel="noreferrer"
          className="p-2 rounded-full bg-[#0A66C2] hover:scale-110 transition">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.33V9h3.42v1.56h.05c.48-.9 1.66-1.86 3.42-1.86 3.66 0 4.33 2.41 4.33 5.54v6.21zM5.34 7.43a2.07 2.07 0 11.01-4.14 2.07 2.07 0 01-.01 4.14zM7.12 20.45H3.56V9h3.56v11.45z"/>
          </svg>
        </a>

        {/* Twitter */}
        <a href="https://x.com/Danish5465" target="_blank" rel="noreferrer"
          className="p-2 rounded-full bg-black hover:bg-gray-900 hover:scale-110 transition shadow-lg shadow-white/10">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18.9 2H21l-6.6 7.6L22 22h-6.8l-5.3-6.7L4 22H1.8l7-8.1L2 2h6.9l4.8 6.1L18.9 2zm-1.2 18h1.9L6.2 3.9H4.2L17.7 20z"/>
          </svg>
        </a>

        {/* Instagram */}
        <a href="https://instagram.com/_.knownasdanish" target="_blank" rel=" noreferrer"
          className="p-2 rounded-full bg-gradient-to-tr from-pink-500 to-yellow-500 hover:scale-110 transition">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2a3 3 0 110 6 3 3 0 010-6zM12 7a5 5 0 110 10 5 5 0 010-10z"/>
          </svg>
        </a>

      </div>


      {/* 📬 CONTACT */}
      <section className="relative z-10 px-6 py-20 max-w-5xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold mb-12"
        >
          Contact <span className="text-purple-400">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">

          {/* Email */}
          <motion.div
          
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 25px rgba(139,92,246,0.4)"
            }}
            className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-lg"
          >
            <h3 className="text-lg font-semibold mb-2 text-blue-400">Email</h3>
            <a
              href="mailto:danishnawaz9442@gmail.com"
              className="text-gray-300 text-sm hover:text-white break-all"
            >
              danishnawaz9442@gmail.com
            </a>
          </motion.div>
          <form
                onSubmit={sendEmail}
                className="space-y-4 bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-lg"
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded bg-black/40 border border-white/20 text-sm"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded bg-black/40 border border-white/20 text-sm"
                />

                <textarea
                  name="message"
                  rows={4}
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded bg-black/40 border border-white/20 text-sm"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition"
                >
                  {loading ? "Sending..." : "Send Message 🚀"}
                </button>
          </form>

          {/* Phone */}
          <motion.div
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 25px rgba(59,130,246,0.4)"
            }}
            className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-lg"
          >
            <h3 className="text-lg font-semibold mb-2 text-green-400">Phone</h3>
            <a
              href="tel:+917061225154"
              className="text-gray-300 text-sm hover:text-white"
            >
              +91 7061225154 
            </a>
          </motion.div>

          {/* Location */}
          <div className="col-span-full flex justify-center">
            <motion.div
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 25px rgba(236,72,153,0.4)"
              }}
              className="p-6 max-w-[300px] rounded-xl bg-white/5 border border-white/10 backdrop-blur-lg"
            >
              <h3 className="text-lg font-semibold mb-2 text-pink-400 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Current Location
              </h3>

              <a
                href="https://www.google.com/maps?q=Bengaluru, Karnataka, India"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 text-sm hover:text-white underline"
              >
                Bengaluru, Karnataka, India 📍
              </a>
            </motion.div>
          </div>

        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-10"
        >
          <a href="mailto:danishnawaz9442@gmail.com">
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition">
              Let's Work Together 🚀
            </button>
          </a>
        </motion.div>

      </section>

      {/* 💬 POPUP */}

      {/* 💬 WHATSAPP FLOAT BUTTON */}
      <a
          href="https://wa.me/917061225154" target="_blank" rel="noopener noreferrer"
          className="fixed bottom-42 right-10 z-50 group" >

          <div className="bg-green-500 p-4 rounded-full shadow-lg transition-all duration-300 ease-in-out
                          group-hover:scale-125 group-hover:shadow-[0_0_25px_rgba(34,197,94,0.8)]">
            
            <MessageCircle className="w-6 h-6 text-white" />
          </div>

          {/* Tooltip */}
          <span className="absolute right-14 top-1/2 -translate-y-1/2 
                          bg-black/80 text-white text-xs px-3 py-1 rounded opacity-0 
                          group-hover:opacity-100 transition duration-300 whitespace-nowrap">
            Chat on WhatsApp
          </span>
        </a>
      
      {statusPopup && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur flex items-center justify-center z-50">
          <div className="bg-white/10 border border-white/20 text-white p-6 rounded-xl w-[320px] text-center">
            <h3 className="font-semibold mb-3 text-lg">Notification</h3>

            <p className="text-sm text-gray-300">{statusMessage}</p>

            <button
              onClick={() => setStatusPopup(false)}
              className="mt-4 px-4 py-2 bg-blue-500 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {/* 💬 AVATAR POP MESSAGE */}
      {showChat && (
            <div className="fixed bottom-28 right-6 z-50 max-w-[260px]">

              <div className="relative bg-white/10 backdrop-blur-md text-white px-4 py-3 rounded-2xl border border-white/20 shadow-xl">

                {isTyping ? (
                  // Typing dots
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-white rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-white rounded-full animate-bounce delay-100"></span>
                    <span className="w-2 h-2 bg-white rounded-full animate-bounce delay-200"></span>
                  </div>
                ) : (
                  // Typewriter text
                  <Typewriter
                    key={currentMsgIndex}
                    words={[messages[currentMsgIndex]]}
                    typeSpeed={40}
                    deleteSpeed={0}
                    cursor
                    cursorStyle="|"
                  />
                )}

                {/* Chat tail */}
                <div className="absolute bottom-[-6px] right-4 w-3 h-3 bg-white/10 rotate-45 border-r border-b border-white/20"></div>
              </div>

            </div>
          )}

    </main>
  );
}