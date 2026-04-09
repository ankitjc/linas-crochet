import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Instagram, Mail, Phone, ArrowRight, BookOpen, Scissors, Heart, MapPin, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

// Images
import heroImg from "@/assets/hero.png";
import gallery1 from "@/assets/gallery-1.png";
import gallery2 from "@/assets/gallery-2.png";
import gallery3 from "@/assets/gallery-3.png";
import gallery4 from "@/assets/gallery-4.png";
import gallery5 from "@/assets/gallery-5.png";
import gallery6 from "@/assets/gallery-6.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

function App() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/90 backdrop-blur-md border-b border-border/50 py-4 shadow-sm" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <span className={`font-serif text-2xl font-semibold tracking-tight transition-colors duration-300 ${scrolled ? "text-foreground" : "text-white drop-shadow-md"}`}>
            Lina's Crochet
          </span>
          <div className={`hidden md:flex gap-8 text-sm font-medium transition-colors duration-300 ${scrolled ? "text-foreground/80" : "text-white"}`}>
            <button onClick={() => scrollTo("about")} className={`transition-colors ${scrolled ? "hover:text-primary" : "hover:text-white/70"}`}>Story</button>
            <button onClick={() => scrollTo("gallery")} className={`transition-colors ${scrolled ? "hover:text-primary" : "hover:text-white/70"}`}>Gallery</button>
            <button onClick={() => scrollTo("classes")} className={`transition-colors ${scrolled ? "hover:text-primary" : "hover:text-white/70"}`}>Classes</button>
            <button onClick={() => scrollTo("contact")} className={`transition-colors ${scrolled ? "hover:text-primary" : "hover:text-white/70"}`}>Contact</button>
          </div>
          <Button 
            className="md:hidden bg-primary text-white hover:bg-primary/90 rounded-full px-6"
            onClick={() => scrollTo("contact")}
          >
            Contact
          </Button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src={heroImg} 
            alt="Lina's Cozy Workshop" 
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <div className="container relative z-20 mx-auto px-6 md:px-12 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-6 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full text-sm font-medium uppercase tracking-wider inline-flex items-center gap-2"
          >
            <Heart size={14} className="text-primary-foreground fill-primary-foreground" />
            <span>Handcrafted with love</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-white max-w-4xl leading-tight mb-6"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.6), 0 1px 4px rgba(0,0,0,0.8)" }}
          >
            Every stitch tells a <span className="italic text-white">story</span>.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl font-medium mb-10 drop-shadow-md"
          >
            Bespoke handmade crochet art, clothing, and accessories crafted with sustainable yarns in a cozy artisan workshop.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button 
              size="lg" 
              className="bg-primary text-white hover:bg-primary/90 text-base h-14 px-8 rounded-full shadow-lg hover:-translate-y-1 transition-transform"
              onClick={() => scrollTo("gallery")}
            >
              Explore Collection
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-md text-base h-14 px-8 rounded-full transition-all"
              onClick={() => scrollTo("classes")}
            >
              Learn to Crochet
            </Button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce cursor-pointer text-white/70 hover:text-white"
          onClick={() => scrollTo("about")}
        >
          <div className="flex flex-col items-center gap-2 text-sm font-medium tracking-widest uppercase">
            <span>Scroll</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white/80 to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* Introduction Section */}
      <section id="about" className="py-24 md:py-32 bg-background relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="order-2 lg:order-1"
            >
              <motion.span variants={fadeInUp} className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">
                The Artisan
              </motion.span>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-serif text-foreground mb-8 leading-tight">
                Hello, I'm <span className="italic text-primary">Lina</span>. <br/>Artist, maker, homebody.
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-6 leading-relaxed">
                For over 35 years, art has been the heartbeat of my home. What began as a child tracing tribal Warli patterns on scraps of paper grew into a lifelong love affair with every craft that lets the hands speak — crochet, mural work, woollen knits, and the quiet beauty of dried botanical arrangements.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-10 leading-relaxed">
                My home is my studio. You'll find yarn baskets beside pressed-flower frames, half-finished sweaters next to painted walls, and amigurumi creatures peeking out from every corner. Each piece I make carries a little piece of that warmth with it.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-8 mb-10">
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="text-3xl font-serif text-foreground mb-1">35+</h4>
                  <p className="text-sm text-muted-foreground font-medium">Years of Crafting</p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="text-3xl font-serif text-foreground mb-1">6+</h4>
                  <p className="text-sm text-muted-foreground font-medium">Art Forms Mastered</p>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <img src="/signature-placeholder.svg" alt="Lina's Signature" className="h-12 opacity-40 grayscale" onError={(e) => e.currentTarget.style.display = 'none'} />
                <p className="font-serif text-xl italic text-foreground/70 mt-2">Lina</p>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="order-1 lg:order-2 relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10">
                <img 
                  src={heroImg} 
                  alt="Lina working in her studio" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="absolute -inset-4 border border-primary/20 rounded-2xl z-0 translate-x-6 translate-y-6"></div>
              <div className="absolute -bottom-10 -left-10 bg-card p-6 rounded-xl shadow-xl z-20 max-w-xs border border-border/50">
                <p className="font-serif italic text-foreground text-lg leading-snug">
                  "Crochet is magic. You take a string and a stick, and you make a fabric."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 md:py-32 bg-card relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 to-transparent opacity-50 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block"
            >
              The Collection
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif text-foreground mb-6"
            >
              Recent Masterpieces
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              A selection of my latest handcrafted creations, from delicate amigurumi to cozy winter wear. Each piece is unique and made with carefully sourced yarns.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { src: gallery1, title: "Amigurumi Bunny", desc: "Cotton blend, child-safe", delay: 0.1, size: "aspect-square" },
              { src: gallery2, title: "Chunky Rose Blanket", desc: "Merino wool, 50x60 inches", delay: 0.2, size: "aspect-[3/4]" },
              { src: gallery3, title: "Autumn Cardigan", desc: "Alpaca blend, custom pattern", delay: 0.3, size: "aspect-square" },
              { src: gallery4, title: "Floral Motif Tote", desc: "Sturdy cotton, leather straps", delay: 0.4, size: "aspect-[3/4]" },
              { src: gallery5, title: "Sage Winter Beanie", desc: "100% Wool, ribbed texture", delay: 0.5, size: "aspect-square" },
              { src: gallery6, title: "Everlasting Bouqet", desc: "Fine cotton, wire stems", delay: 0.6, size: "aspect-[3/4]" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: item.delay, ease: "easeOut" }}
                className={`group relative overflow-hidden rounded-xl bg-muted/20 ${index % 2 === 1 ? 'md:mt-12' : ''}`}
              >
                <div className={`${item.size} overflow-hidden`}>
                  <img 
                    src={item.src} 
                    alt={item.title} 
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <h3 className="text-white font-serif text-2xl mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{item.title}</h3>
                  <p className="text-white/80 font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 text-center"
          >
            <Button variant="outline" className="rounded-full px-8 py-6 h-auto text-lg border-primary/30 hover:bg-primary hover:text-primary-foreground group transition-all">
              Follow on Instagram for more
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-12 gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 flex flex-col justify-center"
            >
              <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">
                Learn at Home
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6 leading-tight">
                Learn in a home, <br/>not a classroom.
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                My classes are held in the same warm, lived-in home where I've been creating for over three decades. Tea is always on, there's no rush, and you'll leave with something made by your own hands — and a heart full of confidence.
              </p>
              <div className="space-y-6">
                {[
                  { icon: <BookOpen className="text-primary w-6 h-6" />, title: "Crochet & Woollen Knits", desc: "From your first chain stitch to cosy handmade sweaters — learn at your own pace." },
                  { icon: <Scissors className="text-primary w-6 h-6" />, title: "Warli & Mural Art", desc: "Explore tribal Warli painting and wall mural techniques rooted in folk tradition." },
                  { icon: <Heart className="text-primary w-6 h-6" />, title: "Dry Botanical Arrangements", desc: "Turn dried flowers, leaves, and grasses into timeless decorative keepsakes." }
                ].map((feature, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="bg-primary/10 p-3 rounded-full shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-serif text-xl font-medium text-foreground mb-1">{feature.title}</h4>
                      <p className="text-muted-foreground leading-snug">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-7 bg-card border border-border p-8 md:p-12 rounded-3xl shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
              
              <h3 className="text-3xl font-serif text-foreground mb-8">Upcoming Workshops</h3>
              
              <div className="space-y-4 mb-10">
                {[
                  { date: "Oct 12", title: "Intro to Crochet", time: "10:00 AM - 1:00 PM", spots: 2 },
                  { date: "Oct 19", title: "Chunky Blanket Masterclass", time: "2:00 PM - 5:00 PM", spots: 0 },
                  { date: "Nov 02", title: "Holiday Ornaments", time: "10:00 AM - 2:00 PM", spots: 5 },
                ].map((cls, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-xl border border-border/60 hover:border-primary/40 bg-background/50 hover:bg-background transition-colors gap-4">
                    <div className="flex items-center gap-6">
                      <div className="text-center w-16 shrink-0">
                        <span className="block text-primary font-bold text-sm uppercase">{cls.date.split(' ')[0]}</span>
                        <span className="block text-2xl font-serif text-foreground">{cls.date.split(' ')[1]}</span>
                      </div>
                      <div className="w-px h-10 bg-border hidden sm:block"></div>
                      <div>
                        <h4 className="font-medium text-foreground text-lg mb-1">{cls.title}</h4>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                          {cls.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center sm:flex-col gap-4 sm:gap-2 justify-between">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${cls.spots > 0 ? 'bg-secondary/20 text-secondary-foreground' : 'bg-muted/50 text-muted-foreground'}`}>
                        {cls.spots > 0 ? `${cls.spots} spots left` : 'Sold Out'}
                      </span>
                      <Button variant="link" className="p-0 h-auto text-primary" disabled={cls.spots === 0}>
                        Book Now
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              
              <p className="text-sm text-muted-foreground italic text-center">
                Private lessons also available upon request. All materials are provided.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section & Footer */}
      <section id="contact" className="bg-foreground text-background py-24 md:py-32 relative">
        <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDBMOCA4Wk04IDBMMCA4WiIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEiPjwvcGF0aD4KPC9zdmc+')] mix-blend-overlay"></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-serif mb-6 text-white">Let's make something beautiful together.</h2>
              <p className="text-xl text-white/70 mb-10 max-w-md font-light">
                Whether you'd like a custom piece, want to join a class, or just want to say hello — I'd love to hear from you. There's always room for one more at my table.
              </p>
              
              <div className="space-y-6">
                <a href="mailto:hello@linascrochet.com" className="flex items-center gap-4 text-lg text-white hover:text-primary transition-colors group w-fit">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  hello@linascrochet.com
                </a>
                <a href="tel:+1234567890" className="flex items-center gap-4 text-lg text-white hover:text-primary transition-colors group w-fit">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  (555) 123-4567
                </a>
                <div className="flex items-center gap-4 text-lg group w-fit">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white/70">Portland, Oregon<br/>Visits by appointment only</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 p-8 md:p-10 rounded-3xl border border-white/10 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-serif mb-6 text-white">Send a Message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/60">First Name</label>
                    <input type="text" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors" placeholder="Jane" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/60">Last Name</label>
                    <input type="text" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">Email Address</label>
                  <input type="email" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors" placeholder="jane@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">Message</label>
                  <textarea rows={4} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="How can I help you?"></textarea>
                </div>
                <Button className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-white rounded-xl">
                  Send Message
                </Button>
              </form>
            </motion.div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} Lina's Crochet. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary text-white hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 text-white transition-colors"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
