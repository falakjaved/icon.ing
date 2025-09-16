import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 text-center">
      <h2 className="text-4xl font-extrabold text-blue-700">
        Crafting Clean & Modern Web Experiences 
      </h2>
      <p className="text-whitefile-600 max-w-xl">
        A minimal Next.js + Tailwind setup designed to be clean, fast, and developer-friendly. 
        Built with  by Falak.
      </p>
      <Image
        src="/icon.jpg"
        alt="Sample"
        width={500}
        height={350}
        className="rounded-xl shadow-lg border"
        priority
      />
    </div>
  );
}
