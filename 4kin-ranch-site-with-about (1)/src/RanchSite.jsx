import React from "react";
import { motion } from "framer-motion";
import { Leaf, Recycle, Sprout, SunMedium, Feather, MapPin, Mail } from "lucide-react";

const IMAGES = [
  "https://source.unsplash.com/1600x900/?katahdin,sheep,pasture",
  "https://source.unsplash.com/1600x900/?sheep,flock,grass",
  "https://source.unsplash.com/1600x900/?chickens,pasture,tractor",
  "https://source.unsplash.com/1600x900/?sheep,chickens,field",
  "https://source.unsplash.com/1600x900/?regenerative,agriculture,grass",
  "https://source.unsplash.com/1600x900/?farm,permaculture,meadow"
];

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl shadow-lg bg-white/70 backdrop-blur p-6 ${className}`}>{children}</div>
);

const Section = ({ id, children }) => (
  <section id={id} className="max-w-6xl mx-auto px-4 md:px-8 py-16">{children}</section>
);

const Feature = ({ icon: Icon, title, children }) => (
  <div className="flex items-start gap-4">
    <div className="p-3 rounded-xl shadow bg-white/70"><Icon className="w-6 h-6" /></div>
    <div>
      <h4 className="font-semibold text-lg mb-1">{title}</h4>
      <p className="text-slate-700 leading-relaxed">{children}</p>
    </div>
  </div>
);

export default function RanchSite() {
  return (
    <div className="min-h-screen w-full text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="font-bold tracking-tight text-xl">4Kin Ranch</a>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#approach" className="hover:underline">Approach</a>
            <a href="#stacking" className="hover:underline">Flock + Fowl</a>
            <a href="#gallery" className="hover:underline">Gallery</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <div id="home" className="relative">
        <img src={IMAGES[0]} alt="Katahdin sheep on pasture" className="w-full h-[64vh] md:h-[80vh] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-6xl mx-auto px-4 md:px-8 w-full pb-10">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Card className="max-w-2xl">
                <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-3">
                  4Kin Ranch — Regenerative Ranching with Katahdin Sheep & Chickens
                </h1>
                <p className="text-slate-700 text-base md:text-lg">
                  Founded by Ryan Bigelow, we run hair sheep and chickens as one working system—stacking animals, cycling nutrients,
                  and letting biology do the heavy lifting. It’s practical permaculture designed to heal the land.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Approach */}
      <Section id="approach">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <img src={IMAGES[1]} alt="Sheep moving through tall grass" className="rounded-2xl shadow-lg w-full h-80 object-cover" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Permaculture, but make it ranching</h2>
            <p className="text-slate-700 leading-relaxed mb-6">
              Short grazes, long rest, maximum living roots, constant cover. Sheep trim forbs; birds shred manure, peck pests, and spread fertility.
              The result is tighter cycles, more diversity, and soil that holds water like a sponge.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              <Feature icon={Leaf} title="Living Cover">No bare ground—photosynthesis powers the whole ranch.</Feature>
              <Feature icon={Recycle} title="Nutrient Cycling">Chickens claw and scatter manure, closing the loop.</Feature>
              <Feature icon={Sprout} title="Root-Driven Recovery">Plants rebuild roots, sequester carbon, outcompete weeds.</Feature>
              <Feature icon={SunMedium} title="Low-Input Resilience">Katahdins shed, lamb easily, and thrive on pasture.</Feature>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Stacking */}
      <Section id="stacking">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Flock + Fowl: smarter together</h2>
            <p className="text-slate-700 leading-relaxed mb-6">
              We graze sheep through a paddock, then bring birds behind them. Chickens work on fly larvae, ticks, and seed heads.
              Less parasite pressure, better regrowth, and cleaner ground.
            </p>
            <ul className="space-y-3 text-slate-700">
              <li className="flex items-start gap-3"><Feather className="w-5 h-5 mt-1" />Chickens spread nutrients and break manure caps.</li>
              <li className="flex items-start gap-3"><Feather className="w-5 h-5 mt-1" />Mobile coops trail the flock—everything moves.</li>
              <li className="flex items-start gap-3"><Feather className="w-5 h-5 mt-1" />Pasture stays diverse—grasses, clovers, forbs.</li>
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <img src={IMAGES[2]} alt="Chickens following the flock" className="rounded-2xl shadow-lg w-full h-80 object-cover" />
          </motion.div>
        </div>
      </Section>


      {/* About */}
      <Section id="about">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <img src="https://source.unsplash.com/800x600/?farmer,pasture" alt="Ryan Bigelow at 4Kin Ranch" className="rounded-2xl shadow-lg w-full h-80 object-cover" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">About Ryan Bigelow</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              I founded 4Kin Ranch with a simple mission: heal the land while producing healthy, sustainable food.
              Growing up with a deep appreciation for nature and livestock, I discovered that Katahdin sheep and
              pastured chickens could work together in a way that benefits the soil, the animals, and the community.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Today, I’m proud to manage our pastures using regenerative and permaculture principles—creating a landscape
              that’s more resilient each season. My goal is to leave the land better than I found it and inspire others
              to do the same.
            </p>
          </motion.div>
        </div>
      </Section>

      {/* Gallery */}
      <Section id="gallery">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">From the Pastures</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {IMAGES.map((src, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.05 }}>
              <img src={src} alt={`Ranch ${i + 1}`} className="w-full h-60 object-cover rounded-2xl shadow-md" />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact">
        <div className="grid md:grid-cols-2 gap-10">
          <Card>
            <h3 className="text-xl font-bold mb-2">Visit 4Kin Ranch</h3>
            <p className="text-slate-700 mb-4">
              Want to see regenerative ranching up close? We host pasture walks and field days—reach out to connect.
            </p>
            <div className="flex flex-col gap-3 text-sm text-slate-700">
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4" />Southwestern Kentucky</div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4" />ryan@4kinranch.com</div>
            </div>
          </Card>
          <div className="rounded-2xl h-64 md:h-auto overflow-hidden shadow-lg">
            <img src={IMAGES[4]} alt="Healthy pasture" className="w-full h-full object-cover" />
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-4 md:px-8 text-sm text-slate-600 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} 4Kin Ranch | Ryan Bigelow</p>
          <div className="flex gap-4">
            <a href="#approach" className="hover:underline">Approach</a>
            <a href="#stacking" className="hover:underline">Flock + Fowl</a>
            <a href="#gallery" className="hover:underline">Gallery</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
