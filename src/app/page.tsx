"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

// Brand mark: a clothes hanger that is also a cat (same drawing as public/logo-mark.svg)
function CatIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 240"
      fill="none"
      stroke="currentColor"
      strokeWidth={15}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M101 32a19 19 0 1 1 19 19V83L87 92L45 55C30 84 19 113 19 144C19 193 65 221 120 221S221 193 221 144C221 113 210 84 195 55L153 92L120 83" />
      <path d="M60 152q20 21 40 0M140 152q20 21 40 0" />
    </svg>
  );
}

// Sparkle Component
function Sparkle({ delay = 0, index = 0 }: { delay?: number; index?: number }) {
  // Use deterministic positions based on index
  const positions = [
    { left: 10, top: 15 }, { left: 85, top: 20 }, { left: 25, top: 45 },
    { left: 70, top: 35 }, { left: 45, top: 80 }, { left: 15, top: 65 },
    { left: 90, top: 55 }, { left: 35, top: 25 }, { left: 60, top: 70 },
    { left: 80, top: 85 }, { left: 5, top: 40 }, { left: 50, top: 10 },
    { left: 75, top: 60 }, { left: 20, top: 90 }, { left: 95, top: 30 },
    { left: 40, top: 50 }, { left: 65, top: 15 }, { left: 30, top: 75 },
    { left: 55, top: 95 }, { left: 12, top: 55 },
  ];
  const pos = positions[index % positions.length];

  return (
    <motion.div
      className="absolute w-2 h-2 bg-pink-300 rounded-full"
      animate={{
        scale: [1, 1.5, 1],
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        delay,
      }}
      style={{
        left: `${pos.left}%`,
        top: `${pos.top}%`,
      }}
    />
  );
}

// Navbar Component
function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <Image
              src="/logo.svg"
              alt="CatGirl Fashion Wear"
              width={656}
              height={240}
              loading="eager"
              className="h-12 w-auto"
            />
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {["Home", "Collection", "About", "Contact"].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-700 hover:text-pink-500 transition-colors font-medium"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.5 }}
              >
                {item}
              </motion.a>
            ))}
          </div>

          <motion.button
            className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-2 rounded-full font-medium shadow-lg shadow-pink-500/30"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(236, 72, 153, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Shop Now
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}

// Hero Section
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 animated-gradient opacity-20" />

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Sparkle key={i} delay={i * 0.2} index={i} />
        ))}
      </div>

      {/* Floating Shapes */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 bg-pink-200 rounded-full opacity-30 blur-xl"
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-48 h-48 bg-rose-300 rounded-full opacity-30 blur-xl"
        animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/4 w-24 h-24 bg-pink-400 rounded-full opacity-20 blur-xl"
        animate={{ scale: [1, 1.5, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp}>
            <span className="inline-flex items-center gap-2 bg-pink-100 text-pink-600 px-4 py-2 rounded-full text-sm font-medium">
              <motion.span
                animate={{ rotate: [0, 20, -20, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✨
              </motion.span>
              New Collection 2024
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight"
          >
            <span className="text-gray-900">Unleash Your</span>
            <br />
            <span className="gradient-text">Inner CatGirl</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Discover trendy, cute, and comfortable cat-inspired fashion that
            makes you stand out from the crowd.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              className="group bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl shadow-pink-500/30 flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(236, 72, 153, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Collection
              <motion.span
                className="inline-block"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.button>

            <motion.button
              className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg border-2 border-pink-200 hover:border-pink-400 transition-colors flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Watch Video</span>
              <span className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                ▶
              </span>
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-8 pt-12"
          >
            {[
              { number: "10K+", label: "Happy Customers" },
              { number: "500+", label: "Unique Designs" },
              { number: "50+", label: "Countries" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.2 }}
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text">
                  {stat.number}
                </div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-pink-400 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-3 bg-pink-400 rounded-full"
            animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}

// Features Section
function FeaturesSection() {
  const features = [
    {
      icon: "🎀",
      title: "Premium Quality",
      description:
        "Crafted with the finest materials for ultimate comfort and durability.",
    },
    {
      icon: "🐱",
      title: "Unique Designs",
      description:
        "Exclusive cat-inspired patterns you won't find anywhere else.",
    },
    {
      icon: "✨",
      title: "Sustainable Fashion",
      description:
        "Eco-friendly materials and ethical manufacturing practices.",
    },
    {
      icon: "💝",
      title: "Perfect Fit",
      description:
        "Size-inclusive options designed to flatter every body type.",
    },
  ];

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="text-pink-500 font-semibold text-sm tracking-wider uppercase"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mt-4 text-gray-900"
          >
            Fashion That <span className="gradient-text">Purrs</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={scaleIn}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-3xl border border-pink-100 shadow-lg shadow-pink-100/50 group cursor-pointer"
            >
              <motion.div
                className="text-5xl mb-6"
                whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-pink-500 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Collection Section
function CollectionSection() {
  const products = [
    {
      name: "Kawaii Cat Hoodie",
      price: "$89",
      category: "Hoodies",
      color: "from-pink-400 to-rose-400",
    },
    {
      name: "Whiskers T-Shirt",
      price: "$45",
      category: "T-Shirts",
      color: "from-purple-400 to-pink-400",
    },
    {
      name: "Paw Print Dress",
      price: "$120",
      category: "Dresses",
      color: "from-rose-400 to-orange-300",
    },
    {
      name: "Cat Ear Beanie",
      price: "$35",
      category: "Accessories",
      color: "from-pink-300 to-purple-300",
    },
    {
      name: "Neko Cardigan",
      price: "$95",
      category: "Outerwear",
      color: "from-indigo-400 to-pink-400",
    },
    {
      name: "Meow Skirt",
      price: "$65",
      category: "Bottoms",
      color: "from-pink-400 to-red-300",
    },
  ];

  return (
    <section id="collection" className="py-24 px-4 bg-gradient-to-b from-white to-pink-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="text-pink-500 font-semibold text-sm tracking-wider uppercase"
          >
            Our Collection
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mt-4 text-gray-900"
          >
            Trending <span className="gradient-text">Styles</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-gray-600 mt-4 max-w-2xl mx-auto"
          >
            Explore our most loved pieces, designed with love for cat
            enthusiasts worldwide.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              variants={scaleIn}
              whileHover={{ y: -15 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl shadow-pink-100/50">
                {/* Product Image Placeholder */}
                <div
                  className={`aspect-[4/5] bg-gradient-to-br ${product.color} relative`}
                >
                  {/* Cat silhouette decoration */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center opacity-20"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.5 }}
                  >
                    <CatIcon className="w-32 h-32 text-white" />
                  </motion.div>

                  {/* Hover overlay */}
                  <motion.div
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <motion.button
                      className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Quick View
                    </motion.button>
                  </motion.div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                      {product.category}
                    </span>
                  </div>

                  {/* Wishlist Button */}
                  <motion.button
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-500 hover:text-pink-500 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    ♡
                  </motion.button>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-pink-500 transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-2xl font-bold gradient-text">
                      {product.price}
                    </span>
                    <motion.button
                      className="bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Add to Cart
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl shadow-pink-500/30 inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Products
            <span>→</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

// About Section
function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Decorative shapes */}
              <motion.div
                className="absolute -top-8 -left-8 w-72 h-72 bg-pink-200 rounded-full opacity-50 blur-3xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-8 -right-8 w-64 h-64 bg-rose-300 rounded-full opacity-50 blur-3xl"
                animate={{ scale: [1.2, 1, 1.2] }}
                transition={{ duration: 8, repeat: Infinity }}
              />

              {/* Main image placeholder */}
              <motion.div
                className="relative bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl aspect-square flex items-center justify-center overflow-hidden"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <CatIcon className="w-48 h-48 text-white/30" />
                </motion.div>

                {/* Floating badges */}
                <motion.div
                  className="absolute top-8 right-8 bg-white px-4 py-2 rounded-full shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="text-pink-500 font-bold">Est. 2020</span>
                </motion.div>

                <motion.div
                  className="absolute bottom-8 left-8 bg-white px-4 py-2 rounded-full shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity }}
                >
                  <span className="text-pink-500 font-bold">🌍 Worldwide</span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.span
              variants={fadeInRight}
              className="text-pink-500 font-semibold text-sm tracking-wider uppercase"
            >
              Our Story
            </motion.span>

            <motion.h2
              variants={fadeInRight}
              className="text-4xl md:text-5xl font-bold mt-4 text-gray-900"
            >
              Born from a Love of{" "}
              <span className="gradient-text">Cats & Fashion</span>
            </motion.h2>

            <motion.p
              variants={fadeInRight}
              className="text-gray-600 mt-6 text-lg leading-relaxed"
            >
              CatGirl Fashion Wear started as a dream in 2020 when our founder,
              a passionate cat lover and fashion enthusiast, couldn't find
              stylish cat-themed clothing that matched her aesthetic.
            </motion.p>

            <motion.p
              variants={fadeInRight}
              className="text-gray-600 mt-4 text-lg leading-relaxed"
            >
              Today, we've grown into a global community of cat lovers who
              express their passion through fashion. Every piece we create is
              designed with love, quality, and sustainability in mind.
            </motion.p>

            <motion.div
              variants={fadeInRight}
              className="flex flex-wrap gap-8 mt-8"
            >
              {[
                { icon: "🌱", text: "Eco-Friendly" },
                { icon: "✂️", text: "Handcrafted" },
                { icon: "💜", text: "Cruelty-Free" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-medium text-gray-700">{item.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.button
              variants={fadeInRight}
              className="mt-8 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl shadow-pink-500/30 inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More About Us
              <span>→</span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah M.",
      role: "Cat Mom",
      text: "The quality is amazing! I've never felt more comfortable and stylish. My cats approve too!",
      rating: 5,
    },
    {
      name: "Emily K.",
      role: "Fashion Blogger",
      text: "Finally, cat-themed fashion that's actually trendy. I get compliments every time I wear my CatGirl pieces!",
      rating: 5,
    },
    {
      name: "Jessica L.",
      role: "Designer",
      text: "The attention to detail is incredible. These aren't just clothes, they're wearable art.",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-pink-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="text-pink-500 font-semibold text-sm tracking-wider uppercase"
          >
            Testimonials
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mt-4 text-gray-900"
          >
            What Our <span className="gradient-text">Customers Say</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              variants={scaleIn}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-xl shadow-pink-100/50 border border-pink-50"
            >
              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.span
                    key={i}
                    className="text-yellow-400 text-xl"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    ★
                  </motion.span>
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.name[0]}
                </div>
                <div>
                  <div className="font-bold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Newsletter Section
function NewsletterSection() {
  return (
    <section className="py-24 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <div className="relative overflow-hidden bg-gradient-to-r from-pink-500 to-rose-500 rounded-3xl p-12 text-center">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <motion.div
              className="absolute -top-20 -left-20 w-40 h-40 bg-white/10 rounded-full"
              animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 20, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-20 -right-20 w-60 h-60 bg-white/10 rounded-full"
              animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
              transition={{ duration: 15, repeat: Infinity }}
            />
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="relative z-10"
          >
            <motion.div variants={fadeInUp} className="text-5xl mb-4">
              😺
            </motion.div>

            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold text-white mb-4"
            >
              Join the CatGirl Club
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="text-white/90 text-lg mb-8 max-w-xl mx-auto"
            >
              Subscribe to get exclusive access to new collections, special
              offers, and 15% off your first order!
            </motion.p>

            <motion.form
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/30"
              />
              <motion.button
                type="submit"
                className="bg-white text-pink-500 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </motion.form>

            <motion.p variants={fadeInUp} className="text-white/70 text-sm mt-4">
              No spam, unsubscribe anytime. Meow! 🐱
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  return (
    <section id="contact" className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="text-pink-500 font-semibold text-sm tracking-wider uppercase"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mt-4 text-gray-900"
          >
            We'd Love to <span className="gradient-text">Hear From You</span>
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none transition-all"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none transition-all resize-none"
                  placeholder="Tell us more..."
                />
              </div>

              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl shadow-pink-500/30"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
            className="space-y-8"
          >
            <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-3xl border border-pink-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                {[
                  { icon: "📍", label: "Address", value: "Sanjauli, Shimla, Himachal Pradesh 171006, India" },
                  { icon: "📧", label: "Email", value: "manojthakur6796@gmail.com", href: "mailto:manojthakur6796@gmail.com" },
                  { icon: "📱", label: "WhatsApp", value: "+91 98827 15421", href: "https://wa.me/919882715421" },
                  { icon: "⏰", label: "Hours", value: "Mon - Fri: 9AM - 6PM" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <span className="text-2xl">{item.icon}</span>
                    <div className="min-w-0">
                      <div className="text-sm text-gray-500">{item.label}</div>
                      <div className="font-medium text-gray-900 break-words">
                        {item.href ? (
                          <a
                            href={item.href}
                            className="hover:text-pink-500 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          item.value
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-3xl border border-pink-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Follow Us
              </h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: "Facebook", href: "https://www.facebook.com/CATGIRLFASHIONSTORE/" },
                  { name: "Instagram", href: "#" },
                  { name: "Twitter", href: "#" },
                  { name: "TikTok", href: "#" },
                  { name: "Pinterest", href: "#" },
                ].map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="w-12 h-12 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white font-bold shadow-lg shadow-pink-200"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {social.name[0]}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/logo-white.svg"
                alt="CatGirl Fashion Wear"
                width={656}
                height={240}
                className="h-16 w-auto"
              />
            </div>
            <p className="text-gray-400 leading-relaxed">
              Trendy cat-inspired fashion for the modern cat lover. Express your
              passion through style.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              {["Home", "Collection", "About", "Contact"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="hover:text-pink-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              {["FAQ", "Shipping", "Returns", "Size Guide"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-pink-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                (link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-pink-400 transition-colors">
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 CatGirl Fashion Wear. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>Made with</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              💖
            </motion.span>
            <span>for cat lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <CollectionSection />
      <AboutSection />
      <TestimonialsSection />
      <NewsletterSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
