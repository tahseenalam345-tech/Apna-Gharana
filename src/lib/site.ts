export const SITE = {
  name: "Apna Gharana Real Estate & Builders",
  urdu: "اپنا گھرانہ",
  tagline: "Trust | Quality | Deal",
  urduLine: "آپ کے خوابوں کا گھر، ہمارا وعدہ",
  phone: "0323-1541588",
  whatsapp: "923231541588",
  phone2: "0303-8151233",
  whatsapp2: "923038151233",
  email: "apnagharanaconsultant573@gmail.com",
  address: "Main Boulevard, New Metro City, Kharian & Sarai Alamgir",
  logo: "https://res.cloudinary.com/duo55lhwh/image/upload/f_auto,q_auto,w_256/v1797651857/apna-gharana/hjff5yek6w8kygaxm2xt.jpg",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://apna-gharana.vercel.app",
};
export const wa = (msg: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
export const fmtPKR = (n: number) =>
  n >= 10000000 ? `Rs ${(n / 10000000).toFixed(2).replace(/\.?0+$/, "")} Crore`
  : n >= 100000 ? `Rs ${(n / 100000).toFixed(1).replace(/\.0$/, "")} Lakh`
  : `Rs ${n.toLocaleString("en-PK")}`;
export const sizeLabel = (m: number) => m >= 20 && m % 20 === 0 ? `${m / 20} Kanal` : `${m} Marla`;
