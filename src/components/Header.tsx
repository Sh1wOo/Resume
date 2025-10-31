import { partfolioInfo } from "@/app/variables";
import ProfileImage from "./ProfileImage";
import SocialLinks from "./SocialLinks";

export default function Header() {
  return (
    <header className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 mb-8 border border-white/20 shadow-2xl">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <ProfileImage />

        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-bold text-white mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
            {partfolioInfo.myFIO}
          </h1>
          <p className="text-xl text-purple-200 mb-4">
            {partfolioInfo.myJob}
          </p>
          <p className="text-white/80 mb-6 max-w-2xl">
            {partfolioInfo.info}
          </p>

          <SocialLinks />
        </div>
      </div>
    </header>
  );
}