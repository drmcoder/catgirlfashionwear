// Single source for the shop's facts: page, metadata, structured data and sitemap all read from here.
// Only add facts the owner has confirmed.
export const shop = {
  // Same name as the shop sign, Facebook and Instagram
  name: "Cat Girl Fashion Store",
  alternateName: "CatGirl Fashion Wear",
  url: "https://catgirlfashion.co.in",
  email: "manojthakur6796@gmail.com",
  phone: "+919882715421",
  phoneDisplay: "+91 98827 15421",
  facebook: "https://www.facebook.com/CATGIRLFASHIONSTORE/",
  instagram: "https://www.instagram.com/catgirl.fashionstore/",
  instagramName: "@catgirl.fashionstore",
  street: "Khalsa Niwas, Main Bazar, Sanjauli",
  city: "Shimla",
  region: "Himachal Pradesh",
  postalCode: "171006",
  // 24-hour times for structured data; label and time are what visitors read
  hours: [
    {
      label: "Monday to Saturday",
      time: "9 am to 9 pm",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "21:00",
    },
    { label: "Sunday", time: "2 pm to 9 pm", days: ["Sunday"], opens: "14:00", closes: "21:00" },
  ],
} as const;

export const address = `${shop.street}, ${shop.city}, ${shop.region} ${shop.postalCode}, India`;

export const description =
  "Cat Girl Fashion Store in Main Bazar, Sanjauli, Shimla. Winter jackets, coats, hoodies, sweatshirts, jeans and tops. WhatsApp +91 98827 15421.";

export const whatsappBase = `https://wa.me/${shop.phone.slice(1)}`;

export function whatsapp(text: string) {
  return `${whatsappBase}?text=${encodeURIComponent(text)}`;
}
