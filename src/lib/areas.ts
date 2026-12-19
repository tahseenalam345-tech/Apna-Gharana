import type { Property } from "./data";
const U = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=70`;
export interface AreaInfo {
  slug: string; name: string; tagline: string; image: string;
  about: string; highlights: string[]; match: (p: Property) => boolean;
}
export const AREAS: AreaInfo[] = [
  { slug: "new-metro-city", name: "New Metro City", tagline: "Kharian & Sarai Alamgir",
    image: U("photo-1600585154340-be6161a56a0c"),
    about: "New Metro City is the fastest-growing housing scheme on the Kharian–Sarai Alamgir side, with a wide main boulevard, planned blocks and strong demand for houses, plots and commercial property.",
    highlights: ["Main Boulevard commercial", "Planned blocks & parks", "Houses, plots & shops", "Strong investment demand"],
    match: (p) => p.area === "New Metro City" },
  { slug: "grand-city-kharian", name: "Grand City Kharian", tagline: "Kharian",
    image: U("photo-1613490493576-7fde63acd811"),
    about: "Grand City Kharian is a premium gated community with developed sectors, lakeside views and executive houses — a top choice for families and overseas Pakistanis.",
    highlights: ["Gated premium community", "Developed sectors", "Lake & parks", "Executive houses"],
    match: (p) => p.area === "Grand City" },
  { slug: "kharian-cantt", name: "Kharian Cantt", tagline: "Kharian",
    image: U("photo-1568605114967-8130f3a36994"),
    about: "Kharian Cantt offers established, secure neighbourhoods close to schools, bazaars and daily facilities — popular for family homes and rental property.",
    highlights: ["Established neighbourhoods", "Near schools & bazaar", "Family homes", "Good rental demand"],
    match: (p) => p.area === "Kharian Cantt" },
  { slug: "sarai-alamgir", name: "Sarai Alamgir", tagline: "Main GT Road",
    image: U("photo-1449844908441-8829872d2607"),
    about: "Sarai Alamgir sits on Main GT Road by the Jhelum river, with active commercial markets and growing residential demand across houses, plots and shops.",
    highlights: ["Main GT Road access", "Active commercial markets", "River-side location", "Houses & plots"],
    match: (p) => p.city === "Sarai Alamgir" },
  { slug: "main-gt-road", name: "Main GT Road", tagline: "Kharian & Sarai Alamgir",
    image: U("photo-1465447142348-e9952c393450"),
    about: "Main GT Road frontage means maximum visibility and footfall — the best belt for shops, plazas, offices and long-term commercial investment.",
    highlights: ["Maximum visibility", "Shops & plazas", "High footfall", "Commercial investment"],
    match: (p) => p.area === "Main GT Road" || p.area === "GT Road Belt" },
];
export const getArea = (slug: string) => AREAS.find((a) => a.slug === slug) ?? null;
