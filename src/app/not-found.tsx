import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="white" />

      <main className="flex-1 bg-[#FAF5DC]/60 flex items-center justify-center py-24 px-5">
        <div className="text-center max-w-lg">
          <p className="font-serif text-[96px] sm:text-[128px] leading-none text-[#EFE096]">
            404
          </p>
          <h1 className="mt-2 font-serif text-[32px] sm:text-[42px] text-[#1E3536] uppercase">
            PAGE NOT FOUND
          </h1>
          <p className="mt-3 text-[14.5px] leading-relaxed text-[#526162]">
            The page you are looking for may have been moved or does not exist.
            Let us help you find your way back.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="bg-[#F17C53] hover:bg-[#df6840] text-white text-[14px] font-medium px-7 py-3.5 transition-colors"
            >
              Return Home
            </Link>
            <Link
              href="/contact"
              className="border border-[#1E3536]/25 hover:border-[#F17C53] text-[#1E3536] text-[14px] px-7 py-3.5 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
