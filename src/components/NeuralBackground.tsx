"use client";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden">
      <ContainerScroll
        titleComponent={
          <div className="text-center space-y-6">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              <span className="text-[#2A4793]">Envoyez de l'argent</span>{" "}
              <span className="text-[#F7CE47]">en toute simplicité</span>
            </h1>

            <p className="text-lg opacity-90 max-w-xl mx-auto">
              Transférez de l'argent rapidement et en toute sécurité avec Cash Moov.
              Des frais transparents, des transferts instantanés.
            </p>

            {/* Boutons */}
            <div className="flex justify-center gap-4 mt-6 mb-10">
              <a href="" className="flex items-center w-48 h-14 gap-3 bg-[#2A4793] border-2 border-[#F7CE47] rounded-lg px-3 transition">
                <img src="src/assets/images/apple.png" alt="App Store" className="w-10 h-10" />
                <div className="text-white">
                  <p className="text-xs">Télécharger sur</p>
                  <p className="text-sm font-semibold">App Store</p>
                </div>
              </a>

              <a href="" className="flex items-center w-48 h-14 gap-3 bg-[#2A4793] border-2 border-[#F7CE47] rounded-lg px-3 transition">
                <img src="src/assets/images/playstore.png" alt="Google Play" className="w-10 h-10" />
                <div className="text-white">
                  <p className="text-xs">Télécharger sur</p>
                  <p className="text-sm font-semibold">Google Play</p>
                </div>
              </a>
            </div>
          </div>
        }
      >
        <img
          src="src/assets/images/phone.png"
          alt="hero"
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
