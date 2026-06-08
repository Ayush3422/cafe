"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Star,
  Clock,
  MapPin,
  Phone,
  Mail,
  Globe,
  ChevronDown,
} from "lucide-react";
import SplitText from "@/components/SplitText";
import Navbar from "@/components/Navbar";

gsap.registerPlugin(ScrollTrigger);

/* ─── Data ─── */
const FEATURED_ITEMS = [
  {
    name: "Velvet Espresso",
    desc: "A double shot of our signature dark roast with velvety crema.",
    price: "$3.50",
    image:
      "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80",
    badge: "Bestseller",
  },
  {
    name: "Classic Tiramisu",
    desc: "Espresso-soaked ladyfingers layered with mascarpone cream.",
    price: "$7.50",
    image:
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=600&q=80",
    badge: "Chef's Pick",
  },
  {
    name: "Matcha Green Latte",
    desc: "Ceremonial grade matcha whisked with organic oat milk.",
    price: "$5.50",
    image:
      "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80",
    badge: "New",
  },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Food Blogger",
    quote:
      "Velvet Brew has completely redefined what I expect from a café. The attention to detail in every cup is extraordinary.",
    stars: 5,
  },
  {
    name: "James Chen",
    role: "Regular Customer",
    quote:
      "This is my second home. The ambiance, the coffee, the pastries — everything here tells you that quality matters.",
    stars: 5,
  },
  {
    name: "Ananya Patel",
    role: "Interior Designer",
    quote:
      "Not only is the coffee incredible, but the space itself is a masterclass in warm, inviting design.",
    stars: 5,
  },
];

/* ─── Animated Section Wrapper ─── */
function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Main Component ─── */
export default function Home() {
  const storyRef = useRef<HTMLElement>(null);
  const storyTextRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax on hero image
    if (parallaxRef.current) {
      gsap.to(parallaxRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: parallaxRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }

    // Story section slide-in
    if (storyRef.current && storyTextRef.current) {
      gsap.fromTo(
        storyTextRef.current,
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: storyRef.current,
            start: "top 65%",
            end: "bottom 40%",
            scrub: 1,
          },
        }
      );
    }
  }, []);

  return (
    <main className="bg-coffee-900 text-cream font-inter overflow-hidden">
      <Navbar />

      {/* ═══════════════════════════ HERO ═══════════════════════════ */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <div ref={parallaxRef} className="absolute inset-0 z-0 scale-110">
          <img
            className="w-full h-full object-cover"
            src="/hero-bg.avif"
            alt="Coffee background"
          />
        </div>

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-900/70 via-black/50 to-coffee-900/90 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-coffee-900/40 to-transparent z-10" />

        {/* Decorative orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-warmOrange/5 rounded-full blur-3xl animate-pulse-glow z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-softGold/5 rounded-full blur-3xl animate-pulse-glow z-10" />

        {/* Hero Content */}
        <div className="relative z-20 text-center flex flex-col items-center px-6 max-w-5xl">
          {/* Tagline chip */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 px-6 py-2 border border-warmOrange/30 rounded-full bg-warmOrange/5 backdrop-blur-sm"
          >
            <span className="text-warmOrange text-sm font-inter tracking-[0.3em] uppercase">
              ✦ Artisan Coffee Since 2018 ✦
            </span>
          </motion.div>

          <SplitText
            text="Every Cup Tells a Story"
            className="font-playfair text-5xl sm:text-6xl md:text-8xl text-softGold mb-6 drop-shadow-lg leading-tight"
            delay={50}
            duration={1.25}
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            tag="h1"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-lg md:text-2xl font-cormorant max-w-2xl text-cream/80 mb-10 leading-relaxed"
          >
            Handcrafted coffee, artisan desserts, and unforgettable moments —
            brewed with passion in every pour.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/menu"
              className="group px-10 py-4 bg-warmOrange text-coffee-900 font-semibold rounded-full hover:bg-softGold transition-all duration-300 shadow-lg hover:shadow-warmOrange/20 hover:-translate-y-1 flex items-center gap-2"
            >
              Order Now
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
            <Link
              href="/menu"
              className="px-10 py-4 border border-softGold/50 text-softGold rounded-full hover:bg-softGold/10 hover:border-softGold transition-all duration-300 backdrop-blur-sm"
            >
              Explore Menu
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-cream/40 text-xs tracking-[0.3em] uppercase">
            Scroll
          </span>
          <ChevronDown
            size={20}
            className="text-cream/40 animate-bounce"
          />
        </motion.div>
      </section>

      {/* ═══════════════════════ STORY SECTION ═══════════════════════ */}
      <section
        id="story"
        ref={storyRef}
        className="relative py-24 md:py-32 overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/story-bg.jpg"
            alt="Bright cafe interior with plants"
            fill
            quality={90}
            className="object-cover"
          />
        </div>

        {/* Dark Glass Overlay */}
        <div className="absolute inset-0 bg-coffee-900/85 backdrop-blur-sm z-10" />

        {/* Decorative line */}
        <div className="absolute left-1/2 top-0 w-px h-24 bg-gradient-to-b from-transparent to-warmOrange/30 z-20" />

        {/* Content */}
        <div className="relative z-20 px-6 md:px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16 w-full">
          {/* Left Image */}
          <AnimatedSection className="w-full md:w-1/2" delay={0.1}>
            <div className="relative">
              <div className="h-[400px] md:h-[520px] rounded-3xl overflow-hidden relative shadow-glass border border-white/10">
                <Image
                  src="/story-img.jpg.webp"
                  alt="Coffee and dessert flatlay"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-warmOrange text-coffee-900 px-6 py-3 rounded-2xl font-playfair text-lg font-bold shadow-lg">
                Est. 2018
              </div>
            </div>
          </AnimatedSection>

          {/* Right Text */}
          <div ref={storyTextRef} className="w-full md:w-1/2 space-y-6">
            <span className="text-warmOrange text-sm tracking-[0.3em] uppercase font-inter">
              Our Story
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl text-cream leading-tight">
              Built for dreamers, creators, and{" "}
              <span className="text-warmOrange">coffee lovers.</span>
            </h2>
            <p className="text-cream/70 font-inter leading-relaxed text-lg">
              Experience a curated selection of globally sourced beans, roasted
              to perfection in-house. From the highlands of Ethiopia to the
              valleys of Colombia, every bean has a journey — and every cup
              carries it forward.
            </p>
            <p className="text-cream/60 font-inter leading-relaxed">
              Our baristas are trained artists, crafting each drink with
              precision and passion. We believe that great coffee isn&apos;t
              just a beverage — it&apos;s a ritual, a moment of calm in the
              chaos.
            </p>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              {[
                { num: "5K+", label: "Happy Customers" },
                { num: "30+", label: "Bean Origins" },
                { num: "6", label: "Years of Craft" },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="font-playfair text-3xl text-warmOrange font-bold">
                    {stat.num}
                  </span>
                  <p className="text-cream/50 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ FEATURED ITEMS ═══════════════════ */}
      <section id="featured" className="py-24 md:py-32 px-6 md:px-8 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1920&q=80"
            alt="Coffee shop interior"
            fill
            className="object-cover opacity-60 mix-blend-overlay"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-900 via-coffee-900/60 to-coffee-900 z-0" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection className="text-center mb-16">
            <span className="text-warmOrange text-sm tracking-[0.3em] uppercase font-inter">
              Curated Selection
            </span>
            <h2 className="font-playfair text-4xl md:text-6xl text-cream mt-4 mb-6">
              Our <span className="text-gradient">Signature</span> Picks
            </h2>
            <p className="text-cream/60 max-w-xl mx-auto text-lg font-cormorant">
              Hand-selected favourites loved by our community — from bold
              espressos to delicate desserts.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_ITEMS.map((item, i) => (
              <AnimatedSection key={item.name} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -12 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden shadow-glass hover:border-warmOrange/30 transition-colors duration-500"
                >
                  {/* Image */}
                  <div className="h-64 relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/60 to-transparent" />
                    {/* Badge */}
                    <span className="absolute top-4 left-4 px-4 py-1.5 bg-warmOrange/90 backdrop-blur-sm text-coffee-900 text-xs font-bold rounded-full tracking-wider uppercase">
                      {item.badge}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-playfair text-2xl text-cream">
                        {item.name}
                      </h3>
                      <span className="text-warmOrange font-playfair text-xl font-bold">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-cream/60 text-sm leading-relaxed mb-5">
                      {item.desc}
                    </p>
                    <Link
                      href="/menu"
                      className="inline-flex items-center gap-2 text-warmOrange text-sm font-medium hover:gap-3 transition-all duration-300"
                    >
                      Order Now
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* CTA */}
          <AnimatedSection className="text-center mt-14">
            <Link
              href="/menu"
              className="group inline-flex items-center gap-3 px-10 py-4 border border-warmOrange/30 text-warmOrange rounded-full hover:bg-warmOrange hover:text-coffee-900 transition-all duration-300 font-medium"
            >
              View Full Menu
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════════════════ TESTIMONIALS ═══════════════════ */}
      <section className="py-24 md:py-32 px-6 md:px-8 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1920&q=80"
            alt="Coffee beans background"
            fill
            className="object-cover opacity-50 mix-blend-overlay"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-900 via-coffee-900/70 to-coffee-900 z-0" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-warmOrange/20 to-transparent z-10" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-warmOrange/20 to-transparent z-10" />

        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection className="text-center mb-16">
            <span className="text-warmOrange text-sm tracking-[0.3em] uppercase font-inter">
              What People Say
            </span>
            <h2 className="font-playfair text-4xl md:text-6xl text-cream mt-4">
              Loved by <span className="text-warmOrange">Thousands</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 0.15}>
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:border-warmOrange/20 transition-colors duration-500 h-full flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <Star
                        key={j}
                        size={16}
                        className="fill-warmOrange text-warmOrange"
                      />
                    ))}
                  </div>
                  <p className="text-cream/70 font-cormorant text-lg italic leading-relaxed flex-1 mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    {/* Avatar placeholder */}
                    <div className="w-11 h-11 rounded-full bg-warmOrange/20 flex items-center justify-center text-warmOrange font-playfair font-bold text-lg">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="text-cream font-medium text-sm">
                        {t.name}
                      </p>
                      <p className="text-cream/40 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ VISIT / CONTACT ═══════════════════ */}
      <section id="contact" className="py-24 md:py-32 px-6 md:px-8 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=80"
            alt="Cafe ambiance"
            fill
            className="object-cover opacity-50 mix-blend-overlay"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-900 via-coffee-900/70 to-coffee-900 z-0" />

        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection>
            <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-[2rem] overflow-hidden shadow-glass">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Left - Info */}
                <div className="p-10 md:p-14 flex flex-col justify-center">
                  <span className="text-warmOrange text-sm tracking-[0.3em] uppercase font-inter mb-4">
                    Visit Us
                  </span>
                  <h2 className="font-playfair text-4xl md:text-5xl text-cream mb-6 leading-tight">
                    We&apos;d love to
                    <br />
                    <span className="text-warmOrange">see you.</span>
                  </h2>
                  <p className="text-cream/60 text-lg mb-10 max-w-md leading-relaxed">
                    Drop by for a warm cup, a sweet bite, and the kind of
                    conversation that makes the day better.
                  </p>

                  <div className="space-y-5">
                    {[
                      {
                        icon: MapPin,
                        text: "42 Brew Street, Koramangala, Bangalore",
                      },
                      {
                        icon: Clock,
                        text: "Mon - Sun: 7:00 AM – 11:00 PM",
                      },
                      {
                        icon: Phone,
                        text: "+91 98765 43210",
                      },
                      {
                        icon: Mail,
                        text: "hello@velvetbrew.cafe",
                      },
                    ].map((item) => (
                      <div
                        key={item.text}
                        className="flex items-center gap-4 group"
                      >
                        <div className="w-10 h-10 rounded-full bg-warmOrange/10 flex items-center justify-center group-hover:bg-warmOrange/20 transition-colors duration-300">
                          <item.icon
                            size={18}
                            className="text-warmOrange"
                          />
                        </div>
                        <span className="text-cream/70 group-hover:text-cream transition-colors duration-300">
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Social links */}
                  <div className="flex gap-3 mt-10">
                    {["Instagram", "Twitter", "Facebook"].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-cream/50 hover:border-warmOrange hover:text-warmOrange transition-all duration-300"
                      >
                        <Globe size={16} />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Right - Image / Map placeholder */}
                <div className="relative h-[400px] lg:h-auto min-h-[400px]">
                  <Image
                    src="/story-bg.jpg"
                    alt="Velvet Brew café interior"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent to-coffee-900/30" />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════════════════ FOOTER ═══════════════════ */}
      <footer className="border-t border-white/5 py-12 px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="font-playfair text-xl text-cream">
              Velvet<span className="text-warmOrange">Brew</span>
            </span>
            <span className="text-cream/30 text-sm ml-2">
              © {new Date().getFullYear()}
            </span>
          </div>

          <div className="flex gap-8">
            {["Privacy", "Terms", "Careers"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-cream/40 hover:text-cream/70 text-sm transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>

          <p className="text-cream/30 text-sm">
            Crafted with ♥ and good coffee
          </p>
        </div>
      </footer>
    </main>
  );
}