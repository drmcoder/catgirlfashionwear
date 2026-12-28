"use client";

import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { MessageForm } from "./message-form";
import { address, shop, whatsapp, whatsappBase } from "./shop";

const ease = [0.25, 0.46, 0.45, 0.94] as const;
// Entrances only move, never fade: the server sends these start styles in the HTML,
// so opacity 0 would hide the page until JavaScript runs.
const slideUp = {
  hidden: { y: 30 },
  visible: { y: 0, transition: { duration: 0.6, ease } },
};
const scaleIn = {
  hidden: { scale: 0.9 },
  visible: { scale: 1, transition: { duration: 0.5 } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
const inView = { initial: "hidden", whileInView: "visible", viewport: { once: true } } as const;

const pinkButton =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-pink-600 bg-gradient-to-r from-pink-600 to-rose-600 text-center font-semibold text-white shadow-lg shadow-pink-500/30";
const press = { whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } };
const askAnything = whatsapp(`Hi ${shop.name}, I have a question.`);

const nav = [
  { label: "Home", href: "#home" },
  { label: "Collection", href: "#collection" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const features = [
  { icon: "🏷️", title: "Affordable Prices", description: "Fashionable, high-quality clothes at affordable prices is our vision." },
  { icon: "💬", title: "Ask on WhatsApp", description: "Send a message to ask about price, size and colour." },
  { icon: "📍", title: "Easy to Find", description: "Visit us in Main Bazar, Sanjauli, Shimla." },
  { icon: "⏰", title: "Open All Week", description: "Monday to Saturday 9 am to 9 pm, Sunday 2 pm to 9 pm." },
];

// Photos from the owner. No prices or materials here unless the owner confirms them.
const winter = [
  { name: "Red Puffer Jacket", photo: "red-puffer-jacket" },
  { name: "Heart Cardigan", photo: "heart-cardigan" },
  { name: "Denim Jacket, Soft Collar", photo: "denim-jacket-soft-collar" },
  { name: "Black Puffer Jacket", photo: "black-puffer-jacket" },
  { name: "Cream Jacket, Brown Collar", photo: "cream-toggle-jacket" },
  { name: "Red Zip Hoodie", photo: "red-zip-hoodie" },
  { name: "Beige Belted Jacket", photo: "beige-belted-jacket" },
  { name: "1949 Sweatshirt", photo: "grey-1949-sweatshirt" },
  { name: "Blue Zip Hoodie", photo: "blue-hoodie" },
  { name: "Tan Jacket, Dark Collar", photo: "tan-jacket" },
  { name: "Maroon Long Coat", photo: "maroon-coat" },
  { name: "Denim Jacket, Brown Sleeves", photo: "denim-jacket" },
  { name: "Purple Hooded Coat", photo: "purple-hooded-coat" },
  { name: "Brown Jacket, Cream Collar", photo: "brown-jacket" },
  { name: "Beige Hooded Jacket", photo: "beige-hooded-jacket" },
];
const summer = [
  { name: "Square Neck Crop Tops", photo: "square-neck-crop-tops" },
  { name: "White Button Top", photo: "white-button-top" },
  { name: "Brown Off-Shoulder Top", photo: "brown-off-shoulder-top" },
  { name: "Wide Leg Jeans", photo: "wide-leg-jeans" },
  { name: "Flared Jeans", photo: "flared-jeans" },
];
const seasons = [
  { id: "winter", title: "Winter Collection", products: winter },
  { id: "summer", title: "Summer Tops and Jeans", products: summer },
];

const questions = [
  {
    q: "Where is Cat Girl Fashion Store?",
    a: `Cat Girl Fashion Store is in ${address}.`,
  },
  {
    q: "What does Cat Girl Fashion Store sell?",
    a: "Winter jackets, coats, cardigans, hoodies, sweatshirts and tracksuits, plus summer tops and jeans. Message the shop on WhatsApp to see what is in stock today.",
  },
  {
    q: "How do I ask about price, size or colour?",
    a: `Send a WhatsApp message to ${shop.phoneDisplay} with the item you want and your size.`,
  },
  {
    q: "When is the shop open?",
    a: `${shop.hours.map((h) => `${h.label}, ${h.time}`).join(". ")}.`,
  },
  {
    q: "Is Cat Girl Fashion Store on Instagram and Facebook?",
    a: `Yes. Follow ${shop.instagramName} on Instagram and CAT GIRL Fashion Store on Facebook.`,
  },
];

function Heading({ eyebrow, title, accent }: { eyebrow: string; title: string; accent: string }) {
  return (
    <motion.div {...inView} variants={stagger} className="mb-12 text-center md:mb-16">
      <motion.p variants={slideUp} className="text-sm font-semibold uppercase tracking-wider text-pink-700">
        {eyebrow}
      </motion.p>
      <motion.h2 variants={slideUp} className="mt-4 text-4xl font-bold text-gray-900 md:text-5xl">
        {title} <span className="gradient-text">{accent}</span>
      </motion.h2>
    </motion.div>
  );
}

function Navbar() {
  return (
    <header className="z-50 border-b border-pink-100 bg-white/95 backdrop-blur-md md:sticky md:top-0">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 px-4 py-1 sm:px-6 md:gap-x-8 lg:px-8">
        <a href="#home" className="inline-flex min-h-12 items-center">
          <Image src="/logo.svg" alt={shop.name} width={656} height={240} loading="eager" className="h-12 w-auto" />
        </a>
        <nav aria-label="Main" className="order-last -mx-2 flex w-full justify-between md:order-none md:mx-auto md:w-auto md:gap-4">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center px-2 font-medium text-gray-700 transition-colors hover:text-pink-700"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <motion.a href={askAnything} className={`${pinkButton} px-5`} {...press}>
          WhatsApp us
        </motion.a>
      </div>
    </header>
  );
}

const sparkles = [
  [10, 15], [85, 20], [25, 45], [70, 35], [45, 90], [15, 65], [90, 55], [35, 8], [60, 78], [80, 85],
];

function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[80svh] items-center justify-center overflow-hidden px-4 pb-16 pt-8 md:py-16"
    >
      <div className="animated-gradient absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {sparkles.map(([left, top], i) => (
          <motion.div
            key={i}
            className="absolute h-2 w-2 rounded-full bg-pink-300"
            style={{ left: `${left}%`, top: `${top}%` }}
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
        <motion.div
          className="absolute left-10 top-20 h-32 w-32 rounded-full bg-pink-200 opacity-30 blur-xl"
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 h-48 w-48 rounded-full bg-rose-300 opacity-30 blur-xl"
          animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-8">
          {/* Decorative: the header logo already names the shop. The SVG animates itself and stops for reduced motion. */}
          <Image
            src="/logo-animated.svg"
            alt=""
            width={264}
            height={254}
            loading="eager"
            className="mx-auto mb-4 h-24 w-auto md:h-36"
          />
          <motion.p variants={slideUp}>
            <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-sm font-medium text-pink-800">
              <span aria-hidden="true">✨</span> Born 2 Fashion, since 2021
            </span>
          </motion.p>
          <motion.h1 variants={slideUp} className="font-bold tracking-tight">
            <span className="block text-5xl text-gray-900 md:text-7xl lg:text-8xl">Unleash Your</span>
            <span className="gradient-text block pb-2 text-5xl md:text-7xl lg:text-8xl">Inner Cat Girl</span>
            <span className="mt-4 block text-xl tracking-normal text-gray-800 md:text-3xl">
              Fashion store in Sanjauli, Shimla
            </span>
          </motion.h1>
          <motion.p variants={slideUp} className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-700 md:text-xl">
            Fashionable, high-quality clothes at affordable prices. Find winter jackets, coats, hoodies and
            sweatshirts, summer tops and jeans at {shop.name} in Main Bazar, Sanjauli.
          </motion.p>
          <motion.div variants={slideUp} className="flex flex-col justify-center gap-4 sm:flex-row">
            <motion.a href="#collection" className={`${pinkButton} px-8 py-4 text-lg`} {...press}>
              Explore Collection
            </motion.a>
            <motion.a
              href={askAnything}
              className="inline-flex items-center justify-center rounded-full border-2 border-pink-200 bg-white px-8 py-4 text-lg font-semibold text-gray-900 transition-colors hover:border-pink-400"
              {...press}
            >
              Message on WhatsApp
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Products shown per season before the "Show more" button
const FIRST = 6;

function ProductGrid({ products }: { products: { name: string; photo: string }[] }) {
  return (
    <motion.ul
      {...inView}
      variants={stagger}
      className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-3"
    >
      {products.map((product) => (
        <motion.li key={product.photo} variants={scaleIn} whileHover={{ y: -10 }}>
          <a
            href={whatsapp(`Hi ${shop.name}, what is the price of the "${product.name}" on your website? Which sizes do you have?`)}
            className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-xl shadow-pink-100/50"
          >
            <span className="relative block overflow-hidden">
              <Image
                src={`/products/${product.photo}.jpg`}
                alt={`${product.name} at ${shop.name}`}
                width={480}
                height={600}
                sizes="(min-width: 1024px) 350px, 50vw"
                className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
              />
            </span>
            <span className="flex grow flex-col justify-between gap-3 p-4 sm:p-6">
              <span className="font-bold text-gray-900 sm:text-lg">{product.name}</span>
              <span className={`${pinkButton} px-4 text-base`}>Ask Price</span>
            </span>
          </a>
        </motion.li>
      ))}
    </motion.ul>
  );
}

function CollectionSection() {
  return (
    <section id="collection" className="bg-gradient-to-b from-white to-pink-50 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="Our Collection" title="Trending" accent="Styles" />
        <div className="mb-12 flex flex-wrap justify-center gap-4">
          {seasons.map((season) => (
            <a
              key={season.id}
              href={`#${season.id}`}
              className="inline-flex min-h-12 items-center rounded-full border-2 border-pink-200 bg-white px-6 font-semibold text-gray-900 hover:border-pink-400"
            >
              {season.title}
            </a>
          ))}
        </div>
        {seasons.map((season) => (
          <div key={season.id} id={season.id} className="mb-16">
            <h3 className="mb-8 text-center text-2xl font-bold text-gray-900 md:text-3xl">{season.title}</h3>
            <ProductGrid products={season.products.slice(0, FIRST)} />
            {season.products.length > FIRST && (
              <details className="group/more mt-8 text-center">
                <summary className="inline-flex min-h-12 cursor-pointer list-none items-center rounded-full border-2 border-pink-600 bg-white px-8 text-lg font-semibold text-pink-700 [&::-webkit-details-marker]:hidden">
                  <span className="group-open/more:hidden">
                    Show {season.products.length - FIRST} more {season.id} styles
                  </span>
                  <span className="hidden group-open/more:inline">Show fewer</span>
                </summary>
                <div className="mt-8 text-left">
                  <ProductGrid products={season.products.slice(FIRST)} />
                </div>
              </details>
            )}
          </div>
        ))}
        <div className="mt-12 text-center">
          <motion.a href={shop.instagram} className={`${pinkButton} px-8 py-4 text-lg`} {...press}>
            See More on Instagram
          </motion.a>
        </div>
      </div>
    </section>
  );
}

// Silent clips the owner filmed. They load only when a visitor presses play.
const clips = [
  { file: "window", label: "Our window display", width: 854, height: 480, wrap: "lg:col-span-2" },
  { file: "inside", label: "A look inside the shop", width: 532, height: 960, wrap: "mx-auto w-full max-w-xs" },
];

function VideoSection() {
  return (
    <section id="videos" className="bg-pink-50 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="See the Shop" title="Step" accent="Inside" />
        <div className="grid items-center gap-8 lg:grid-cols-3">
          {clips.map((clip) => (
            <motion.figure key={clip.file} {...inView} variants={slideUp} className={clip.wrap}>
              <video
                controls
                loop
                muted
                playsInline
                preload="none"
                poster={`/videos/${clip.file}.jpg`}
                width={clip.width}
                height={clip.height}
                aria-label={clip.label}
                className="h-auto w-full rounded-3xl shadow-xl shadow-pink-200"
              >
                <source src={`/videos/${clip.file}.mp4`} type="video/mp4" />
              </video>
              <figcaption className="mt-4 text-center text-lg font-medium text-gray-700">{clip.label}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <Heading eyebrow="Why Choose Us" title="Fashion That" accent="Purrs" />
        <motion.div {...inView} variants={stagger} className="grid gap-4 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={scaleIn}
              whileHover={{ y: -10 }}
              className="rounded-3xl border border-pink-100 bg-gradient-to-br from-pink-50 to-white p-6 shadow-lg shadow-pink-100/50 sm:p-8"
            >
              <div className="mb-4 text-5xl" aria-hidden="true">{feature.icon}</div>
              <h3 className="mb-2 text-xl font-bold text-gray-900">{feature.title}</h3>
              <p className="leading-relaxed text-gray-700">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// The owner's own story, lightly shortened
const story = [
  `${shop.name} opened in 2021 in the heart of Sanjauli with a simple, bold vision: to bring fresh, stylish, contemporary fashion to the young women of our community.`,
  "Before that, we were customers too. We could not find the latest fashion at a price that suited customers like us, so we made up our minds to open a shop and solve that problem.",
  "Finding trend-forward Gen Z clothes here meant settling for limited choices or travelling far beyond familiar streets. We saw young women eager to express themselves through bold looks, cozy oversized fits, chic streetwear and everyday statement pieces.",
  "We put together a collection for the energetic, expressive spirit of Gen Z, from aesthetic loungewear to edgy street styles and seasonal must-haves. What started as a small boutique grew into a local spot where young trendsetters find pieces that speak to their style.",
  "Today we keep growing alongside our community, proving that great style knows no boundaries.",
];

function AboutSection() {
  return (
    <section id="about" className="overflow-hidden bg-pink-50 px-4 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div {...inView} variants={slideUp} className="relative mx-auto w-full max-w-xs md:max-w-sm">
          <Image
            src="/shop-window.jpg"
            alt={`Jackets and coats on mannequins in the window of ${shop.name}`}
            width={361}
            height={640}
            sizes="(min-width: 768px) 384px, 320px"
            className="h-auto w-full rounded-3xl shadow-xl shadow-pink-200"
          />
          <motion.p
            className="absolute right-4 top-6 rounded-full bg-white px-4 py-2 font-bold text-pink-700 shadow-lg"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Since 2021
          </motion.p>
        </motion.div>
        <motion.div {...inView} variants={slideUp}>
          <p className="text-sm font-semibold uppercase tracking-wider text-pink-700">Our Story</p>
          <h2 className="mt-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Trendsetting <span className="gradient-text">in the Hills</span>
          </h2>
          <p className="mt-6 rounded-2xl bg-white p-6 text-xl font-semibold leading-relaxed text-gray-900 shadow-lg shadow-pink-100">
            <span className="block text-base text-pink-700">Our vision</span>
            To provide fashionable, high-quality clothes at affordable prices.
          </p>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-700">
            {story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>Find us in Main Bazar, Sanjauli, under the lit-up Cat Girl sign.</p>
          </div>
          <motion.a href={shop.maps} className={`${pinkButton} mt-8 px-8 py-4 text-lg`} {...press}>
            Find Us on Google Maps
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

function QuestionsSection() {
  return (
    <section id="questions" className="bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <Heading eyebrow="Good to Know" title="Your Questions," accent="Answered" />
        <div className="space-y-4">
          {questions.map((item) => (
            <div key={item.q} className="rounded-3xl border border-pink-100 bg-gradient-to-br from-pink-50 to-white p-6">
              <h3 className="text-lg font-bold text-gray-900">{item.q}</h3>
              <p className="mt-2 leading-relaxed text-gray-700">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const info = [
    { icon: "📍", label: "Address", value: address, href: shop.maps },
    { icon: "📱", label: "WhatsApp", value: shop.phoneDisplay, href: whatsappBase },
    { icon: "📧", label: "Email", value: shop.email, href: `mailto:${shop.email}` },
  ];
  const social = [
    { name: "Instagram", href: shop.instagram },
    { name: "Facebook", href: shop.facebook },
  ];

  return (
    <section id="contact" className="overflow-hidden bg-gradient-to-b from-pink-50 to-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="Get In Touch" title="We’d Love to" accent="Hear From You" />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div {...inView} variants={slideUp} className="space-y-8">
            <MessageForm className="rounded-3xl border border-pink-100 bg-white p-6 shadow-xl shadow-pink-100/50 sm:p-8">
              <label htmlFor="message" className="text-xl font-bold text-gray-900">
                What are you looking for?
              </label>
              <textarea
                id="message"
                name="text"
                required
                rows={5}
                placeholder="For example: a winter jacket in size M"
                className="mt-4 w-full rounded-xl border border-gray-400 bg-white px-4 py-3 text-lg placeholder:text-gray-600"
              />
              <button type="submit" className={`${pinkButton} mt-4 w-full cursor-pointer px-8 py-4 text-lg`}>
                Send on WhatsApp
              </button>
              <p className="mt-3 text-gray-700">WhatsApp opens with your message. Press send there to reach us.</p>
            </MessageForm>
            <Image
              src="/shop-front.jpg"
              alt={`${shop.name} shop front and signs in Main Bazar, Sanjauli`}
              width={590}
              height={390}
              sizes="(min-width: 1024px) 550px, 100vw"
              className="h-auto w-full rounded-3xl"
            />
          </motion.div>

          <motion.div {...inView} variants={slideUp} className="space-y-8">
            <address className="rounded-3xl border border-pink-100 bg-white p-6 not-italic shadow-xl shadow-pink-100/50 sm:p-8">
              <h3 className="mb-6 text-xl font-bold text-gray-900">Contact Information</h3>
              <div className="space-y-5">
                {info.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                    <div className="min-w-0">
                      <div className="text-gray-600">{item.label}</div>
                      <a
                        href={item.href}
                        className="inline-flex min-h-11 items-center font-medium wrap-anywhere text-gray-900 underline decoration-pink-400 underline-offset-4 hover:text-pink-700"
                      >
                        {item.value}
                      </a>
                    </div>
                  </div>
                ))}
                <div className="flex items-start gap-4">
                  <span className="text-2xl" aria-hidden="true">⏰</span>
                  <div>
                    <div className="text-gray-600">Opening hours</div>
                    {shop.hours.map((h) => (
                      <div key={h.label} className="font-medium text-gray-900">
                        {h.label}, {h.time}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </address>
            <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-xl shadow-pink-100/50 sm:p-8">
              <h3 className="mb-6 text-xl font-bold text-gray-900">Follow Us</h3>
              <div className="flex flex-wrap gap-4">
                {social.map((item) => (
                  <motion.a key={item.name} href={item.href} className={`${pinkButton} px-6`} {...press}>
                    {item.name}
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

function Footer() {
  return (
    <footer className="bg-gray-900 px-4 py-12 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Image src="/logo-white.svg" alt="" width={656} height={240} loading="eager" className="h-16 w-auto self-start" />
        <p className="leading-relaxed text-gray-300 md:text-right">
          {shop.name}
          <br />
          {address}
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <HeroSection />
        <div>
          <CollectionSection />
          <VideoSection />
          <FeaturesSection />
          <AboutSection />
          <QuestionsSection />
          <ContactSection />
          {/* Phones only: the header scrolls away there, so this keeps WhatsApp in reach. Sticky inside this
              wrapper, so it never covers the hero buttons or the footer. */}
          <a
            href={askAnything}
            aria-label="Message us on WhatsApp"
            className="sticky bottom-4 z-40 -mt-14 ml-auto mr-4 flex h-14 w-14 items-center justify-center rounded-full bg-pink-600 text-white shadow-lg shadow-pink-900/30 ring-2 ring-white md:hidden"
          >
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
              <path d="M8.5 10h7M8.5 13.5h4.5" />
            </svg>
          </a>
        </div>
      </main>
      <Footer />
    </MotionConfig>
  );
}
