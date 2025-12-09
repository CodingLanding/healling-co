'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { Heart, Users, UsersRound, Shield, Sparkles, User, CheckCircle, Phone, Mail, MapPin, Linkedin, Instagram, Facebook, Star, Award, Clock, ChevronDown } from 'lucide-react'
import { useState, useRef } from 'react'
import Navbar from './components/Navbar'

export default function Home() {
  const services = [
    {
      icon: Heart,
      title: 'Individual Therapy',
      description: 'Work one-on-one with a therapist to address anxiety, depression, trauma, or life transitions. Our personalized approach honors your unique story and goals.'
    },
    {
      icon: Users,
      title: 'Couples Counseling',
      description: 'Strengthen communication, rebuild trust, and deepen connection with your partner. We provide a neutral space to navigate challenges together.'
    },
    {
      icon: UsersRound,
      title: 'Group Sessions',
      description: 'Connect with others who share similar experiences in a supportive group setting. Discover the power of collective healing and shared understanding.'
    },
    {
      icon: Shield,
      title: 'Trauma Recovery',
      description: 'Heal from past trauma with evidence-based approaches in a safe, compassionate environment. We help you reclaim your sense of safety and empowerment.'
    },
    {
      icon: Sparkles,
      title: 'Mindfulness & Meditation',
      description: 'Learn practical mindfulness techniques to reduce stress, increase presence, and cultivate inner peace. Develop skills that support lifelong well-being.'
    },
    {
      icon: User,
      title: 'Teen & Adolescent Support',
      description: 'Support young people through the challenges of adolescence with age-appropriate therapy. We create a safe space for teens to be heard and understood.'
    }
  ]

  const aboutPoints = [
    'Licensed, experienced therapists with diverse specializations',
    'Personalized treatment plans tailored to your needs',
    'Safe, confidential environment rooted in trust and respect',
    'Flexible scheduling: in-person and telehealth options'
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
    { name: 'Privacy Policy', href: '#privacy' },
  ]

  const faqs = [
    {
      question: 'How do I know if therapy is right for me?',
      answer: 'Therapy can benefit anyone seeking support with life challenges, mental health concerns, relationship issues, or personal growth. If you\'re feeling overwhelmed, stuck, or simply want to better understand yourself, therapy can help. We offer free consultations to discuss your needs and determine the best approach for you.'
    },
    {
      question: 'What should I expect in my first session?',
      answer: 'Your first session is an opportunity to get to know your therapist and share what brings you to therapy. Your therapist will ask about your history, current challenges, and goals. This is also your chance to ask questions and ensure you feel comfortable. Sessions are confidential and proceed at your pace.'
    },
    {
      question: 'Do you accept insurance?',
      answer: 'Yes, we accept most major insurance plans. We also offer sliding scale fees for those without insurance or with high deductibles. Contact us to verify your coverage and discuss payment options that work for your situation.'
    },
    {
      question: 'How long does therapy typically take?',
      answer: 'The duration varies based on your individual needs and goals. Some clients find relief in a few months of focused work, while others benefit from longer-term support. Your therapist will work with you to develop a treatment plan and regularly assess progress together.'
    },
    {
      question: 'Is online therapy as effective as in-person?',
      answer: 'Research shows that online therapy can be just as effective as in-person sessions for many concerns. We offer both options to accommodate your preferences and circumstances. Our secure telehealth platform ensures privacy and convenience without compromising care quality.'
    }
  ]

  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const cardHover = {
    scale: 1.05,
    y: -12,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20
    }
  }

  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95])

  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        {/* Hero Section */}
        <motion.section
          ref={heroRef}
          id="home"
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="min-h-screen flex items-center justify-center bg-gradient-to-br from-powder via-champagne to-natural/20 px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative overflow-hidden"
        >
          {/* Organic Background Shapes */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-20 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-natural/20 rounded-full blur-3xl"
              animate={{
                y: [0, 30, 0],
                x: [0, 20, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute bottom-20 left-10 w-96 h-96 sm:w-[500px] sm:h-[500px] bg-cashmere/10 rounded-full blur-3xl"
              animate={{
                y: [0, -40, 0],
                x: [0, -30, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-spinach/5 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.6, -0.05, 0.01, 0.99] }}
            >
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-spinach mb-6 lg:mb-8 leading-[1.1] tracking-tight">
                Your Journey to Healing Starts Here
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.6, -0.05, 0.01, 0.99] }}
              className="text-lg sm:text-xl md:text-2xl text-charcoal-dark/90 mb-10 lg:mb-12 max-w-3xl mx-auto leading-relaxed font-light"
            >
              Compassionate, holistic mental health care from licensed therapists dedicated to supporting your path to well-being and personal growth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.6, -0.05, 0.01, 0.99] }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="bg-spinach text-powder px-8 py-4 rounded-xl text-lg font-semibold hover:bg-cashmere transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-spinach focus:ring-offset-2 w-full sm:w-auto shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Schedule a Consultation
              </motion.a>

              <motion.a
                href="#services"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="border-2 border-spinach text-spinach bg-powder/50 backdrop-blur-sm px-8 py-4 rounded-xl text-lg font-semibold hover:bg-natural/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-spinach focus:ring-offset-2 w-full sm:w-auto"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Learn More
              </motion.a>
            </motion.div>

            {/* Floating Animation Element */}
            <motion.div
              className="absolute -bottom-10 left-1/2 transform -translate-x-1/2"
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <svg
                className="w-8 h-8 text-cashmere/60"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </motion.div>
          </div>
        </motion.section>

        {/* Intro Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-champagne via-powder to-natural/10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Elegant decorative elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-20 left-10 w-[500px] h-[500px] bg-spinach/5 rounded-full blur-3xl"
              animate={{
                y: [0, 50, 0],
                x: [0, 30, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-cashmere/5 rounded-full blur-3xl"
              animate={{
                y: [0, -40, 0],
                x: [0, -20, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.6, -0.05, 0.01, 0.99] }}
            viewport={{ once: true, margin: '-100px' }}
            className="max-w-4xl mx-auto text-center relative z-10"
          >
            <motion.div
              className="mb-8"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Heart className="w-16 h-16 text-spinach mx-auto mb-6 opacity-80" />
            </motion.div>

            <p className="text-xl md:text-2xl lg:text-3xl text-charcoal-dark leading-[1.8] font-light mb-8">
              At <span className="font-serif font-semibold text-spinach">The Healing Collective</span>, we understand that seeking support is a courageous first step.
            </p>

            <p className="text-lg md:text-xl text-charcoal-dark/80 leading-[1.8] font-light">
              Our compassionate team of licensed therapists is here to walk alongside you on your journey toward healing and growth. We create a safe, confidential space where you can explore challenges, discover strengths, and develop tools for lasting well-being. Your story matters, and we're honored to be part of your healing journey.
            </p>

            {/* Decorative divider */}
            <motion.div
              className="mt-12 flex items-center justify-center gap-3"
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-spinach/30" />
              <Sparkles className="w-5 h-5 text-spinach/60" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-spinach/30" />
            </motion.div>
          </motion.div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 lg:py-32 bg-powder px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Subtle background gradient orbs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-natural/5 rounded-full blur-3xl"
              animate={{
                y: [0, 100, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute bottom-0 right-1/4 w-[700px] h-[700px] bg-cashmere/5 rounded-full blur-3xl"
              animate={{
                y: [0, -80, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-16 lg:mb-20"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="inline-block mb-6"
              >
                <div className="flex items-center gap-2 px-4 py-2 bg-spinach/5 rounded-full border border-spinach/10">
                  <Sparkles className="w-4 h-4 text-spinach" />
                  <span className="text-sm font-medium text-spinach">Our Services</span>
                </div>
              </motion.div>

              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-spinach mb-6 tracking-tight">
                Comprehensive Care
              </h2>
              <p className="text-lg md:text-xl text-charcoal-medium max-w-2xl mx-auto font-light">
                Tailored mental health support designed for your unique journey
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: '-100px' }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  variants={fadeInUp}
                  whileHover={cardHover}
                  className="relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-natural/20 hover:border-spinach/30 shadow-lg hover:shadow-2xl transition-all duration-500 group overflow-hidden"
                >
                  {/* Animated gradient background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-spinach/5 via-cashmere/5 to-natural/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    initial={false}
                  />

                  {/* Icon with advanced animation */}
                  <motion.div
                    className="relative z-10 mb-6 inline-block"
                    whileHover={{
                      rotate: [0, -10, 10, -10, 0],
                      scale: 1.15,
                      transition: { duration: 0.6, ease: 'easeInOut' }
                    }}
                  >
                    <div className="bg-gradient-to-br from-spinach/10 to-cashmere/10 p-4 rounded-2xl group-hover:from-spinach/20 group-hover:to-cashmere/20 transition-all duration-300">
                      <service.icon className="w-12 h-12 text-spinach group-hover:text-cashmere transition-colors duration-300" aria-hidden="true" />
                    </div>
                  </motion.div>

                  <h3 className="relative z-10 text-2xl font-serif font-semibold text-spinach mb-4 leading-tight group-hover:text-cashmere transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="relative z-10 text-charcoal-dark/90 leading-relaxed font-light">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="py-20 lg:py-32 bg-gradient-to-br from-powder via-white to-champagne px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Elegant background pattern */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
            <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <circle cx="20" cy="20" r="1" fill="#5a6b4d" opacity="0.1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
              {/* Visual Column */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: [0.6, -0.05, 0.01, 0.99] }}
                viewport={{ once: true, margin: '-100px' }}
                className="relative order-2 lg:order-1"
              >
                <div className="relative">
                  {/* Main visual element */}
                  <motion.div
                    className="relative rounded-[2.5rem] overflow-hidden shadow-2xl"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="bg-gradient-to-br from-spinach/10 via-cashmere/10 to-natural/10 backdrop-blur-sm p-16 lg:p-20 min-h-[500px] flex items-center justify-center border border-natural/20">
                      {/* Animated circles */}
                      <div className="absolute inset-0 overflow-hidden">
                        <motion.div
                          className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full border-2 border-spinach/20"
                          animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 90, 0],
                          }}
                          transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                        <motion.div
                          className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full border-2 border-cashmere/20"
                          animate={{
                            scale: [1, 1.3, 1],
                            rotate: [0, -90, 0],
                          }}
                          transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                        <motion.div
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-natural/20"
                          animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, 180, 360],
                          }}
                          transition={{
                            duration: 15,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                        />
                      </div>

                      {/* Center content */}
                      <div className="relative z-10 text-center">
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
                          viewport={{ once: true }}
                        >
                          <div className="bg-gradient-to-br from-spinach/20 to-cashmere/20 p-8 rounded-full inline-block mb-6 backdrop-blur-sm">
                            <Heart className="w-16 h-16 text-spinach" />
                          </div>
                        </motion.div>
                        <motion.p
                          className="text-charcoal-dark text-xl font-serif italic leading-relaxed max-w-sm mx-auto"
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                          viewport={{ once: true }}
                        >
                          "Healing is not linear, but every step forward matters."
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Floating decorative elements */}
                  <motion.div
                    className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-spinach/10 to-cashmere/10 rounded-2xl backdrop-blur-sm border border-natural/20 shadow-lg"
                    animate={{
                      y: [0, -15, 0],
                      rotate: [0, 5, 0],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  <motion.div
                    className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-cashmere/10 to-natural/10 rounded-2xl backdrop-blur-sm border border-natural/20 shadow-lg"
                    animate={{
                      y: [0, 15, 0],
                      rotate: [0, -5, 0],
                    }}
                    transition={{
                      duration: 7,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>
              </motion.div>

              {/* Text Column */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: [0.6, -0.05, 0.01, 0.99] }}
                viewport={{ once: true, margin: '-100px' }}
                className="order-1 lg:order-2"
              >
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="inline-block mb-6"
                >
                  <div className="flex items-center gap-2 px-4 py-2 bg-spinach/5 rounded-full border border-spinach/10">
                    <Sparkles className="w-4 h-4 text-spinach" />
                    <span className="text-sm font-medium text-spinach">Why Choose Us</span>
                  </div>
                </motion.div>

                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-spinach mb-10 leading-tight tracking-tight">
                  Your Path to Wellness
                </h2>

                <div className="space-y-6 mb-10">
                  {aboutPoints.map((point, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.7,
                        delay: index * 0.15,
                        ease: [0.6, -0.05, 0.01, 0.99]
                      }}
                      viewport={{ once: true }}
                      className="flex items-start gap-4 group"
                    >
                      <motion.div
                        className="flex-shrink-0 mt-0.5"
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="bg-gradient-to-br from-spinach/10 to-cashmere/10 p-2 rounded-lg group-hover:from-spinach/20 group-hover:to-cashmere/20 transition-all duration-300">
                          <CheckCircle className="w-5 h-5 text-spinach group-hover:text-cashmere transition-colors duration-300" aria-hidden="true" />
                        </div>
                      </motion.div>
                      <p className="text-lg md:text-xl text-charcoal-dark leading-relaxed font-light">
                        {point}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <motion.a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-block bg-spinach text-powder px-10 py-4 rounded-xl text-lg font-semibold hover:bg-cashmere transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-spinach focus:ring-offset-2 shadow-lg hover:shadow-xl text-center"
                  >
                    Start Your Journey
                  </motion.a>
                  <motion.a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-block border-2 border-spinach text-spinach bg-white/50 backdrop-blur-sm px-10 py-4 rounded-xl text-lg font-semibold hover:bg-spinach/5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-spinach focus:ring-offset-2 text-center"
                  >
                    View Services
                  </motion.a>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-champagne via-powder to-natural/10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Decorative background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
            <motion.div
              className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-spinach/10 rounded-full blur-3xl"
              animate={{
                x: [0, -50, 0],
                y: [0, 50, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>

          <div className="max-w-4xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-center mb-16"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="inline-block mb-6"
              >
                <div className="flex items-center gap-2 px-4 py-2 bg-spinach/5 rounded-full border border-spinach/10">
                  <Sparkles className="w-4 h-4 text-spinach" />
                  <span className="text-sm font-medium text-spinach">FAQ</span>
                </div>
              </motion.div>

              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-spinach mb-6 tracking-tight">
                Common Questions
              </h2>
              <p className="text-lg md:text-xl text-charcoal-medium max-w-2xl mx-auto font-light">
                Everything you need to know about starting your healing journey
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: '-100px' }}
              className="space-y-4"
            >
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl border border-natural/20 overflow-hidden hover:border-spinach/30 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <motion.button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 md:px-8 py-6 text-left flex items-center justify-between gap-4 group"
                    whileHover={{ backgroundColor: 'rgba(90, 107, 77, 0.03)' }}
                  >
                    <h3 className="font-serif text-lg md:text-xl font-semibold text-spinach group-hover:text-cashmere transition-colors duration-300">
                      {faq.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: openFaq === index ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <ChevronDown className="w-6 h-6 text-spinach flex-shrink-0 group-hover:text-cashmere transition-colors duration-300" />
                    </motion.div>
                  </motion.button>

                  <motion.div
                    initial={false}
                    animate={{
                      height: openFaq === index ? 'auto' : 0,
                      opacity: openFaq === index ? 1 : 0
                    }}
                    transition={{
                      height: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
                      opacity: { duration: 0.3, ease: 'easeInOut' }
                    }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 md:px-8 pb-6 text-charcoal-dark leading-relaxed font-light">
                      {faq.answer}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA after FAQ */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <p className="text-charcoal-dark mb-6 font-light text-lg">
                Still have questions? We're here to help.
              </p>
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block bg-spinach text-powder px-10 py-4 rounded-xl text-lg font-semibold hover:bg-cashmere transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-spinach focus:ring-offset-2 shadow-lg hover:shadow-xl"
              >
                Contact Us
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* Contact/Footer Section */}
        <footer id="contact" className="bg-gradient-to-br from-natural via-cashmere/90 to-spinach/80 text-powder py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute -top-20 -right-20 w-96 h-96 bg-powder/10 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: '-100px' }}
              className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-16"
            >
              {/* Column 1: Logo & Tagline */}
              <motion.div variants={fadeInUp}>
                <h3 className="font-serif text-3xl font-bold text-powder mb-5 tracking-tight">
                  The Healing Collective
                </h3>
                <p className="text-powder/90 leading-relaxed text-lg font-light">
                  Compassionate mental health care supporting your journey to healing and growth.
                </p>
              </motion.div>

              {/* Column 2: Quick Links */}
              <motion.div variants={fadeInUp}>
                <h4 className="font-semibold text-xl text-powder mb-5">Quick Links</h4>
                <ul className="space-y-3">
                  {quickLinks.map((link) => (
                    <motion.li
                      key={link.name}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault()
                          const element = document.querySelector(link.href)
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth' })
                          }
                        }}
                        className="hover:text-champagne transition-colors duration-200 text-powder/90 inline-block"
                      >
                        {link.name}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Column 3: Contact Info */}
              <motion.div variants={fadeInUp}>
                <h4 className="font-semibold text-xl text-powder mb-5">Contact Us</h4>
                <ul className="space-y-4">
                  <motion.li
                    className="flex items-center gap-3"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Phone className="w-5 h-5 text-powder flex-shrink-0" aria-hidden="true" />
                    <a
                      href="tel:+15551234567"
                      className="hover:text-champagne transition-colors duration-200 text-powder/90"
                    >
                      (555) 123-4567
                    </a>
                  </motion.li>
                  <motion.li
                    className="flex items-center gap-3"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Mail className="w-5 h-5 text-powder flex-shrink-0" aria-hidden="true" />
                    <a
                      href="mailto:hello@healingcollective.com"
                      className="hover:text-champagne transition-colors duration-200 text-powder/90"
                    >
                      hello@healingcollective.com
                    </a>
                  </motion.li>
                  <motion.li
                    className="flex items-start gap-3"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MapPin className="w-5 h-5 text-powder flex-shrink-0 mt-1" aria-hidden="true" />
                    <span className="text-powder/90">123 Wellness Way, Suite 100</span>
                  </motion.li>
                </ul>

                {/* Social Icons */}
                <div className="flex gap-4 mt-8">
                  {[
                    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
                    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
                  ].map(({ icon: Icon, href, label }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-champagne transition-colors duration-200 p-2 rounded-lg hover:bg-powder/10"
                      aria-label={label}
                      whileHover={{ scale: 1.15, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className="w-6 h-6" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="border-t border-powder/20 pt-8 text-center"
            >
              <p className="text-powder/80 text-sm font-light">
                &copy; 2024 The Healing Collective. All rights reserved.
              </p>
            </motion.div>
          </div>
        </footer>
      </main>
    </>
  )
}
