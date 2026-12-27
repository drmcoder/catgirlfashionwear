import Image from "next/image";
import { MessageForm } from "./message-form";
import { address, description, shop, whatsapp, whatsappBase } from "./shop";

const button =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold transition-colors";
const primary = `${button} bg-brand-strong text-white hover:bg-foreground`;
const secondary = `${button} border-2 border-foreground hover:bg-foreground hover:text-white`;
const container = "mx-auto max-w-6xl px-5 sm:px-8";
const textLink =
  "inline-flex min-h-11 items-center break-all font-semibold text-brand-strong underline underline-offset-4 hover:text-foreground";

const askAnything = whatsapp("Hi Cat Girl Fashion Store, I have a question.");
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shop.name}, ${address}`)}`;

const nav = [
  { label: "Collection", href: "#collection" },
  { label: "Questions", href: "#questions" },
  { label: "Contact", href: "#contact" },
];

// Line drawings on a 100 x 100 grid, same round stroke as the logo
const garments = [
  {
    name: "Jackets",
    path: "M38 18L18 32L12 72H26L31 50V78H69V50L74 72H88L82 32L62 18M38 18L42 34L50 26L58 34L62 18M50 26V78M37 60H43M57 60H63",
  },
  {
    name: "Coats",
    path: "M38 12L20 24L14 62H27L31 42L27 90H73L69 42L73 62H86L80 24L62 12M38 12L50 40L62 12M50 40V90M35 64H42M58 64H65",
  },
  {
    name: "Hoodies",
    path: "M36 26L18 38L12 78H26L32 52V86H68V52L74 78H88L82 38L64 26M36 26Q34 10 50 10T64 26Q50 42 36 26ZM42 62H58L63 75H37Z",
  },
  {
    name: "Sweatshirts",
    path: "M37 20L18 32L12 78H26L32 50V84H68V50L74 78H88L82 32L63 20Q50 32 37 20ZM32 75H68",
  },
  {
    name: "Jeans",
    path: "M30 12H70L76 88H56L50 42L44 88H24ZM29 24H71",
  },
  {
    name: "Tops",
    path: "M35 20L13 35L23 52L32 47V86H68V47L77 52L87 35L65 20Q50 34 35 20Z",
  },
];

const questions = [
  {
    q: "Where is Cat Girl Fashion Store?",
    a: `Cat Girl Fashion Store is in ${address}.`,
  },
  {
    q: "What does Cat Girl Fashion Store sell?",
    a: "Winter jackets, coats, hoodies, sweatshirts, jeans and tops. Message the shop on WhatsApp to see what is in stock today.",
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ClothingStore",
      "@id": `${shop.url}/#store`,
      name: shop.name,
      alternateName: shop.alternateName,
      description,
      url: shop.url,
      logo: `${shop.url}/logo.png`,
      image: `${shop.url}/shop-sign.jpg`,
      telephone: shop.phone,
      email: shop.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: shop.street,
        addressLocality: shop.city,
        addressRegion: shop.region,
        postalCode: shop.postalCode,
        addressCountry: "IN",
      },
      openingHoursSpecification: shop.hours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
      sameAs: [shop.facebook, shop.instagram],
    },
    {
      "@type": "WebSite",
      "@id": `${shop.url}/#website`,
      name: shop.name,
      url: shop.url,
      inLanguage: "en-IN",
      publisher: { "@id": `${shop.url}/#store` },
    },
  ],
};

function Header() {
  return (
    <header className="z-20 border-b border-blush bg-white md:sticky md:top-0">
      <div className={`${container} flex flex-wrap items-center justify-between gap-x-3 py-2 md:gap-x-6`}>
        <a href="#top" className="inline-flex min-h-12 items-center">
          <Image
            src="/logo.svg"
            alt={shop.name}
            width={656}
            height={240}
            loading="eager"
            className="h-12 w-auto sm:h-14"
          />
        </a>
        <nav
          aria-label="Main"
          className="order-last -mx-3 flex w-full justify-between md:order-none md:mx-0 md:ml-auto md:w-auto md:gap-2"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center px-3 font-medium hover:text-brand-strong"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a href={askAnything} className={`${primary} max-sm:px-4`}>
          WhatsApp us
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={`${container} grid items-center gap-10 py-12 md:grid-cols-[3fr_2fr] md:py-20`}>
      <div>
        <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-7xl">
          Fashion store in Sanjauli, Shimla
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          {shop.name} sells winter jackets, coats, hoodies, sweatshirts,
          jeans and tops in Main Bazar, Sanjauli. Tell us what you are looking
          for on WhatsApp, or come and see us.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={askAnything} className={primary}>
            Message us on WhatsApp
          </a>
          <a href="#collection" className={secondary}>
            See what we sell
          </a>
        </div>
      </div>
      <Image
        src="/shop-window.jpg"
        alt="Jackets and coats on mannequins in the window of Cat Girl Fashion Store"
        width={361}
        height={640}
        sizes="(min-width: 768px) 340px, 288px"
        preload
        className="mx-auto h-auto w-full max-w-72 rounded-[2rem] md:max-w-[340px]"
      />
    </section>
  );
}

function Collection() {
  return (
    <section id="collection" className="bg-white py-16 md:py-24">
      <div className={container}>
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">On the rail</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
          Pick a type of clothing to ask about styles, sizes and prices on
          WhatsApp.
        </p>
        <ul className="mt-10 grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {garments.map((garment) => (
            <li key={garment.name} className="border-t-[6px] border-foreground px-1.5 sm:px-2">
              <a
                href={whatsapp(`Hi Cat Girl Fashion Store, please show me your ${garment.name}.`)}
                className="hanging group block text-center"
              >
                <svg viewBox="0 0 40 44" className="mx-auto h-11 w-10" fill="none" stroke="var(--brand)" strokeWidth={4} strokeLinecap="round" aria-hidden="true">
                  <path d="M12 12A8 8 0 1 1 20 20V44" />
                </svg>
                <span className="block rounded-3xl bg-blush px-2 pb-5 pt-6 transition-colors group-hover:bg-foreground group-hover:text-white">
                  <svg viewBox="0 0 100 100" className="mx-auto w-full max-w-24" fill="none" stroke="var(--brand)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={garment.path} />
                  </svg>
                  <span className="mt-4 block text-lg font-bold">{garment.name}</span>
                  <span className="block text-sm">Ask on WhatsApp</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section id="questions" className={`${container} grid gap-8 py-16 md:grid-cols-[2fr_3fr] md:py-24`}>
      <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
        Questions customers ask
      </h2>
      <div className="divide-y divide-brand/30">
        {questions.map((item) => (
          <div key={item.q} className="py-6 first:pt-0">
            <h3 className="text-xl font-bold">{item.q}</h3>
            <p className="mt-2 text-lg leading-relaxed text-muted">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-white py-16 md:py-24">
      <div className={`${container} grid gap-12 md:grid-cols-2`}>
        <div>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Visit or message us</h2>
          <Image
            src="/shop-sign.jpg"
            alt="Lit-up Cat Girl Fashion Store sign above the shop in Main Bazar, Sanjauli"
            width={361}
            height={361}
            sizes="320px"
            className="mt-8 h-auto w-full max-w-80 rounded-[2rem]"
          />
          <address className="mt-8 not-italic">
            <dl className="space-y-5 text-lg">
              <div>
                <dt className="text-base text-muted">Address</dt>
                <dd>
                  <span className="block font-semibold">{address}</span>
                  <a href={maps} className={textLink}>Find us on Google Maps</a>
                </dd>
              </div>
              <div>
                <dt className="text-base text-muted">Opening hours</dt>
                {shop.hours.map((h) => (
                  <dd key={h.label}>
                    <span className="font-semibold">{h.label}</span>, {h.time}
                  </dd>
                ))}
              </div>
              <div>
                <dt className="text-base text-muted">WhatsApp</dt>
                <dd><a href={whatsappBase} className={textLink}>{shop.phoneDisplay}</a></dd>
              </div>
              <div>
                <dt className="text-base text-muted">Email</dt>
                <dd><a href={`mailto:${shop.email}`} className={textLink}>{shop.email}</a></dd>
              </div>
              <div>
                <dt className="text-base text-muted">Instagram</dt>
                <dd><a href={shop.instagram} className={textLink}>{shop.instagramName}</a></dd>
              </div>
              <div>
                <dt className="text-base text-muted">Facebook</dt>
                <dd><a href={shop.facebook} className={textLink}>CAT GIRL Fashion Store</a></dd>
              </div>
            </dl>
          </address>
        </div>
        <MessageForm className="self-start rounded-3xl bg-blush p-6 sm:p-8">
          <label htmlFor="message" className="text-xl font-bold">
            What are you looking for?
          </label>
          <textarea
            id="message"
            name="text"
            required
            rows={5}
            placeholder="For example: a winter jacket in size M"
            className="mt-4 w-full rounded-2xl border-2 border-muted bg-white p-4 text-lg placeholder:text-muted"
          />
          <button type="submit" className={`${primary} mt-4 w-full cursor-pointer`}>
            Continue in WhatsApp
          </button>
          <p className="mt-3 text-base text-foreground">
            WhatsApp opens with your message. Press send there to reach us.
          </p>
        </MessageForm>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground py-10 text-white">
      <div className={`${container} flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between`}>
        <Image src="/logo-white.svg" alt="" width={656} height={240} loading="eager" className="h-16 w-auto self-start" />
        <p className="leading-relaxed sm:text-right">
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main>
        <Hero />
        <Collection />
        <Questions />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
