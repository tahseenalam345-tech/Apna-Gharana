import Link from "next/link";
export default function NotFound(){ return <section className="mx-auto max-w-2xl px-4 py-16 text-center">
  <h1 className="font-serif text-3xl text-teal-dark">Property nahi mili</h1>
  <p className="text-sage mt-2">Ye listing mojood nahi ya bik chuki hai.</p>
  <Link href="/properties" className="inline-block mt-5 bg-teal text-white px-5 py-2.5 rounded-full">Saari Properties Dekhen</Link>
</section>; }
