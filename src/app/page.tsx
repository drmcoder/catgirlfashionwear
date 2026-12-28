import Image, { getImageProps } from "next/image";
import { MessageForm } from "./message-form";
import { address, shop, whatsapp, whatsappBase } from "./shop";

const pinkButton =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-pink-600 bg-gradient-to-r from-pink-600 to-rose-600 text-center font-semibold text-white shadow-lg shadow-pink-500/30";
const outlineButton =
  "inline-flex min-h-12 items-center justify-center rounded-full border-2 border-pink-600 bg-white text-center font-semibold text-pink-700";
const press = "transition motion-safe:hover:scale-105 motion-safe:active:scale-95";
const lift = "transition-transform duration-300 motion-safe:hover:-translate-y-2.5";
const askAnything = whatsapp(`Hi ${shop.name}, I have a question.`);

const nav = [
  { label: "Home", href: "#home" },
  { label: "Collection", href: "#collection" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// Line icons drawn to match the logo: one stroke, round ends
const icons = {
  tag: "M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9zM7.5 7.5h.01",
  chat: "M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5zM8.5 10h7M8.5 13.5h4.5",
  pin: "M12 21s7-6.3 7-11.5a7 7 0 1 0-14 0C5 14.7 12 21 12 21zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5V12l3 2",
  mail: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3.5 6.5 12 13l8.5-6.5",
};

function Icon({ name, className }: { name: keyof typeof icons; className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}

const features = [
  { icon: "tag", title: "Affordable prices", description: "Fashionable, high-quality clothes" },
  { icon: "chat", title: "Ask on WhatsApp", description: "Price, size and colour" },
  { icon: "pin", title: "Easy to find", description: "Main Bazar, Sanjauli" },
  { icon: "clock", title: "Open all week", description: "Sunday from 2 pm" },
] as const;

// Photos from the owner. No prices or materials here unless the owner confirms them.
const winter = [
  { name: "Heart Cardigan", photo: "heart-cardigan" },
  { name: "1949 Sweatshirt", photo: "grey-1949-sweatshirt" },
  { name: "Denim Jacket, Soft Collar", photo: "denim-jacket-soft-collar" },
  { name: "Black Puffer Jacket", photo: "black-puffer-jacket" },
  { name: "Cream Jacket, Brown Collar", photo: "cream-toggle-jacket" },
  { name: "Red Zip Hoodie", photo: "red-zip-hoodie" },
  { name: "Beige Belted Jacket", photo: "beige-belted-jacket" },
  { name: "Red Puffer Jacket", photo: "red-puffer-jacket" },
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
    <div className="mb-12 text-center md:mb-16">
      <p className="reveal text-sm font-semibold uppercase tracking-wider text-pink-700">
        {eyebrow}
      </p>
      <h2 className="reveal mt-4 text-4xl font-bold text-gray-900 md:text-5xl">
        {title} <span className="gradient-text">{accent}</span>
      </h2>
    </div>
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
        <a href={askAnything} className={`${pinkButton} px-5 ${press}`}>
          WhatsApp us
        </a>
      </div>
    </header>
  );
}

const sparkles = [
  [10, 15], [85, 20], [25, 45], [70, 35], [45, 90], [15, 65], [90, 55], [35, 8], [60, 78], [80, 85],
];

const heroPhotos = [
  { photo: "white-button-top", alt: "White button top", tilt: "-rotate-6" },
  { photo: "heart-cardigan", alt: "Cream cardigan with red hearts", tilt: "z-10 -translate-y-3" },
  { photo: "red-zip-hoodie", alt: "Red zip hoodie", tilt: "rotate-6" },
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
          <div
            key={i}
            className="sparkle absolute h-2 w-2 rounded-full bg-pink-300"
            style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${i * 0.2}s` }}
          />
        ))}
        <div
          className="drift absolute left-10 top-20 h-32 w-32 rounded-full bg-pink-200 opacity-30 blur-xl"
        />
        <div
          className="drift-back absolute bottom-20 right-10 h-48 w-48 rounded-full bg-rose-300 opacity-30 blur-xl"
        />
      </div>

      <div className="hero-enter relative z-10 mx-auto grid w-full max-w-6xl gap-x-12 gap-y-8 text-center lg:grid-cols-2 lg:text-left">
        <div className="lg:self-end">
          {/* Decorative: the header logo already names the shop. The SVG animates itself and stops for reduced motion. */}
          <Image
            src="/logo-animated.svg"
            alt=""
            width={264}
            height={254}
            loading="eager"
            className="mx-auto h-20 w-auto md:h-28 lg:mx-0"
          />
          <h1 className="mt-4 font-bold tracking-tight">
            <span className="block text-5xl text-gray-900 md:text-7xl lg:text-6xl xl:text-7xl">Unleash Your</span>
            <span className="gradient-text block pb-2 text-5xl md:text-7xl lg:text-6xl xl:text-7xl">Inner Cat Girl</span>
            <span className="mt-2 block text-xl tracking-normal text-gray-800 md:text-2xl">
              Fashion store in Sanjauli, Shimla
            </span>
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-gray-700 md:text-xl">
            Fashionable, high-quality clothes at affordable prices.
          </p>
        </div>
        <div className="mx-auto flex w-full max-w-sm items-center justify-center pt-3 lg:row-span-2 lg:max-w-none lg:self-center">
          {heroPhotos.map((item) => (
            <Image
              key={item.photo}
              src={`/products/${item.photo}.jpg`}
              alt={item.alt}
              width={480}
              height={600}
              loading="eager"
              sizes="(min-width: 1024px) 230px, 140px"
              className={`relative -mx-2 h-auto w-[36%] rounded-2xl border-4 border-white shadow-xl shadow-pink-300/50 lg:rounded-3xl ${item.tilt}`}
            />
          ))}
        </div>
        <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
          <a href="#collection" className={`${pinkButton} px-8 py-4 text-lg ${press}`}>
            Explore Collection
          </a>
          <a href={askAnything} className={`${outlineButton} px-8 py-4 text-lg ${press}`}>
            Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

// Products shown per season before the "Show more" button. With the first one large,
// five fill the grid exactly on phones (2 columns) and on desktop (4 columns).
const FIRST = 5;

function ProductGrid({ products, feature = false }: { products: { name: string; photo: string }[]; feature?: boolean }) {
  return (
    <ul
      className={`grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 ${feature ? "[&>:first-child]:col-span-2 lg:[&>:first-child]:row-span-2" : ""}`}
    >
      {products.map((product, i) => (
        <li key={product.photo} className={`reveal-pop ${lift}`}>
          <a
            href={whatsapp(`Hi ${shop.name}, what is the price of the "${product.name}" on your website? Which sizes do you have?`)}
            className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-xl shadow-pink-100/50"
          >
            <span className={`relative block overflow-hidden ${feature && i === 0 ? "aspect-square lg:aspect-auto lg:min-h-0 lg:flex-1" : ""}`}>
              <Image
                src={`/products/${product.photo}.jpg`}
                alt={`${product.name} at ${shop.name}`}
                width={480}
                height={600}
                sizes={feature && i === 0 ? "(min-width: 1024px) 560px, 100vw" : "(min-width: 1024px) 270px, 50vw"}
                className={`w-full transition-transform duration-300 group-hover:scale-105 ${feature && i === 0 ? "h-full object-cover lg:absolute lg:inset-0" : "h-auto"}`}
              />
            </span>
            <span className={`flex flex-col justify-between gap-3 p-4 ${feature && i === 0 ? "" : "grow"}`}>
              <span className="font-bold text-gray-900 sm:text-lg">{product.name}</span>
              <span className={`${outlineButton} px-4 transition-colors group-hover:bg-pink-50`}>Ask Price</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function CollectionSection() {
  return (
    <section id="collection" className="bg-gradient-to-b from-white to-pink-50 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="Our Collection" title="Women’s Jackets, Tops and" accent="Jeans in Sanjauli" />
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
            <ProductGrid products={season.products.slice(0, FIRST)} feature />
            {season.products.length > FIRST && (
              <details className="group/more mt-8 text-center">
                <summary className={`${outlineButton} cursor-pointer list-none px-8 text-lg [&::-webkit-details-marker]:hidden`}>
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
          <a href={shop.instagram} className={`${pinkButton} px-8 py-4 text-lg ${press}`}>
            See More on Instagram
          </a>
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

// <video poster> skips next/image, so ask it for the resized, compressed URL
function poster(clip: (typeof clips)[number]) {
  return getImageProps({
    src: `/videos/${clip.file}.jpg`,
    alt: "",
    width: Math.round(clip.width / 2),
    height: Math.round(clip.height / 2),
  }).props.src;
}

function VideoSection() {
  return (
    <section id="videos" className="bg-pink-50 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="See the Shop" title="Step Inside" accent="Our Sanjauli Shop" />
        <div className="grid items-center gap-8 lg:grid-cols-3">
          {clips.map((clip) => (
            <figure key={clip.file} className={`reveal ${clip.wrap}`}>
              <video
                controls
                loop
                muted
                playsInline
                preload="none"
                poster={poster(clip)}
                width={clip.width}
                height={clip.height}
                aria-label={clip.label}
                className="h-auto w-full rounded-3xl shadow-xl shadow-pink-200"
              >
                <source src={`/videos/${clip.file}.mp4`} type="video/mp4" />
              </video>
              <figcaption className="mt-4 text-center text-lg font-medium text-gray-700">{clip.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="border-y border-pink-100 bg-white px-4 py-8">
      <h2 className="sr-only">Why shop with us</h2>
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
        {features.map((feature) => (
          <li key={feature.title} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <Icon name={feature.icon} className="h-8 w-8 text-pink-600" />
            <div>
              <h3 className="font-bold text-gray-900">{feature.title}</h3>
              <p className="text-gray-700">{feature.description}</p>
            </div>
          </li>
        ))}
      </ul>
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
    <section id="about" className="overflow-clip bg-pink-50 px-4 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="reveal relative mx-auto w-full max-w-xs md:max-w-sm">
          <Image
            src="/shop-window.jpg"
            alt={`Jackets and coats on mannequins in the window of ${shop.name}`}
            width={361}
            height={640}
            sizes="(min-width: 768px) 384px, 320px"
            className="h-auto w-full rounded-3xl shadow-xl shadow-pink-200"
          />
          <p
            className="bob absolute right-4 top-6 rounded-full bg-white px-4 py-2 font-bold text-pink-700 shadow-lg"
          >
            Since 2021
          </p>
        </div>
        <div className="reveal">
          <p className="text-sm font-semibold uppercase tracking-wider text-pink-700">Our Story</p>
          <h2 className="mt-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Trendsetting <span className="gradient-text">in the Hills</span>
          </h2>
          <p className="mt-6 rounded-2xl bg-white p-6 text-xl font-semibold leading-relaxed text-gray-900 shadow-lg shadow-pink-100">
            <span className="block text-base text-pink-700">Our vision</span>
            To provide fashionable, high-quality clothes at affordable prices.
          </p>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-700">
            {story.slice(0, 2).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <details className="group/story">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center font-semibold text-pink-700 underline underline-offset-4 [&::-webkit-details-marker]:hidden">
                <span className="group-open/story:hidden">Read our full story</span>
                <span className="hidden group-open/story:inline">Show less</span>
              </summary>
              <div className="mt-2 space-y-4">
                {story.slice(2).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </details>
          </div>
          <a href={shop.maps} className={`${pinkButton} mt-8 px-8 py-4 text-lg ${press}`}>
            Find Us on Google Maps
          </a>
        </div>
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
            <details key={item.q} className="group/q rounded-2xl border border-pink-100 bg-pink-50">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-bold text-gray-900">{item.q}</h3>
                <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-pink-700 group-open/q:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-gray-700">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const info = [
    { icon: "pin", label: "Address", value: address, href: shop.maps },
    { icon: "chat", label: "WhatsApp", value: shop.phoneDisplay, href: whatsappBase },
    { icon: "mail", label: "Email", value: shop.email, href: `mailto:${shop.email}` },
  ] as const;
  const social = [
    { name: "Instagram", href: shop.instagram },
    { name: "Facebook", href: shop.facebook },
  ];

  return (
    <section id="contact" className="overflow-clip bg-gradient-to-b from-pink-50 to-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="Get In Touch" title="We’d Love to" accent="Hear From You" />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="reveal space-y-8">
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
          </div>

          <div className="reveal space-y-8">
            <address className="rounded-3xl border border-pink-100 bg-white p-6 not-italic shadow-xl shadow-pink-100/50 sm:p-8">
              <h3 className="mb-6 text-xl font-bold text-gray-900">Contact Information</h3>
              <div className="space-y-5">
                {info.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <Icon name={item.icon} className="h-7 w-7 text-pink-600" />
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
                  <Icon name="clock" className="h-7 w-7 text-pink-600" />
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
                  <a key={item.name} href={item.href} className={`${pinkButton} px-6 ${press}`}>
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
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
    <>
      <Navbar />
      <main>
        <HeroSection />
        <div>
          <FeaturesSection />
          <CollectionSection />
          <VideoSection />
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
            <Icon name="chat" className="h-7 w-7" />
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
