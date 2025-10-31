import { partfolioInfo } from "@/app/variables";
import Image from "next/image";

export default function ProfileImage() {
  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000"></div>
      <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white/30">
        <Image
          src={partfolioInfo.avatar}
          alt={partfolioInfo.myFIO}
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
}