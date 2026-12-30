"use client";
import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white pt-[2px]">
      {/* Main container with relative positioning */}
      <div className="relative">
        {/* Video Section at the top */}
        <section
          className="relative w-full bg-[#00418d] text-white overflow-hidden"
          style={{ zIndex: 1 }}
        >
          {/* Background Video */}
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            poster="/images/homepage/banner_video.jpg"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className="max-w-7xl mx-auto px-6 pt-8 pb-16 relative z-10 pointer-events-none">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Assessments in Secure Centers
                </h1>
                {/* <p className="text-lg mb-8">
                  Interactive, fun, and personalized learning designed to boost
                  your knowledge effortlessly.
                </p> */}
                <Link
                  href="/services"
                  className="pointer-events-auto inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all"
                >
                  Get Started
                </Link>
              </div>

              {/* Globe Image positioned to the right of the text */}
              <div className="flex justify-center items-center">
                <Image
                  src="/images/homepage/home_globe.gif"
                  alt="SkillKwiz assessment platform"
                  width={600}
                  height={600}
                  className="w-full max-w-[240px] md:max-w-sm h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        <div>
          <Image
            src="/images/homepage/call-center.png"
            alt="Call center agents with headsets"
            width={1280}
            height={636}
            className="w-full h-auto"
          />
        </div>

        {/* SkillKwiz Tag - Positioned below the call center image */}
        <div className="relative" style={{ zIndex: 3 }}>
          <div className="bg-[#f6c648] text-[#00418d] py-4 px-6 inline-block transform sm:skew-x-12 sm:-ml-4">
            <div className="transform sm:-skew-x-12">
              <h2 className="text-xl font-bold">
                SkillKwiz – Verified Skills, Simplified Hiring
              </h2>
            </div>
          </div>

          {/* Letter Carousel - Added right after the SkillKwiz tag */}
          <div className="mt-8">
            <LetterCarousel />
          </div>
        </div>
      </div>

      {/* Rest of the content */}
      <div className="bg-white relative" style={{ zIndex: 3 }}>
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
