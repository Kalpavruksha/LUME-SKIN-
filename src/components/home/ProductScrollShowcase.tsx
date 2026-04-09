"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import Image from "next/image";

export default function ProductScrollShowcase() {
  return (
    <section className="bg-transparent w-full overflow-hidden -mt-20 md:-mt-32">
      <ContainerScroll
        titleComponent={
          <div className="mb-4">
            <h2 className="text-3xl md:text-5xl font-medium text-[var(--color-cream)] mb-2 tracking-tight">
              Science meets nature
            </h2>
            <h3 className="text-5xl md:text-[6rem] font-serif font-bold text-[var(--color-cream)] mt-1 leading-none tracking-tighter">
              Lumé Elixir
            </h3>
          </div>
        }
      >
        <div className="relative w-full h-full">
          <img
            src="https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt="Lumé Skin Products"
            className="w-full h-full rounded-2xl object-cover object-center"
            draggable={false}
          />
          {/* Subtle gradient overlay to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 rounded-2xl"></div>
          
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
            <div className="text-white backdrop-blur-md bg-black/20 p-4 md:p-6 rounded-xl border border-white/20">
              <p className="text-sm md:text-base font-semibold tracking-wider uppercase mb-1">Featured</p>
              <p className="text-xl md:text-3xl font-serif">Ageless Glow Serum</p>
            </div>
            
            <button className="hidden md:flex backdrop-blur-md bg-white/10 hover:bg-white/20 text-white border border-white/30 transition-all duration-300 px-6 py-3 rounded-full items-center gap-2 font-medium">
              Shop Collection
            </button>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}
