"use client";
import { partfolioInfo } from "./variables";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import ContentSection from "@/components/ContentSection";
import Footer from "@/components/Footer";
import BackgroundOrbs from "@/components/BackgroundOrbs";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <BackgroundOrbs />

      <div className="relative z-10 container mx-auto px-6 py-12">
        <Header />
        <Navigation />
        <ContentSection />
        <Footer />
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}