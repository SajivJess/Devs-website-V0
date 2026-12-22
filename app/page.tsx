"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useInView } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Particles } from "./components/particles"
import { LoadingScreen } from "./components/loading-screen"
import { VideoModal } from "./components/video-modal"
import { GalleryModal } from "./components/gallery-modal"
import { ChapterAccordion } from "./components/chapter-accordion"
import { TeamCarousel } from "./components/team-carousel"
import {
  ChevronDown,
  Code,
  Cpu,
  Database,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  Menu,
  Play,
  Rocket,
  Shield,
  Twitter,
  X,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [videoModalOpen, setVideoModalOpen] = useState(false)
  const [galleryModalOpen, setGalleryModalOpen] = useState(false)
  const [galleryContent, setGalleryContent] = useState({
    title: "",
    description: "",
    images: [""],
  })

  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 100], [0, 1])

  const heroRef = useRef(null)
  const aboutRef = useRef(null)
  const goalsRef = useRef(null)
  const featuresRef = useRef(null)
  const teamRef = useRef(null)
  const chaptersRef = useRef(null)
  const eventsRef = useRef(null)
  const sponsorsRef = useRef(null)
  const contactRef = useRef(null)

  const aboutInView = useInView(aboutRef, { once: true, amount: 0.3 })
  const goalsInView = useInView(goalsRef, { once: true, amount: 0.3 })
  const featuresInView = useInView(featuresRef, { once: true, amount: 0.3 })
  const teamInView = useInView(teamRef, { once: true, amount: 0.3 })
  const chaptersInView = useInView(chaptersRef, { once: true, amount: 0.3 })
  const eventsInView = useInView(eventsRef, { once: true, amount: 0.3 })
  const sponsorsInView = useInView(sponsorsRef, { once: true, amount: 0.3 })
  const contactInView = useInView(contactRef, { once: true, amount: 0.3 })

  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    setMobileMenuOpen(false)
    ref.current?.scrollIntoView({ behavior: "smooth" })
  }

  const openGallery = (title: string, description: string, images: string[]) => {
    setGalleryContent({ title, description, images })
    setGalleryModalOpen(true)
  }

  // Team members data
  const teamMembers = [
    {
      name: "Hursun.S.S",
      role: "Chennai Chapter Lead",
      image: "/images/Core Team/Hursun%20S%20S.png",
      social: {
        Instagram: "#",
        linkedin: "#",
        github: "#",
      },
    },
    {
      name: "Meenakshi",
      role: "Chennai Chapter Co-Lead",
      image: "/images/Core Team/meenakshi.jpg",
      social: {
        Instagram: "#",
        linkedin: "#",
        github: "#",
      },
    },
    {
      name: "Sajiv Jess.B.I",
      role: "Technical Lead",
      image: "/images/Core Team/Sajiv.jpg",
      social: {
        linkedin: "https://www.linkedin.com/in/sajivjess/",
        github: "https://github.com/SajivJess",
      },
    },
    {
      name: " Kovendhan",
      role: "Design Lead",
      image: "/images/Core Team/ko.png",
      social: {
        linkedin: "http://www.linkedin.com/in/kovendhan-b-03b1932a2",
        github: "https://github.com/Kovendhan-B",
      },
    },
    {
      name: "Dhaanya",
      role: "Editorial Lead",
      image: "/placeholder.svg?height=400&width=400",
      social: {
        linkedin: "#",
        github: "#",
      },
    },
    {
      name: "Sanjana",
      role: "Marketing Lead",
      image: "/images/Core Team/sanjana.jpg",
      social: {
        linkedin: "#",
        github: "#",
      },
    },
  ]

  // Chapters data
  const chapters = [
    {
      name: "Rajalakshmi Engineering College - REC",
      lead: "Hursun – Chapter Lead",
      description:
        "The REC Chapter of Devs Society is a vibrant student tech hub at Rajalakshmi Engineering College, focused on hands-on learning, innovation, and peer-driven growth.",
      image: "/images/Chapters/Rec/rec.jpeg",
      events: [
        {
          title: "P2P Networking Session",
          description: "A 48-hour hackathon focused on developing AI solutions for healthcare challenges.",
          images: [
            "/images/Chapters/Rec/p2p/p2p-1.JPG",
            "/images/Chapters/Rec/p2p/p2p-2.JPG",
            "/images/Chapters/Rec/p2p/p2p-3.JPG",
            "/images/Chapters/Rec/p2p/p2p-4.JPG",
          ],
        },
        {
          title: "ML Workshop Series",
          description:
            "A series of workshops covering the fundamentals of machine learning and practical applications.",
          images: [
            "/placeholder.svg?height=600&width=800",
            "/placeholder.svg?height=600&width=800",
            "/placeholder.svg?height=600&width=800",
          ],
        },
      ],
    },
    {
      name: "Rajalakshmi Institute Of Technology - RIT",
      lead: "Unknown :) - Chapter Lead",
      description:
        "Still Loading !",
      image: "images/Chapters/Rit/rit.webp",
      events: [
        {
          title: "COMING SOON !",
          description: "COMING SOON !",
          images: [
            "/placeholder.svg?height=600&width=800",
            "/placeholder.svg?height=600&width=800",
            "/placeholder.svg?height=600&width=800",
          ],
        },
        
      ],
    },
    ,
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden font-['Poppins',sans-serif]">
      {/* Loading Screen */}
      <LoadingScreen />

      {/* Video Modal */}
      <VideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
      />

      {/* Gallery Modal */}
      <GalleryModal
        isOpen={galleryModalOpen}
        onClose={() => setGalleryModalOpen(false)}
        title={galleryContent.title}
        description={galleryContent.description}
        images={galleryContent.images}
      />

      {/* Header */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: useTransform(scrollY, [0, 100], ["rgba(0,0,0,0)", "rgba(0,0,0,0.8)"]),
          backdropFilter: useTransform(scrollY, [0, 100], ["blur(0px)", "blur(10px)"]),
        }}
      >
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Cpu className="h-6 w-6 text-cyan-400" />
            <span className="font-bold text-xl">Devs Technical Society</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection(heroRef)} className="text-sm hover:text-cyan-400 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection(aboutRef)} className="text-sm hover:text-cyan-400 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection(goalsRef)} className="text-sm hover:text-cyan-400 transition-colors">
              Goals
            </button>
            <button
              onClick={() => scrollToSection(featuresRef)}
              className="text-sm hover:text-cyan-400 transition-colors"
            >
              Services
            </button>
            <button onClick={() => scrollToSection(teamRef)} className="text-sm hover:text-cyan-400 transition-colors">
              Team
            </button>
            <button
              onClick={() => scrollToSection(chaptersRef)}
              className="text-sm hover:text-cyan-400 transition-colors"
            >
              Chapters
            </button>
            <button
              onClick={() => scrollToSection(contactRef)}
              className="text-sm hover:text-cyan-400 transition-colors"
            >
              Contact
            </button>
          </div>


<Link href="https://tally.so/r/w5M9q6" target="_blank">
  <Button
    variant="outline"
    className="hidden md:flex border-cyan-400 text-cyan-400 hover:bg-cyan-950 hover:text-cyan-300"
  >
    Join Us
  </Button>
</Link>


          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-black/95 backdrop-blur-md border-b border-cyan-900/30"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              <button
                onClick={() => scrollToSection(heroRef)}
                className="text-left py-2 hover:text-cyan-400 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection(aboutRef)}
                className="text-left py-2 hover:text-cyan-400 transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection(goalsRef)}
                className="text-left py-2 hover:text-cyan-400 transition-colors"
              >
                Goals
              </button>
              <button
                onClick={() => scrollToSection(featuresRef)}
                className="text-left py-2 hover:text-cyan-400 transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection(teamRef)}
                className="text-left py-2 hover:text-cyan-400 transition-colors"
              >
                Team
              </button>
              <button
                onClick={() => scrollToSection(chaptersRef)}
                className="text-left py-2 hover:text-cyan-400 transition-colors"
              >
                Chapters
              </button>
              <button
                onClick={() => scrollToSection(contactRef)}
                className="text-left py-2 hover:text-cyan-400 transition-colors"
              >
                Contact
              </button>
              <Button variant="outline" className="border-cyan-400 text-cyan-400 hover:bg-cyan-950 hover:text-cyan-300">
                Join Us
              </Button>
            </div>
          </motion.div>
        )}
      </motion.header>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
  <video
    autoPlay
    muted
    loop
    playsInline
    className="h-full w-full object-cover opacity-30"
    poster="/images/devs-logo.png"       // ← your logo here
  >
    <source
      src="/videos/video.mp4"             // ← serve from public/videos
      type="video/mp4"
    />
  </video>
  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
</div>

        <Particles className="absolute inset-0" />
        <div className="container mx-auto px-4 z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 glitch-text">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-green-400">
                DEVS
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              CODE. COFFEE. REPEAT.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => setVideoModalOpen(true)}
                className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  <Play className="mr-2 h-4 w-4" /> Watch our club in action
                </span>
                <span className="absolute inset-0 bg-cyan-400 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></span>
              </Button>
                          <a
              href="https://tally.so/r/w5M9q6"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                className="border-fuchsia-500 text-fuchsia-400 hover:bg-fuchsia-950 hover:text-fuchsia-300 group relative overflow-hidden"
              >
                <span className="relative z-10">Join Our Community</span>
                <span className="absolute inset-0 bg-fuchsia-950 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></span>
              </Button>
            </a>

            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-cyan-400" />
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-20 bg-gradient-to-b from-black to-cyan-950/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={aboutInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About <span className="text-cyan-400">DEVS</span>
            </h2>
            <div className="h-1 w-20 bg-cyan-400 mx-auto mb-6 glow-cyan"></div>
            <p className="text-gray-300 text-lg">
            Devs Society is a student-led tech community that fosters innovation, upskills young minds, and builds future-ready talent through hands-on workshops, immersive bootcamps, hackathons, and open-source collaboration. Operating under the Community Initiatives wing of WeDigi Studio Pvt. Ltd., Devs aims to become a pan-India movement empowering the next generation of tech leaders.

            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative h-[400px] rounded-xl overflow-hidden border border-cyan-500/30 shadow-lg shadow-cyan-500/10">
                <Image src="/images/devs.jpg" alt="Tech community" fill className="object-cover" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6"
            >
              <div className="p-6 bg-cyan-950/10 rounded-xl border border-cyan-500/20 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(13,202,240,0.2)] transition-all">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <Globe className="h-5 w-5 text-cyan-400" /> Our Mission
                </h3>
                <p className="text-gray-300">
                  To create a collaborative environment where technology enthusiasts can learn, share knowledge, and
                  build innovative solutions to real-world problems.
                </p>
              </div>

              <div className="p-6 bg-fuchsia-950/10 rounded-xl border border-fuchsia-500/20 hover:border-fuchsia-400/50 hover:shadow-[0_0_15px_rgba(255,0,255,0.2)] transition-all">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <Layers className="h-5 w-5 text-fuchsia-400" /> Our Vision
                </h3>
                <p className="text-gray-300">
                  To become a leading technical community that fosters innovation, collaboration, and technological
                  advancement across various domains.
                </p>
              </div>

              <div className="p-6 bg-green-950/10 rounded-xl border border-green-500/20 hover:border-green-400/50 hover:shadow-[0_0_15px_rgba(0,255,153,0.2)] transition-all">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <Code className="h-5 w-5 text-green-400" /> Our Values
                </h3>
                <p className="text-gray-300">
                  Innovation, collaboration, inclusivity, continuous learning, and ethical technology development are at
                  the core of everything we do.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section ref={goalsRef} className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={goalsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our <span className="text-fuchsia-400">Goals</span>
            </h2>
            <div className="h-1 w-20 bg-fuchsia-400 mx-auto mb-6 glow-fuchsia"></div>
            <p className="text-gray-300 text-lg">
              We're on a mission to transform the tech landscape through these core objectives
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Rocket className="h-10 w-10 text-cyan-400" />,
                title: "Innovation Hub",
                description:
                  "Create a space where cutting-edge ideas are born, nurtured, and transformed into reality through collaborative effort and creative thinking.",
                color: "cyan",
              },
              {
                icon: <Zap className="h-10 w-10 text-fuchsia-400" />,
                title: "Skill Development",
                description:
                  "Empower our members with the knowledge and skills needed to excel in the rapidly evolving technology landscape through workshops and mentorship.",
                color: "fuchsia",
              },
              {
                icon: <Shield className="h-10 w-10 text-green-400" />,
                title: "Tech for Good",
                description:
                  "Harness the power of technology to address social challenges and create positive impact in communities through purpose-driven projects.",
                color: "green",
              },
            ].map((goal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={goalsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 * index }}
                className={`p-6 bg-${goal.color}-950/10 rounded-xl border border-${goal.color}-500/20 hover:border-${goal.color}-400/50 hover:shadow-[0_0_20px_rgba(var(--${goal.color}-rgb),0.3)] transition-all group`}
              >
                <div
                  className={`mb-4 p-4 bg-${goal.color}-950/30 rounded-lg inline-block group-hover:bg-${goal.color}-900/50 transition-colors`}
                >
                  {goal.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">{goal.title}</h3>
                <p className="text-gray-300">{goal.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features/Services Section */}
      <section ref={featuresRef} className="py-20 bg-gradient-to-b from-black to-fuchsia-950/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              We <span className="text-green-400">Organise</span>
            </h2>
            <div className="h-1 w-20 bg-green-400 mx-auto mb-6 glow-green"></div>
            <p className="text-gray-300 text-lg">
              We offer a range of services and opportunities to help our members grow, learn, and contribute to the tech
              community.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Code className="h-10 w-10 text-cyan-400" />,
                title: "Workshops & Training",
                description:
                  "Regular workshops, training sessions, and hands-on labs on cutting-edge technologies and tools.",
              },
              {
                icon: <Cpu className="h-10 w-10 text-fuchsia-400" />,
                title: "Hackathons",
                description: "Exciting hackathons and coding competitions to challenge your skills and creativity.",
              },
              {
                icon: <Globe className="h-10 w-10 text-green-400" />,
                title: "Networking Events",
                description: "Connect with like-minded individuals, industry experts, and potential collaborators.",
              },
              {
                icon: <Database className="h-10 w-10 text-cyan-400" />,
                title: "Project Collaboration",
                description: "Collaborate on real-world projects and build solutions that make a difference.",
              },
              {
                icon: <Layers className="h-10 w-10 text-fuchsia-400" />,
                title: "Mentorship",
                description: "Get guidance and support from experienced mentors in your area of interest.",
              },
              {
                icon: <ExternalLink className="h-10 w-10 text-green-400" />,
                title: "Industry Connect",
                description: "Opportunities to connect with industry leaders and explore career possibilities.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="p-6 bg-black/50 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-cyan-400/50 transition-all hover:shadow-[0_0_15px_rgba(13,202,240,0.2)] group"
              >
                <div className="mb-4 p-3 bg-black/50 rounded-lg inline-block group-hover:bg-cyan-900/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our <span className="text-cyan-400">Team</span>
            </h2>
            <div className="h-1 w-20 bg-cyan-400 mx-auto mb-6 glow-cyan"></div>
            <p className="text-gray-300 text-lg">
              Meet the passionate individuals behind TechSociety who work tirelessly to create opportunities and foster
              innovation.
            </p>
          </motion.div>

          <TeamCarousel members={teamMembers} />
        </div>
      </section>

      {/* Chapters Section */}
      <section ref={chaptersRef} className="py-20 bg-gradient-to-b from-black to-fuchsia-950/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={chaptersInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our <span className="text-fuchsia-400">Chapters</span>
            </h2>
            <div className="h-1 w-20 bg-fuchsia-400 mx-auto mb-6 glow-fuchsia"></div>
            <p className="text-gray-300 text-lg">
              Explore our chapters across different cities and their exciting activities
            </p>
          </motion.div>

          <ChapterAccordion chapters={chapters} onOpenGallery={openGallery} />
        </div>
      </section>

      {/* Events/Projects Section */}
      <section ref={eventsRef} className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={eventsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Upcoming <span className="text-green-400">Events</span>
            </h2>
            <div className="h-1 w-20 bg-green-400 mx-auto mb-6 glow-green"></div>
            <p className="text-gray-300 text-lg">Join us for our exciting events and be part of the tech revolution.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "AI Workshop Series",
                date: "June 15-17, 2023",
                location: "Virtual",
                description: "A three-day workshop on the latest advancements in AI and machine learning.",
              },
              {
                title: "Summer Hackathon",
                date: "July 8-10, 2023",
                location: "Tech Hub, Downtown",
                description: "48-hour hackathon to build innovative solutions for sustainable development.",
              },
              {
                title: "Tech Talk: Future of Web",
                date: "August 5, 2023",
                location: "Community Center",
                description: "Industry experts discuss the future of web technologies and development.",
              },
            ].map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={eventsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="p-6 bg-black/50 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-green-400/50 transition-all hover:shadow-[0_0_15px_rgba(0,255,153,0.2)] group"
              >
                <h3 className="text-xl font-bold mb-2 group-hover:text-green-400 transition-colors">{event.title}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                  <span>{event.date}</span>
                  <span>•</span>
                  <span>{event.location}</span>
                </div>
                <p className="text-gray-300 mb-4">{event.description}</p>
                <Button
                  variant="outline"
                  className="w-full border-green-500 text-green-400 hover:bg-green-950 hover:text-green-300"
                >
                  Register Now
                </Button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={eventsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
            >
              View All Events <ExternalLink className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section ref={sponsorsRef} className="py-20 bg-gradient-to-b from-black to-cyan-950/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={sponsorsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our <span className="text-cyan-400">Sponsors</span>
            </h2>
            <div className="h-1 w-20 bg-cyan-400 mx-auto mb-6 glow-cyan"></div>
            <p className="text-gray-300 text-lg">
              We're grateful to our sponsors who make our events and initiatives possible
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((sponsor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={sponsorsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-cyan-400/50 transition-all hover:shadow-[0_0_15px_rgba(13,202,240,0.2)]"
              >
                <div className="relative h-16 w-full opacity-70 hover:opacity-100 transition-opacity">
                  <Image
                    src={`/placeholder.svg?height=100&width=200&text=Sponsor ${sponsor}`}
                    alt={`Sponsor ${sponsor}`}
                    fill
                    className="object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-gray-400">
              Interested in sponsoring our community?{" "}
              <a href="#" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                Get in touch
              </a>
            </p>
          </div>

          
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={contactInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Get in <span className="text-fuchsia-400">Touch</span>
            </h2>
            <div className="h-1 w-20 bg-fuchsia-400 mx-auto mb-6 glow-fuchsia"></div>
            <p className="text-gray-300 text-lg">Have questions or want to join our community? Reach out to us!</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={contactInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="p-6 bg-black/50 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-fuchsia-400/50 transition-all hover:shadow-[0_0_15px_rgba(255,0,255,0.2)]">
                <h3 className="text-xl font-bold mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Mail className="h-5 w-5 text-fuchsia-400 mt-1" />
                    <div>
                      <p className="font-medium">Email</p>
                      <a
                        href="mailto:devs.technicalsociety@gmail.com"
                        className="text-gray-300 hover:text-fuchsia-400 transition-colors"
                      >
                        devs.technicalsociety@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Globe className="h-5 w-5 text-fuchsia-400 mt-1" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-gray-300">
                        Tech Hub, 123 Innovation Street
                        <br />
                        Digital City, DC 10101
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-black/50 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-fuchsia-400/50 transition-all hover:shadow-[0_0_15px_rgba(255,0,255,0.2)]">
                <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="p-3 bg-black/50 rounded-lg hover:bg-fuchsia-900/30 transition-colors hover:shadow-[0_0_10px_rgba(255,0,255,0.3)]"
                  >
                    <Twitter className="h-5 w-5 text-fuchsia-400" />
                  </a>
                  <a
                    href="#"
                    className="p-3 bg-black/50 rounded-lg hover:bg-fuchsia-900/30 transition-colors hover:shadow-[0_0_10px_rgba(255,0,255,0.3)]"
                  >
                    <Linkedin className="h-5 w-5 text-fuchsia-400" />
                  </a>
                  <a
                    href="#"
                    className="p-3 bg-black/50 rounded-lg hover:bg-fuchsia-900/30 transition-colors hover:shadow-[0_0_10px_rgba(255,0,255,0.3)]"
                  >
                    <Github className="h-5 w-5 text-fuchsia-400" />
                  </a>
                  <a
                    href="#"
                    className="p-3 bg-black/50 rounded-lg hover:bg-fuchsia-900/30 transition-colors hover:shadow-[0_0_10px_rgba(255,0,255,0.3)]"
                  >
                    <X className="h-5 w-5 text-fuchsia-400" />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={contactInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="p-6 bg-black/50 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-fuchsia-400/50 transition-all hover:shadow-[0_0_15px_rgba(255,0,255,0.2)]"
            >
              <h3 className="text-xl font-bold mb-4">Send Us a Message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      className="w-full px-4 py-2 bg-black/50 border border-gray-700 rounded-lg focus:outline-none focus:border-fuchsia-400 focus:ring-1 focus:ring-fuchsia-400"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="w-full px-4 py-2 bg-black/50 border border-gray-700 rounded-lg focus:outline-none focus:border-fuchsia-400 focus:ring-1 focus:ring-fuchsia-400"
                      placeholder="Your email"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    className="w-full px-4 py-2 bg-black/50 border border-gray-700 rounded-lg focus:outline-none focus:border-fuchsia-400 focus:ring-1 focus:ring-fuchsia-400"
                    placeholder="Subject"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-2 bg-black/50 border border-gray-700 rounded-lg focus:outline-none focus:border-fuchsia-400 focus:ring-1 focus:ring-fuchsia-400 resize-none"
                    placeholder="Your message"
                  ></textarea>
                </div>
                <Button className="w-full bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold group relative overflow-hidden">
                  <span className="relative z-10">Send Message</span>
                  <span className="absolute inset-0 bg-fuchsia-500 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></span>
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-cyan-900/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Cpu className="h-6 w-6 text-cyan-400" />
                <span className="font-bold text-xl">TechSociety</span>
              </div>
              <p className="text-gray-400 text-sm">
                A community of tech enthusiasts pushing the boundaries of innovation and creativity.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => scrollToSection(aboutRef)}
                    className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection(featuresRef)}
                    className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    Services
                  </button>
                </li>
                
                <li>
                  <button
                    onClick={() => scrollToSection(teamRef)}
                    className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    Our Team
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection(eventsRef)}
                    className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    Events
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection(contactRef)}
                    className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                    Resources
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter to get the latest updates.</p>
              <form className="flex gap-2">
                <input
                  type="email"
                  className="flex-1 px-4 py-2 bg-black/50 border border-gray-700 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                  placeholder="Your email"
                />
                <Button
                  variant="outline"
                  className="border-cyan-400 text-cyan-400 hover:bg-cyan-950 hover:text-cyan-300"
                >
                  Subscribe
                </Button>
              </form>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-cyan-900/30 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">&copy; {new Date().getFullYear()} DEVS . All rights reserved. </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="https://www.linkedin.com/in/sajivjess" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
              Crafted with precision by SAJIV JESS B I
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
