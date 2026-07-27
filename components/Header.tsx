import Image from "next/image";

export default function Header() {
  return (
    <header className="border-b border-white/60 bg-white/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl justify-center px-4 py-4 text-center sm:px-6 sm:py-5 lg:px-8">
        <Image
          src="/landing page Logo.png"
          alt="Digital King AI Marketing Expert"
          width={1200}
          height={902}
          priority
          className="mx-auto h-24 w-auto max-w-[96vw] sm:h-28 lg:h-36"
        />
      </div>
    </header>
  );
}
