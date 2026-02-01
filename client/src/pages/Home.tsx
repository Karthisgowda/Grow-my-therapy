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
          <motion.div 
            variants={fadeIn} 
            whileHover={{ scale: 1.05 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm tracking-wide cursor-default"
          >
            Accepting New Clients in Portland
          </motion.div>
          
          <motion.h1 
            variants={fadeIn} 
            className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-foreground"
          >
            Reclaim Your Peace. <span className="text-primary italic">Heal from Within.</span>
          </motion.h1>
          
          <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
            Specialized trauma recovery and somatic therapy in Portland, Oregon. We help you reconnect with your strengths and build resilience from the inside out.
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
        className="flex-1 order-1 md:order-2 relative h-[50vh] md:h-auto overflow-hidden group"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.5 }}
      >
        {/* Therapist Portrait - Professional and warm */}
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2788&auto=format&fit=crop" 
          alt="Dr. Maya Reynolds" 
          className="w-full h-full object-cover object-center grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FDFBF7] via-transparent to-transparent md:hidden" />
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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
      title: "Relationship Support",
      desc: "Healing attachment wounds and improving connection through evidence-based relationship therapy.",
      icon: ArrowRight,
    },
  ];

  return (
    <Section id="services" bg="muted">
      <div className="max-w-xl mb-16">
        <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Specialized Care</h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Focused on trauma-informed modalities that bridge the gap between mind and body for lasting change.
        </p>
      </div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={fadeIn}
            whileHover={{ 
              y: -12, 
              scale: 1.02,
              boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" 
            }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-transparent hover:border-primary/20 transition-all duration-500 group"
          >
            <motion.div 
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300"
            >
              <service.icon size={28} />
            </motion.div>
            <h3 className="font-serif text-2xl font-bold mb-4">{service.title}</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {service.desc}
            </p>
            <a href="#contact" className="inline-flex items-center text-primary font-medium hover:gap-3 transition-all">
              Learn more <ArrowRight size={16} className="ml-2" />
            </a>
          </motion.div>
        ))}
      </motion.div>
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
          variants={staggerContainer}
          className="space-y-8"
        >
          <motion.div variants={fadeIn} className="space-y-4">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">A Sanctuary for Healing</h2>
            <p className="text-xl text-primary font-medium">Located in the heart of Portland, OR</p>
          </motion.div>
          
          <motion.p variants={fadeIn} className="text-lg text-muted-foreground leading-relaxed">
            Our somatic-focused practice space is intentionally designed to help you feel grounded, safe, and removed from the noise of daily life. 
            From the moment you step into our Portland office, you'll find a quiet refuge where you can truly focus on your healing journey.
          </motion.p>

          <motion.ul variants={staggerContainer} className="space-y-4">
            {[
              "Private, sound-proofed consultation rooms",
              "Natural light and calming somatic environment",
              "Complimentary organic tea and water",
              "Comfortable waiting area with therapeutic resources"
            ].map((item, i) => (
              <motion.li key={i} variants={fadeIn} className="flex items-center gap-3 text-foreground/80">
                <CheckCircle2 size={20} className="text-primary" />
                <span>{item}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-4 pt-12"
          >
            {/* Cozy therapy office corner */}
            <motion.img 
              whileHover={{ scale: 1.05 }}
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop" 
              alt="Cozy Portland therapy office corner" 
              className="rounded-2xl shadow-lg w-full h-64 object-cover"
            />
            {/* Plants detail */}
            <motion.img 
              whileHover={{ scale: 1.05 }}
              src="https://images.unsplash.com/photo-1463936575829-25148e1db1b8?q=80&w=2980&auto=format&fit=crop" 
              alt="Calming plants in somatic therapy space" 
              className="rounded-2xl shadow-lg w-full h-48 object-cover"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-4"
          >
            {/* Window with natural light */}
            <motion.img 
              whileHover={{ scale: 1.05 }}
              src="https://images.unsplash.com/photo-1541829070764-84a7d30dee62?q=80&w=2300&auto=format&fit=crop" 
              alt="Natural light in Portland counseling office" 
              className="rounded-2xl shadow-lg w-full h-48 object-cover"
            />
            {/* Waiting area */}
            <motion.img 
              whileHover={{ scale: 1.05 }}
              src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=2968&auto=format&fit=crop" 
              alt="Safe waiting area for trauma recovery clients" 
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
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
        className="bg-white rounded-[2rem] p-8 md:p-16 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center overflow-hidden"
      >
        <motion.div 
          className="relative order-2 md:order-1"
          whileHover={{ rotate: -1 }}
        >
          <div className="absolute -inset-4 border-2 border-primary/20 rounded-[2rem] -z-10 transform rotate-2" />
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2788&auto=format&fit=crop" 
            alt="Dr. Maya Reynolds smiling" 
            className="rounded-2xl w-full h-[500px] object-cover"
          />
        </motion.div>
        
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6 order-1 md:order-2"
        >
          <motion.h2 variants={fadeIn} className="font-serif text-4xl text-foreground">Meet Dr. Maya</motion.h2>
          <motion.h3 variants={fadeIn} className="text-xl text-primary font-medium">Licensed Psychologist, PsyD</motion.h3>
          
          <motion.div variants={fadeIn} className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I believe that we are all wired for healing. With over 15 years of clinical experience, 
              I specialize in helping adults navigate life's toughest transitions and recover from 
              the lasting effects of trauma in Portland, Oregon.
            </p>
            <p>
              My practice is grounded in the understanding that true healing integrates the mind, body, and spirit. 
              Using evidence-based somatic techniques, I help you release stored tension and build sustainable resilience.
            </p>
          </motion.div>
          
          <motion.div variants={fadeIn} className="pt-4" whileHover={{ x: 10 }}>
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Signature_sample.svg/1200px-Signature_sample.svg.png" 
              alt="Signature" 
              className="h-12 opacity-60" 
            />
          </motion.div>
        </motion.div>
      </motion.div>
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

function FAQ() {
  const faqs = [
    {
      q: "What can I expect in the first session?",
      a: "Our first session is a collaborative exploration. We'll discuss your history, your current challenges, and what you hope to achieve through our somatic and trauma-informed work together."
    },
    {
      q: "Do you accept insurance?",
      a: "Yes, I am in-network with Aetna, Blue Cross Blue Shield, Cigna, and United Healthcare. I also offer sliding scale options for select clients."
    },
    {
      q: "Is telehealth an option?",
      a: "Absolutely. I provide secure, HIPAA-compliant telehealth sessions for residents throughout Oregon and California, as well as in-person sessions at my Portland office."
    }
  ];

  return (
    <Section id="faq" bg="muted">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">Common questions about starting your therapeutic journey.</p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6"
        >
          {faqs.map((faq, i) => (
            <motion.div 
              key={i}
              variants={fadeIn}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 hover:border-primary/30 transition-colors"
            >
              <h4 className="font-serif text-xl font-bold mb-3">{faq.q}</h4>
              <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
            </motion.div>
          ))}
        </motion.div>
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
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
