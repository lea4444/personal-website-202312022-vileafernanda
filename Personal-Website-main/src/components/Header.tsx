import Image from "next/image";

export default function Header() {
  return (
    <header className="flex gap-x-8 flex-col md:flex-row items-center md:items-start">
      <div className="w-[120px] h-[120px] relative">
        <Image
          className="rounded-full object-cover"
          src="/lea.png"
          alt="Foto Vilea Fernanda"
          fill
          sizes="120px"
        />
      </div>
      <div>
        <h1 className="text-3xl font-medium text-zinc-900 dark:text-zinc-50 mb-1.5">
          Vilea Fernanda
        </h1>
        <h2 className="text-lg font-light text-zinc-500 dark:text-zinc-300">
          Mahasiswa Teknik Informatika
        </h2>
        <div className="flex gap-x-6 mt-6 flex-col md:flex-row gap-y-2">
          <span className="text-zinc-500 dark:text-zinc-300">
            STITEK Bontang
          </span>
        </div>
      </div>
    </header>
  );
}