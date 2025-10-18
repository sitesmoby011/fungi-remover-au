import { Button } from "@/components/ui/button";
import { TestimonialCard } from "@/components/TestimonialCard";
import { BenefitCard } from "@/components/BenefitCard";
import { IngredientCard } from "@/components/IngredientCard";
import { TrustBadge } from "@/components/TrustBadge";
import DisplayCards from "@/components/DisplayCards";
import { Check, Shield, Sparkles, Heart, Award, Leaf, Clock } from "lucide-react";
import productBottle from "@/assets/product-bottle.jpg";
import productSpray from "@/assets/product-spray.png";
import beforeAfter from "@/assets/before-after.jpg";
import doctorImage from "@/assets/doctor.jpg";

const AFFILIATE_URL = "https://f48ba9.euuunbed.cc/?rid=-7EBNQCgQAAHAJUgYABgEBEREKEQkKEQ1CEQ0SAAF_YWRjb21ibwEx&subacc=GOOGLE&subacc2=site&subacc3=Fungi&subacc4=remover";

const Index = () => {
  const handleCTAClick = () => {
    window.location.href = AFFILIATE_URL;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-[hsl(var(--info-blue)/0.05)] to-secondary/30 py-12 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-block bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(var(--gold-hover))] text-white px-6 py-2 rounded-full text-sm font-bold mb-6 animate-pulse shadow-lg">
              ⚡ LIMITED TIME OFFER - WHILE STOCKS LAST
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
              The 3-in-1 Solution to Kill Nail Fungus & Repair Damaged Nails
            </h1>
            
            <h2 className="text-xl md:text-2xl text-foreground/80 mb-6 max-w-4xl mx-auto leading-relaxed">
              <span className="bg-gradient-to-r from-primary via-[hsl(var(--info-blue))] to-primary bg-clip-text text-transparent font-bold">3X Triple Action Formula</span> • No Fungus • No Itching • No Breaking • 
              Eliminates the most stubborn nail fungus, so you never have to worry about covering up cracked, crumbling & yellow nails again!
            </h2>

            <div className="bg-gradient-to-r from-[hsl(var(--info-blue)/0.1)] via-primary/10 to-[hsl(var(--gold)/0.1)] border-2 border-[hsl(var(--info-blue)/0.5)] rounded-xl p-6 mb-8 max-w-2xl mx-auto shadow-xl">
              <p className="text-2xl font-bold bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(var(--info-blue))] bg-clip-text text-transparent mb-2">
                🎁 Claim Up to 2 Free Bottles + Free Shipping
              </p>
              <p className="text-destructive font-semibold">Offer expires soon - Limited stock available</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8 max-w-4xl mx-auto">
              {[
                { icon: <Check className="w-6 h-6" />, text: "Kills Nail Fungus at Source" },
                { icon: <Sparkles className="w-6 h-6" />, text: "Strengthens Brittle Nails" },
                { icon: <Heart className="w-6 h-6" />, text: "Reduces Discoloration" },
                { icon: <Shield className="w-6 h-6" />, text: "Prevents Nail Thickening" },
                { icon: <Leaf className="w-6 h-6" />, text: "Restores Skin Health" },
              ].map((benefit, index) => (
                <div 
                  key={index} 
                  className="flex flex-col items-center text-center animate-fade-in hover-scale transition-all duration-300" 
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground mb-2 transition-transform duration-300 hover:scale-110 hover:shadow-lg">
                    {benefit.icon}
                  </div>
                  <p className="text-sm font-medium text-foreground">{benefit.text}</p>
                </div>
              ))}
            </div>

            <Button 
              variant="cta" 
              size="xl" 
              onClick={handleCTAClick}
              className="mb-4 w-full md:w-auto animate-scale-in hover:animate-pulse transition-all duration-300"
              style={{ animationDelay: '0.8s' }}
            >
              Claim Your Free Bottles Now
            </Button>
            
            <p className="text-foreground/70 font-medium">
              ✓ Beat Nail Fungus or Your Money Back!
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-6 mb-8">
              <div className="inline-flex items-center gap-2 bg-[hsl(var(--info-blue)/0.1)] border border-[hsl(var(--info-blue)/0.3)] px-4 py-2 rounded-full hover:bg-[hsl(var(--info-blue)/0.2)] hover:scale-105 transition-all duration-300">
                <Shield className="w-5 h-5 text-[hsl(var(--info-blue))]" />
                <span className="text-sm font-medium text-foreground">60-Day Money Back</span>
              </div>
              <TrustBadge type="natural" text="100% Natural Formula" />
              <div className="inline-flex items-center gap-2 bg-[hsl(var(--gold)/0.1)] border border-[hsl(var(--gold)/0.3)] px-4 py-2 rounded-full hover:bg-[hsl(var(--gold)/0.2)] hover:scale-105 transition-all duration-300">
                <Award className="w-5 h-5 text-[hsl(var(--gold))]" />
                <span className="text-sm font-medium text-foreground">5,000+ Reviews</span>
              </div>
            </div>

            {/* Product Image Hero */}
            <div className="mt-8 animate-scale-in" style={{ animationDelay: '1s' }}>
              <img 
                src={productSpray} 
                alt="Fungi Remover instant relief anti-fungal liquid spray - kills 6 types of fungus" 
                className="mx-auto max-w-md w-full hover:scale-110 transition-transform duration-500 drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Agitation */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 animate-fade-in">
            Go Barefoot With Confidence
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Tired of hiding your feet at the beach or pool? Embarrassed by yellow, thick, itchy nails ruining your summers across Australia? 
            Fungi Remover changes that in weeks, giving you the confidence to show off healthy, beautiful nails wherever you go.
          </p>
          <img 
            src={beforeAfter} 
            alt="Before and after nail fungus treatment results showing transformation from damaged to healthy nails" 
            className="mt-8 rounded-xl shadow-2xl mx-auto max-w-2xl w-full animate-scale-in hover:scale-105 transition-transform duration-500"
            style={{ animationDelay: '0.4s' }}
          />
        </div>
      </section>

      {/* Social Proof Section 1 */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Proof is in the Results
            </h2>
            <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
              Find out how Fungi Remover has helped people get rid of nail fungus & enjoy improved nail health and appearance 
              in as little as 30 days! Over 5,000 5-Star Verified Customer Reviews.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <TestimonialCard
                name="Emma P."
                location="Sydney, NSW"
                days="28 Days"
                quote="I can finally wear my favorite footwear again! My nails look completely normal now. The transformation happened so quickly, I couldn't believe it. In just 4 weeks, my embarrassing nail fungus was completely gone!"
              />
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <TestimonialCard
                name="Michael C."
                location="Melbourne, VIC"
                days="40 Days"
                quote="Flushes out toenail fungus at the source! I've tried everything over the years - creams, pills, you name it. Nothing worked until Fungi Remover. My nails are healthy and strong now. Complete recovery in just over a month!"
              />
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <TestimonialCard
                name="Sarah T."
                location="Brisbane, QLD"
                days="18 Days"
                quote="It's easy to use & the results are visible within days! The itching stopped almost immediately, and I could see my nails getting healthier each week. Best investment I've made for my health. Thank you!"
              />
            </div>
          </div>

          <div className="text-center animate-scale-in" style={{ animationDelay: '0.5s' }}>
            <Button 
              variant="cta" 
              size="lg" 
              onClick={handleCTAClick}
              className="hover-scale"
            >
              See Real Results - Get Yours Today
            </Button>
          </div>
        </div>
      </section>

      {/* Product Introduction */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Introducing Fungi Remover Nail Fungal Treatment
              </h2>
              <h3 className="text-xl md:text-2xl text-primary font-bold mb-6">
                Triple Action Formula Treats & Prevents Nail Fungus
              </h3>
              <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                Medical-strength topical formula as an alternative to surgery or expensive prescription pills. 
                Our clinically proven, all-natural ingredients penetrate deep beneath the nail bed to flush fungus 
                from its source, while simultaneously strengthening and repairing damaged nails.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed mb-8">
                Unlike harsh chemical treatments, Fungi Remover works with your body's natural healing processes 
                to eliminate fungal infections permanently. Safe for daily use with no side effects.
              </p>
              <Button 
                variant="cta" 
                size="lg" 
                onClick={handleCTAClick}
                className="w-full md:w-auto hover-scale"
              >
                Get Fungi Remover Now
              </Button>
            </div>
            <div className="animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <img 
                src={productBottle} 
                alt="Fungi Remover natural nail fungus treatment bottle with dropper for precise application" 
                className="rounded-xl shadow-2xl w-full hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Display Cards */}
      <section className="py-20 bg-muted/20 overflow-hidden animate-fade-in">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gold to-info-blue bg-clip-text text-transparent">
            Proven Results
          </h2>
          <DisplayCards />
        </div>
      </section>

      {/* Benefits Deep Dive */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary via-[hsl(var(--info-blue))] to-[hsl(var(--gold))] bg-clip-text text-transparent mb-12 text-center animate-fade-in">
            Fungi Remover Formula Delivers Visible Results
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <BenefitCard
              title="Kills Nail Fungus"
              description="Our powerful anti-fungal essential oil blend penetrates deep beneath the nail bed to flush out stubborn fungus at the source. See visible improvements in less than 30 days!"
              icon={<Shield className="w-6 h-6 text-primary-foreground" />}
            />
            <BenefitCard
              title="Strengthens Brittle Nails"
              description="Hydrates & nourishes cuticles and the surrounding skin. Promotes healthy nail growth and prevents future cracking, splitting, and breaking."
              icon={<Award className="w-6 h-6 text-primary-foreground" />}
            />
            <BenefitCard
              title="Restores Nail Shine"
              description="Reduces yellow-blackish discoloration caused by fungal infections. Returns nails to their natural, healthy pink color with a beautiful shine."
              icon={<Sparkles className="w-6 h-6 text-primary-foreground" />}
            />
            <BenefitCard
              title="Reduces Nail Thickening"
              description="Reduces inflammation & flushes out the buildup that causes thick, unsightly nails. Helps nails return to their normal, healthy thickness."
              icon={<Heart className="w-6 h-6 text-primary-foreground" />}
            />
            <BenefitCard
              title="Restores Skin Health"
              description="Improves the health of skin surrounding the nails. Soothes irritation, reduces redness, and creates a protective barrier against future infections."
              icon={<Leaf className="w-6 h-6 text-primary-foreground" />}
            />
            <BenefitCard
              title="Fast-Acting Formula"
              description="Unlike slow-working treatments, Fungi Remover starts working immediately. Most users see noticeable improvements within the first 2-3 weeks of consistent use."
              icon={<Clock className="w-6 h-6 text-primary-foreground" />}
            />
          </div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[hsl(var(--info-blue))] via-primary to-[hsl(var(--gold))] bg-clip-text text-transparent mb-4">
              Clinically Proven Ingredients Inside Each Drop Of Fungi Remover
            </h2>
            <p className="text-xl font-bold bg-gradient-to-r from-primary to-[hsl(var(--info-blue))] bg-clip-text text-transparent mb-6">
              Just The Good Stuff, No Harmful Nasties
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <TrustBadge type="natural" text="Chemical Free" />
              <TrustBadge type="natural" text="Paraben Free" />
              <TrustBadge type="quality" text="Clinically Tested" />
              <TrustBadge type="verified" text="Dermatologist Approved" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <IngredientCard
              name="Tea Tree Oil"
              benefits={[
                "Fights infection naturally",
                "Prevents re-infection",
                "Reduces discoloration",
              ]}
            />
            <IngredientCard
              name="Clove Bud Oil"
              benefits={[
                "Powerful anti-fungal properties",
                "Stimulates healthy regrowth",
                "Reduces itching & irritation",
              ]}
            />
            <IngredientCard
              name="Almond Oil"
              benefits={[
                "Nail superfood for strength",
                "Anti-microbial protection",
                "Deeply soothing",
              ]}
            />
            <IngredientCard
              name="Flaxseed Oil"
              benefits={[
                "Natural anti-fungal agent",
                "Reduces inflammation",
                "Strengthens cuticles",
              ]}
            />
            <IngredientCard
              name="Lemongrass Oil"
              benefits={[
                "Treats dermatophyte fungus",
                "Reduces nail discoloration",
                "Prevents cracking",
              ]}
            />
            <IngredientCard
              name="Tocopherol (Vitamin E)"
              benefits={[
                "Vitamin E rich formula",
                "Protects dermis layer",
                "Reduces nail thickening",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Doctor Endorsement */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
            Doctor Approved Nail Fungal Treatment
          </h2>

          <div className="bg-card border border-border rounded-xl p-8 shadow-lg">
            <div className="flex flex-col md:flex-row gap-6 items-start mb-6">
              <img 
                src={doctorImage} 
                alt="Dr. Rachel Rodriguez, board-certified dermatologist recommending Fungi Remover" 
                className="w-32 h-32 rounded-full object-cover shadow-lg flex-shrink-0"
              />
              <div className="flex-1">
                <blockquote className="text-lg text-foreground/90 leading-relaxed italic mb-4">
                  "I've read the science behind Fungi Remover and seen the amazing success stories from my own patients. 
                  The combination of natural anti-fungal oils with nail-strengthening ingredients creates a powerful, 
                  safe alternative to oral medications. I confidently recommend it to anyone struggling with nail fungus!"
                </blockquote>
                <p className="font-bold text-foreground">Dr. Rachel Rodriguez</p>
                <p className="text-foreground/70">Board-Certified Dermatologist</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-secondary/50 p-6 rounded-lg">
                <h4 className="font-bold text-lg text-foreground mb-3">Flushes Surface Fungus</h4>
                <p className="text-foreground/80">
                  Penetrates the nail surface to eliminate visible fungal infections, reducing discoloration and restoring clarity.
                </p>
              </div>
              <div className="bg-secondary/50 p-6 rounded-lg">
                <h4 className="font-bold text-lg text-foreground mb-3">Eliminates Nail Bed Fungus</h4>
                <p className="text-foreground/80">
                  Reaches deep beneath the nail to target fungus at its source, preventing regrowth and ensuring lasting results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Timeline */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            How Fungi Remover Works To Treat & Prevent Nail Fungus
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border-2 border-[hsl(var(--info-blue)/0.5)] rounded-xl p-8 text-center relative hover:shadow-2xl transition-all duration-300">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[hsl(var(--info-blue))] to-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                1
              </div>
              <h3 className="text-xl font-bold text-foreground mt-4 mb-4">Weeks 1-3</h3>
              <h4 className="text-[hsl(var(--info-blue))] font-bold mb-4">Initial Treatment Phase</h4>
              <ul className="text-left space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Reduces itching & discomfort</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Treats surface fungus</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Nourishes cuticles & skin</span>
                </li>
              </ul>
            </div>

            <div className="bg-card border-2 border-primary/50 rounded-xl p-8 text-center relative hover:shadow-2xl transition-all duration-300">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-[hsl(var(--gold))] text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                2
              </div>
              <h3 className="text-xl font-bold text-foreground mt-4 mb-4">Weeks 3-6</h3>
              <h4 className="text-primary font-bold mb-4">Deep Healing Phase</h4>
              <ul className="text-left space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Reduces nail thickening</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Restores natural color & shine</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Stimulates healthy regrowth</span>
                </li>
              </ul>
            </div>

            <div className="bg-card border-2 border-[hsl(var(--gold)/0.5)] rounded-xl p-8 text-center relative hover:shadow-2xl transition-all duration-300">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(var(--info-blue))] text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                3
              </div>
              <h3 className="text-xl font-bold text-foreground mt-4 mb-4">Weeks 6-9</h3>
              <h4 className="text-[hsl(var(--gold))] font-bold mb-4">Complete Recovery</h4>
              <ul className="text-left space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Prevents re-infection</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Hydrates & protects skin</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Restores full nail strength</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Hear What Customers Have To Say About Fungi Remover
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Check key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-3 italic">"Finally an anti-fungal product that works!"</p>
              <p className="text-sm text-muted-foreground">- Nelson A., Adelaide</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Check key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-3 italic">"100% fungus free nails in 2 months."</p>
              <p className="text-sm text-muted-foreground">- Harry G., Perth</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Check key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-3 italic">"My nails have never looked this good!"</p>
              <p className="text-sm text-muted-foreground">- Kate M., Canberra</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Check key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-3 italic">"No more embarrassing yellow nails."</p>
              <p className="text-sm text-muted-foreground">- David L., Hobart</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Check key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-3 italic">"Worth every penny! Life-changing results."</p>
              <p className="text-sm text-muted-foreground">- Rebecca S., Gold Coast</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Check key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-3 italic">"Simple to use and actually works!"</p>
              <p className="text-sm text-muted-foreground">- Tom W., Darwin</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Ready to Reclaim Your Nails?
          </h2>
          <p className="text-xl text-foreground/80 mb-8">
            Join thousands of Australians who've eliminated nail fungus for good
          </p>

          <div className="bg-primary/10 border-2 border-primary rounded-xl p-8 mb-8">
            <p className="text-3xl font-bold text-foreground mb-4">
              🎁 Special Offer: Up to 2 Free Bottles
            </p>
            <p className="text-xl text-foreground/80 mb-4">
              + FREE Australia-Wide Shipping
            </p>
            <p className="text-destructive font-bold text-lg">
              ⚠️ Limited Stock - Claim Your Bottles Before They're Gone
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              variant="cta" 
              size="xl" 
              onClick={handleCTAClick}
              className="flex-1 sm:flex-initial"
            >
              Get Fungi Remover Today
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <TrustBadge type="guarantee" text="60-Day Money-Back Guarantee" />
            <TrustBadge type="verified" text="5,000+ Verified Reviews" />
            <TrustBadge type="natural" text="100% Natural Ingredients" />
          </div>

          <div className="bg-card border border-border rounded-lg p-6 max-w-2xl mx-auto">
            <p className="text-lg font-bold text-foreground mb-2">
              ✓ Beat Nail Fungus or Your Money Back!
            </p>
            <p className="text-foreground/70 mb-4">
              We're so confident in Fungi Remover that we offer a full 60-day money-back guarantee. 
              If you're not completely satisfied with your results, simply return it for a full refund.
            </p>
            <p className="text-sm text-muted-foreground">
              Questions? Email us at support@thefungusremover.com
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 py-8 border-t border-border">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <p className="text-muted-foreground text-sm">
            © 2025 Fungi Remover. All rights reserved. | 
            Free shipping available Australia-wide on all orders.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            These statements have not been evaluated by the TGA. This product is not intended to diagnose, treat, cure, or prevent any disease. 
            Individual results may vary.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
