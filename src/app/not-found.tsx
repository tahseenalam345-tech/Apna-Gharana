import Link from "next/link";
export default function NotFound(){ return <section className="mx-auto max-w-2xl px-4 py-16 text-center">
  <h1 className="font-serif text-3xl text-teal-dark">Property Not Found</h1>
  <p className="text-sage mt-2">This listing does not exist or has already been sold.</p>
  <Link href="/properties" className="inline-block mt-5 btn-liquid px-5 py-2.5 rounded-full font-semibold">View All Properties</Link>
</section>; }
