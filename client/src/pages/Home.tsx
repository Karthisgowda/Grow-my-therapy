import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Brain, Heart, Wind, ArrowRight, MapPin, CheckCircle2 } from "lucide-react";
import { z } from "zod";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { insertInquirySchema } from "@shared/schema";
import { useCreateInquiry } from "@/hooks/use-inquiries";

// --- ANIMATION VARIANTS ---
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

// --- COMPONENTS ---

function Hero() {
  return (
    <section className="min-h-[90vh] flex flex-col md:flex-row pt-20 bg-[#FDFBF7]">
      <div className="flex-1 flex items-center justify-center p-8 md:p-20 order-2 md:order-1">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-xl space-y-8"
        >
          <motion.div variants={fadeIn} className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm tracking-wide">
            Accepting New Clients in Portland
          </motion.div>
          
          <motion.h1 
            variants={fadeIn} 
            className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-foreground"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Reclaim Your Peace. <span className="text-primary italic">Heal from Within.</span>
          </motion.h1>
          
          <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
            Specialized therapy for trauma recovery, anxiety, and somatic integration. A safe space to reconnect with your authentic self.
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="rounded-full text-lg px-8 py-6 shadow-xl shadow-primary/20 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              Book Consultation
            </Button>
            <Button variant="outline" size="lg" className="rounded-full text-lg px-8 py-6 border-2 hover:bg-primary/5">
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </div>

        <motion.div 
          className="flex-1 order-1 md:order-2 relative h-[50vh] md:h-auto overflow-hidden"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.5 }}
        >
          {/* Therapist Portrait - Professional and warm */}
          <img 
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2788&auto=format&fit=crop" 
            alt="Dr. Maya Reynolds" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FDFBF7] via-transparent to-transparent md:hidden" />
        </motion.div>
    </section>
  );
}

function Approach() {
  const features = [
    { title: "Evidence-Based", icon: Brain },
    { title: "Trauma-Informed", icon: Heart },
    { title: "Safe Space", icon: MapPin },
  ];

  return (
    <Section bg="white" className="text-center">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="max-w-3xl mx-auto space-y-8"
      >
        <h2 className="font-serif text-4xl md:text-5xl text-foreground">
          Compassionate Care for the Whole Self
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        <p className="text-xl text-muted-foreground leading-relaxed">
          Healing happens when mind and body work together. My approach integrates 
          <span className="font-semibold text-primary"> EMDR</span>, 
          <span className="font-semibold text-primary"> Somatic Experiencing</span>, and 
          <span className="font-semibold text-primary"> Mindfulness-Based Cognitive Therapy </span>
          to help you process difficult emotions and build resilience from the inside out.
        </p>
      </motion.div>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto"
      >
        {features.map((f, i) => (
          <motion.div 
            key={i} 
            variants={fadeIn}
            whileHover={{ y: -10, scale: 1.05 }}
            className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-background border border-border/50 shadow-sm transition-shadow hover:shadow-xl hover:border-primary/20"
          >
            <div className="p-4 rounded-full bg-primary/10 text-primary">
              <f.icon size={32} />
            </div>
            <h3 className="font-serif text-xl font-medium">{f.title}</h3>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function Services() {
  const services = [
    {
      title: "Trauma Recovery",
      desc: "Process difficult emotions and build resilience using EMDR and somatic therapies to heal past wounds.",
      icon: Heart,
    },
    {
      title: "Anxiety & Stress",
      desc: "Practical tools and mindfulness techniques for managing panic attacks, burnout, and chronic stress.",
      icon: Wind,
    },
    {
      title: "Life Transitions",
      desc: "Compassionate support for navigating relationship changes, identity exploration, and new life chapters.",
      icon: ArrowRight,
    },
  ];

  return (
    <Section id="services" bg="muted">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <service.icon size={28} />
            </div>
            <h3 className="font-serif text-2xl font-bold mb-4">{service.title}</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {service.desc}
            </p>
            <a href="#contact" className="inline-flex items-center text-primary font-medium hover:underline">
              Learn more <ArrowRight size={16} className="ml-2" />
            </a>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Office() {
  return (
    <Section id="office" bg="white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">A Sanctuary for Healing</h2>
            <p className="text-xl text-primary font-medium">Located in the heart of Portland</p>
          </div>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our space is intentionally designed to help you feel grounded, safe, and removed from the noise of daily life. 
            From the moment you step in, you'll find a quiet refuge where you can truly focus on yourself.
          </p>

          <ul className="space-y-4">
            {[
              "Private, sound-proofed consultation rooms",
              "Natural light and calming plant life",
              "Complimentary organic tea and water",
              "Comfortable waiting area with reading material"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-foreground/80">
                <CheckCircle2 size={20} className="text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4 pt-12"
          >
            {/* Cozy therapy office corner */}
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop" 
              alt="Office interior" 
              className="rounded-2xl shadow-lg w-full h-64 object-cover"
            />
            {/* Plants detail */}
            <img 
              src="https://images.unsplash.com/photo-1463936575829-25148e1db1b8?q=80&w=2980&auto=format&fit=crop" 
              alt="Comfortable chair" 
              className="rounded-2xl shadow-lg w-full h-48 object-cover"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            {/* Window with natural light */}
            <img 
              src="https://pixabay.com/get/g69acd3f1835fa322ebed390e43cfc86266b6c055c01ed3652565a9675e6dd581636d9a7a341dcf1b54e61e16258a02845db307f9d9decce423aad74044f3bc0f_1280.jpg" 
              alt="Natural light" 
              className="rounded-2xl shadow-lg w-full h-48 object-cover"
            />
            {/* Waiting area */}
            <img 
              src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=2968&auto=format&fit=crop" 
              alt="Waiting area" 
              className="rounded-2xl shadow-lg w-full h-64 object-cover"
            />
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

function About() {
  return (
    <Section id="about" bg="sage">
      <div className="bg-white rounded-[2rem] p-8 md:p-16 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative order-2 md:order-1">
          <div className="absolute -inset-4 border-2 border-primary/20 rounded-[2rem] -z-10 transform rotate-2" />
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2788&auto=format&fit=crop" 
            alt="Dr. Maya Reynolds smiling" 
            className="rounded-2xl w-full h-[500px] object-cover"
          />
        </div>
        
        <div className="space-y-6 order-1 md:order-2">
          <h2 className="font-serif text-4xl text-foreground">Meet Dr. Maya</h2>
          <h3 className="text-xl text-primary font-medium">Licensed Psychologist, PsyD</h3>
          
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I believe that we are all wired for healing. With over 15 years of clinical experience, 
              I specialize in helping adults navigate life's toughest transitions and recover from 
              the lasting effects of trauma.
            </p>
            <p>
              My practice is grounded in the understanding that true healing integrates the mind, body, and spirit. 
              Using evidence-based somatic techniques, I help you release stored tension and rewrite the stories 
              that no longer serve you.
            </p>
            <p>
              Outside the therapy room, you can find me hiking the Pacific Northwest trails, tending to my 
              ever-growing collection of houseplants, or practicing yoga.
            </p>
          </div>
          
          <div className="pt-4">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Signature_sample.svg/1200px-Signature_sample.svg.png" 
              alt="Signature" 
              className="h-12 opacity-60" 
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const { mutate, isPending } = useCreateInquiry();
  
  const form = useForm<z.infer<typeof insertInquirySchema>>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  function onSubmit(data: z.infer<typeof insertInquirySchema>) {
    mutate(data, {
      onSuccess: () => form.reset()
    });
  }

  return (
    <Section id="contact" bg="default" className="py-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">Begin Your Journey</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            I offer a free 15-minute consultation to see if we're a good fit. 
            Fill out the form below, and I'll be in touch within 24 hours.
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-border/50">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground/80">Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Jane Doe" className="bg-background border-border/50 h-12 focus:ring-primary/20" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground/80">Email</FormLabel>
                      <FormControl>
                        <Input placeholder="jane@example.com" className="bg-background border-border/50 h-12 focus:ring-primary/20" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-foreground/80">How can I help?</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Tell me a little about what you're looking for..." 
                        className="min-h-[150px] bg-background border-border/50 resize-none focus:ring-primary/20" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                size="lg" 
                disabled={isPending}
                className="w-full h-14 text-lg font-medium bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20"
              >
                {isPending ? "Sending Message..." : "Send Message"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navigation />
      <main>
        <Hero />
        <Approach />
        <Services />
        <Office />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
