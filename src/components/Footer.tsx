import { partfolioInfo } from "@/app/variables";

export default function Footer() {
  return (
    <footer className="text-center text-white/60 mt-8">
      <p>© 2025 {partfolioInfo.myFIO}. Создано с ❤️ на Next.js</p>
    </footer>
  );
}