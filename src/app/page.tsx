"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import InlineImageSplitTextAbout from "@/components/sections/about/InlineImageSplitTextAbout";
import FeatureCardOne from "@/components/sections/feature/FeatureCardOne";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import BlogCardOne from "@/components/sections/blog/BlogCardOne";
import TestimonialCardSix from "@/components/sections/testimonial/TestimonialCardSix";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterCard from "@/components/sections/footer/FooterCard";
import { Sparkles, CheckCircle, Zap, Award, Star, TrendingUp, Twitter, Linkedin, Instagram, Mail } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="largeSmallSizeLargeTitles"
      background="circleGradient"
      cardStyle="soft-shadow"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="Prada Digital"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Portfolio", id: "portfolio" },
            { name: "Contact", id: "contact" },
          ]}
          button={{
            text: "Start Your Journey",            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDoubleCarousel
          title="Websites That Drive Real Growth"
          description="We build strategic, conversion-optimized websites that bring measurable traction to your business. From stunning design to powerful functionality, we deliver digital solutions that turn visitors into customers."
          tag="Digital Excellence"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          leftCarouselItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-modern-sleek-website-interface-showcas-1772767675271-676df695.png?_wi=1",              imageAlt: "Modern tech startup website design"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-business-saas-platform-dashboard-with--1772767674991-264088c6.png",              imageAlt: "Professional SaaS dashboard interface"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-mobile-first-responsive-website-design-1772767688615-41bd0f33.png",              imageAlt: "Responsive mobile-first web design"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/an-e-commerce-website-with-a-sophisticat-1772767675564-d1cb232d.png?_wi=1",              imageAlt: "E-commerce website with elegant design"
            },
          ]}
          rightCarouselItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/an-e-commerce-website-with-a-sophisticat-1772767675564-d1cb232d.png?_wi=2",              imageAlt: "E-commerce website showcase"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-corporate-website-landing-page-with-he-1772767675438-58f991d5.png",              imageAlt: "Corporate website landing page"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-creative-agency-website-with-bold-typo-1772767675233-c6fd1720.png",              imageAlt: "Creative agency portfolio site"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-modern-sleek-website-interface-showcas-1772767675271-676df695.png?_wi=2",              imageAlt: "Tech startup interface design"
            },
          ]}
          carouselPosition="right"
          buttons={[
            { text: "Get Started", href: "contact" },
            { text: "See Our Work", href: "portfolio" },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Prada Digital: Where" },
            { type: "text", content: "Strategy Meets Design" },
          ]}
          useInvertedBackground={false}
          buttons={[
            { text: "Our Story", href: "about" },
            { text: "Work With Us", href: "contact" },
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardOne
          title="Our Core Capabilities"
          description="We combine strategic thinking with technical expertise to create websites that don't just look good—they perform."
          tag="Why Prada Digital"
          tagIcon={CheckCircle}
          features={[
            {
              title: "Strategy-Driven Design",              description: "Every pixel serves a purpose. We align design with your business goals to maximize conversions and user engagement.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-professional-business-consultant-analy-1772767675330-a8fa8f19.png?_wi=1",              imageAlt: "Business strategy and growth metrics"
            },
            {
              title: "Custom Web Development",              description: "Tailored solutions built with modern technologies. Fast, scalable, and designed to grow with your business.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-web-designer-working-on-a-laptop-creat-1772767674797-e9edd024.png?_wi=1",              imageAlt: "Professional web designer at work"
            },
            {
              title: "Digital Marketing Integration",              description: "Websites built for visibility. SEO optimization, analytics tracking, and conversion funnels are built in from day one.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-digital-marketing-team-collaborating-a-1772767674663-f031f624.png?_wi=1",              imageAlt: "Digital marketing team collaboration"
            },
            {
              title: "Proven Results",              description: "Our clients see real results. Average increase in leads, improved conversion rates, and measurable business growth.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-successful-business-owner-celebrating--1772767674644-6eead39f.png",              imageAlt: "Business success and growth celebration"
            },
          ]}
          gridVariant="two-columns-alternating-heights"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <ProductCardTwo
          title="Our Services"
          description="Comprehensive digital solutions designed to elevate your business and drive sustainable growth."
          tag="Service Excellence"
          tagIcon={Zap}
          products={[
            {
              id: "1",              brand: "Premium Service",              name: "Website Design & Development",              price: "Custom Quote",              rating: 5,
              reviewCount: "120+",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-web-designer-working-on-a-laptop-creat-1772767674797-e9edd024.png?_wi=2",              imageAlt: "Website design and development service"
            },
            {
              id: "2",              brand: "Digital Marketing",              name: "SEO & Performance Marketing",              price: "Custom Quote",              rating: 5,
              reviewCount: "95+",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-digital-marketing-team-collaborating-a-1772767674663-f031f624.png?_wi=2",              imageAlt: "Digital marketing and SEO service"
            },
            {
              id: "3",              brand: "Growth Focused",              name: "E-Commerce Solutions",              price: "Custom Quote",              rating: 5,
              reviewCount: "85+",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-high-converting-e-commerce-store-homep-1772767682282-1de01a40.png?_wi=1",              imageAlt: "E-commerce solutions service"
            },
            {
              id: "4",              brand: "Strategic Consulting",              name: "Digital Strategy & Consulting",              price: "Custom Quote",              rating: 5,
              reviewCount: "110+",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-professional-business-consultant-analy-1772767675330-a8fa8f19.png?_wi=2",              imageAlt: "Digital strategy consultation service"
            },
          ]}
          gridVariant="two-columns-alternating-heights"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="portfolio" data-section="portfolio">
        <BlogCardOne
          title="Featured Projects"
          description="Explore our recent work and see how we've helped businesses achieve their digital goals."
          tag="Portfolio"
          tagIcon={Award}
          blogs={[
            {
              id: "1",              category: "SaaS",              title: "Project Management Platform Redesign",              excerpt: "Increased user engagement by 45% through strategic UX improvements and modern interface design for a leading productivity tool.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-beautiful-saas-product-website-for-a-p-1772767675605-0f0941ad.png",              imageAlt: "Project management platform redesign",              authorName: "Prada Digital Team",              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/professional-headshot-of-a-confident-bus-1772767673783-5b092682.png",              date: "Jan 2025"
            },
            {
              id: "2",              category: "E-Commerce",              title: "Sustainable Fashion E-Commerce Launch",              excerpt: "Built a high-converting store that increased first-year revenue by $500K through optimized user experience and seamless checkout.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-high-converting-e-commerce-store-homep-1772767682282-1de01a40.png?_wi=2",              imageAlt: "E-commerce fashion store launch",              authorName: "Prada Digital Team",              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/professional-headshot-of-a-successful-fe-1772767674329-12a22d1c.png",              date: "Dec 2024"
            },
            {
              id: "3",              category: "Health & Wellness",              title: "Fitness Coaching Platform Development",              excerpt: "Created a custom coaching platform that generated 200+ qualified leads in the first quarter and streamlined client management.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-wellness-and-fitness-coaching-website--1772767677359-64b880df.png",              imageAlt: "Fitness coaching platform development",              authorName: "Prada Digital Team",              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/professional-headshot-of-a-tech-startup--1772767674349-0d8ca5a8.png",              date: "Nov 2024"
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="What Our Clients Say"
          description="Real feedback from businesses that have partnered with Prada Digital."
          tag="Client Success"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",              name: "Marcus Johnson",              handle: "CEO, TechFlow Solutions",              testimonial: "Prada Digital transformed our web presence. We saw a 60% increase in qualified leads within 3 months of launching our new site.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/professional-headshot-of-a-confident-bus-1772767673783-5b092682.png",              imageAlt: "Marcus Johnson"
            },
            {
              id: "2",              name: "Sarah Chen",              handle: "Founder, StyleVibe Co",              testimonial: "Their team understood our vision immediately. The e-commerce platform they built helped us scale from startup to $2M+ in annual revenue.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/professional-headshot-of-a-successful-fe-1772767674329-12a22d1c.png",              imageAlt: "Sarah Chen"
            },
            {
              id: "3",              name: "David Rodriguez",              handle: "Director, FitPro Coaching",              testimonial: "Best investment we made for our business. The custom platform Prada Digital built has become our competitive advantage in the coaching space.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/professional-headshot-of-a-tech-startup--1772767674349-0d8ca5a8.png",              imageAlt: "David Rodriguez"
            },
            {
              id: "4",              name: "Emily Watson",              handle: "Managing Director, GrowthCorp",              testimonial: "From strategy to execution, Prada Digital delivered excellence. Our site conversion rate improved by 35% in the first quarter.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/professional-headshot-of-a-business-owne-1772767674444-cc28edcc.png",              imageAlt: "Emily Watson"
            },
            {
              id: "5",              name: "James Park",              handle: "VP Marketing, InnovateLab",              testimonial: "The team's expertise in both design and marketing strategy is unmatched. They helped us position our product perfectly in the market.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/professional-headshot-of-a-marketing-dir-1772767674859-0e7e269f.png",              imageAlt: "James Park"
            },
            {
              id: "6",              name: "Lisa Thompson",              handle: "Founder, VisionAI",              testimonial: "Working with Prada Digital was seamless. They delivered a platform that not only looks stunning but performs exceptionally well.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/professional-headshot-of-a-business-cons-1772767674606-e04f5c59.png",              imageAlt: "Lisa Thompson"
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Our Track Record"
          description="Proven results that demonstrate our commitment to client success."
          tag="Results Driven"
          tagIcon={TrendingUp}
          metrics={[
            {
              id: "1",              value: "150+",              description: "Successful Projects Delivered"
            },
            {
              id: "2",              value: "98%",              description: "Client Satisfaction Rate"
            },
            {
              id: "3",              value: "$50M+",              description: "Revenue Generated for Clients"
            },
            {
              id: "4",              value: "8yrs",              description: "Industry Experience"
            },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Ready to Grow Your Business?"
          description="Let's discuss your vision and create a digital strategy that drives real results. Get in touch with our team today."
          inputs={[
            { name: "company", type: "text", placeholder: "Company Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number" },
            { name: "website", type: "url", placeholder: "Current Website (Optional)" },
          ]}
          textarea={{
            name: "message",            placeholder: "Tell us about your project and goals...",            rows: 5,
            required: true,
          }}
          useInvertedBackground={false}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AYRczrLNdpiFfxzAseGwaKJUKm/a-modern-office-environment-with-profess-1772767676783-e1484ef6.png"
          imageAlt="Prada Digital team collaborating"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Send Message"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Prada Digital"
          copyrightText="© 2025 Prada Digital. Bringing traction to your business."
          socialLinks={[
            {
              icon: Twitter,
              href: "https://twitter.com",              ariaLabel: "Twitter"
            },
            {
              icon: Linkedin,
              href: "https://linkedin.com",              ariaLabel: "LinkedIn"
            },
            {
              icon: Instagram,
              href: "https://instagram.com",              ariaLabel: "Instagram"
            },
            {
              icon: Mail,
              href: "mailto:hello@pradadigital.com",              ariaLabel: "Email"
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
