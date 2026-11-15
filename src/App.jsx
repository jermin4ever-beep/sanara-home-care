import React, { useState } from 'react';
import {
  ShieldCheck,
  Clock,
  Sparkles,
  Utensils,
  Car,
  Home,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Menu,
  X,
  Users,
  Smile,
  Phone
} from 'lucide-react';
import { supabase } from './lib/supabase';

const PHOTO_HERO = '/photo-hero-sofa.webp';
const PHOTO_KITCHEN = '/photo-kitchen.webp';
const PHOTO_PUZZLE = '/photo-puzzle.webp';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCareFor, setSelectedCareFor] = useState('My Parent');
  const [selectedServices, setSelectedServices] = useState(['Companionship']);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    town: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const toggleServicePill = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleIntakeSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (supabase) {
        await supabase.from('care_inquiries').insert([
          {
            care_for: selectedCareFor,
            services_needed: selectedServices,
            full_name: formData.name,
            phone: formData.phone,
            email: formData.email,
            town: formData.town,
            notes: formData.notes
          }
        ]);
      }
    } catch (err) {
      console.error('Supabase log note:', err);
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const supportServices = [
    {
      icon: Utensils,
      tag: 'Nourishment',
      title: 'Meal Preparation & Hydration',
      description:
        'Fresh, wholesome home-cooked meals tailored to dietary preferences, cultural favorites, and physician-recommended nutrition plans.',
      highlights: ['Custom grocery list planning', 'Fresh meal prep & storage', 'Gentle hydration reminders']
    },
    {
      icon: Car,
      tag: 'Independence',
      title: 'Errands & Accompanied Transportation',
      description:
        'Safe, door-through-door support for doctor visits, pharmacy pickups, grocery shopping, and community outings across Connecticut.',
      highlights: ['Medical appointment escort', 'Prescription & grocery runs', 'Social & religious outings']
    },
    {
      icon: ShieldCheck,
      tag: 'Daily Confidence',
      title: 'Safety Supervision & Routine Support',
      description:
        'Attentive non-medical oversight, medication reminders, and structured morning or evening routines that support aging in place.',
      highlights: ['Timely medication reminders', 'Fall-prevention awareness', 'Morning & bedtime check-ins']
    }
  ];

  return (
    <div id="top" className="min-h-screen mesh-surface text-slate antialiased">
      {/* Top reassurance bar — live architecture */}
      <div className="bg-gradient-to-r from-[#03396C] via-[#02518f] to-[#007791] text-white text-sm py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <MapPin className="w-4 h-4 text-cyan shrink-0" />
            <span>Based in Windsor, serving Hartford County • 45 Strawberry Hill, Windsor, CT 06095</span>
          </div>
          <a href="tel:8602656211" className="hidden sm:inline-flex items-center gap-1.5 text-white/95 hover:text-white">
            <Phone className="w-3.5 h-3.5 text-lime" />
            (860) 265-6211
          </a>
        </div>
      </div>

      {/* Sticky header */}
      <header className="sticky top-0 z-50 bg-canvas/85 backdrop-blur-md border-b border-border-cool">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center focus:outline-none">
            <img
              src="/sanara-logo.png"
              alt="Sanara Home Care"
              className="h-12 md:h-14 w-auto object-contain"
              loading="eager"
              fetchPriority="high"
            />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-[17px] font-medium text-slate">
            <a href="#services" className="hover:text-sapphire transition-colors py-2">Our Services</a>
            <a href="#trust" className="hover:text-sapphire transition-colors py-2">Caregivers</a>
            <a href="#consultation" className="hover:text-sapphire transition-colors py-2">Care Assessment</a>
          </nav>
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full cta-gradient font-medium transition-all shadow-soft min-h-[48px]"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-3 rounded-xl border border-border-cool text-ink hover:bg-mist"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-canvas/95 border-b border-border-cool px-6 py-6 space-y-4">
            <div className="flex flex-col space-y-3 text-lg font-medium text-ink">
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-2">Our Services</a>
              <a href="#trust" onClick={() => setMobileMenuOpen(false)} className="py-2">Caregivers</a>
              <a href="#consultation" onClick={() => setMobileMenuOpen(false)} className="py-2">Book Free Consultation</a>
            </div>
          </div>
        )}
      </header>

      {/* 1) Hero — sofa photo + floating trust overlays */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[1.05fr_0.95fr] gap-8 md:gap-10 items-start">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card text-sapphire text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-cyan" />
              <span>Elevated Homemaker & Companion Care in Connecticut</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-semibold text-ink leading-tight md:leading-snug py-1 overflow-visible tracking-tight">
              Thoughtful, dignified support in the comfort of{' '}
              <span className="italic font-normal text-gradient leading-tight md:leading-snug py-1 overflow-visible inline-block">home.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate leading-relaxed max-w-2xl">
              Sanara Home Care pairs your loved one with warm, thoroughly vetted companions who bring calm, structure, and genuine connection to everyday living—giving families across Connecticut complete peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full cta-gradient text-lg font-medium transition-all shadow-soft min-h-[54px]"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>Request a Custom Care Plan</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full glass-card text-ink text-lg font-medium hover:bg-mist transition-all min-h-[54px]"
              >
                <span>Explore Our Services</span>
              </a>
            </div>
            <div className="pt-5 border-t border-border-cool grid grid-cols-1 sm:grid-cols-3 gap-4 text-[16px] text-slate">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald shrink-0" />
                <span>100% Background-Checked</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald shrink-0" />
                <span>No Long-Term Lock-In Contracts</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald shrink-0" />
                <span>Personalized Caregiver Matching</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -z-10 -bottom-10 -left-10 w-[180px] h-[180px] rounded-full bg-cyan/25 blur-2xl" />
            <div className="absolute -z-10 -top-8 -right-6 w-[160px] h-[160px] rounded-full bg-emerald/20 blur-2xl" />
            <div className="relative rounded-[28px] overflow-hidden bg-white shadow-float border border-black/[0.06] aspect-[4/3.2] md:aspect-[1.05/1]">
              <img
                src={PHOTO_HERO}
                alt="Caregiver in mustard yellow cardigan with senior in pink sweater holding hands on couch"
                className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
                loading="eager"
                fetchPriority="high"
              />
              {/* Soft edge wash only — keep faces clear */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

              {/* Margin-only floating badges — corners, never over faces */}
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.04em] shadow-sm text-sapphire flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan" />
                Photo ID Verified
              </div>

              <div className="absolute top-3 right-3 bg-white rounded-[16px] border border-black/10 shadow-float p-3 max-w-[160px]">
                <div className="flex items-center gap-2 mb-1">
                  <img
                    src="/sanara-logo.png"
                    alt=""
                    className="h-7 w-7 object-contain rounded-md"
                  />
                  <span className="text-[11px] font-bold text-sapphire uppercase tracking-wide">ID Badge</span>
                </div>
                <p className="text-[11px] text-slate leading-snug">
                  Photo ID Verified — trusted companions
                </p>
              </div>

              <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur rounded-[14px] px-3 py-2 shadow-sm max-w-[58%]">
                <div className="text-[12px] font-semibold text-ink">Live-in comfort ✓</div>
                <div className="text-[11px] text-slate">Maria & Edith — Together 14 months</div>
              </div>
              <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur text-sapphire rounded-full px-3 py-1 text-[10px] font-semibold tracking-wide shadow-sm border border-black/5">
                Windsor home
              </div>
            </div>

            <div className="mt-5 glass-card rounded-3xl p-6 space-y-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-mist text-xs uppercase tracking-wider font-semibold text-sapphire">
                The Sanara Standard
              </span>
              <h2 className="font-serif text-2xl font-medium leading-snug text-ink">
                “Care that feels like family, delivered with quiet professionalism.”
              </h2>
              <p className="text-slate text-base leading-relaxed">
                Every care plan is co-designed with your family—respecting personal routines, favorite meals, and independence at every step.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2–3) Service photo cards — kitchen then puzzle — plus supporting vercel services */}
      <section id="services" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-mint/50 border-y border-border-cool">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-4 overflow-visible">
            <span className="text-sm font-semibold uppercase tracking-widest text-sapphire">
              Comprehensive Non-Medical Support
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink leading-tight md:leading-snug py-1 overflow-visible">
              Tailored daily assistance designed around your loved one’s{' '}
              <span className="text-gradient italic font-normal leading-tight md:leading-snug py-1 overflow-visible inline-block">rhythm.</span>
            </h2>
            <p className="text-lg text-slate leading-relaxed">
              We focus on the practical tasks and warm human connection that make independent living safe, joyful, and sustainable.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-4 md:gap-5">
            {/* Service card 1 — kitchen: image top, copy below (no text over faces) */}
            <div className="md:col-span-7 group bg-white rounded-[24px] md:rounded-[28px] border border-black/[0.06] overflow-hidden shadow-soft flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden bg-mist shrink-0">
                <img
                  src={PHOTO_KITCHEN}
                  alt="Homemaker services - diverse caregivers in kitchen assisting with meal prep"
                  className="img-zoom absolute inset-0 h-full w-full object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur rounded-full px-3 py-1.5 text-[11px] font-semibold text-sapphire shadow-sm">
                  01 / Homemaker
                </div>
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur rounded-full px-3 py-1.5 text-[11px] font-semibold text-sapphire shadow-sm flex items-center gap-1.5">
                  <Home className="w-3.5 h-3.5 text-cyan" />
                  Calm Environment
                </div>
              </div>
              <div className="p-6 md:p-8 space-y-4 bg-white">
                <h3 className="font-serif text-2xl md:text-3xl font-semibold text-ink leading-tight md:leading-snug py-1 overflow-visible">
                  Homemaker & Light Housekeeping
                </h3>
                <p className="text-slate text-[15px] md:text-base max-w-xl leading-relaxed">
                  Keeping the home sanctuary spotless, organized, and hazard-free without disrupting your loved one’s cherished routines.
                </p>
                <div className="flex flex-wrap gap-2 text-[12px]">
                  <span className="rounded-full bg-mist text-sapphire px-3 py-1.5 font-medium">Laundry & fresh linens</span>
                  <span className="rounded-full bg-mist text-sapphire px-3 py-1.5 font-medium">Dusting, vacuuming & tidying</span>
                  <span className="rounded-full bg-mist text-sapphire px-3 py-1.5 font-medium">Kitchen & bathroom sanitization</span>
                </div>
              </div>
            </div>

            {/* Service card 2 — puzzle: text above, photo below */}
            <div className="md:col-span-5 feature-dark rounded-[24px] md:rounded-[28px] relative p-6 md:p-7 flex flex-col">
              <div className="absolute top-0 right-0 w-[140px] h-[140px] bg-white/10 rounded-full blur-[18px] pointer-events-none" />
              <div className="relative space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white">
                  02 / Companion Care
                </div>
                <div className="flex items-center gap-2 text-cyan">
                  <Smile className="w-5 h-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Connection & Joy</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white leading-tight md:leading-snug py-1 overflow-visible">
                  Companion Care & Social Engagement
                </h3>
                <p className="text-white/85 text-[15px] leading-relaxed">
                  Meaningful daily conversation, shared hobbies, cognitive games, and warm companionship that prevent isolation and keep spirits bright.
                </p>
                <ul className="space-y-1.5 text-[13px] text-white/90">
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-cyan" />Daily check-ins & conversation</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-cyan" />Accompanied walks & hobbies</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-cyan" />Memory & cognitive engagement</li>
                </ul>
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] mt-6 shrink-0">
                <img
                  src={PHOTO_PUZZLE}
                  alt="Senior in bright pink cardigan with caregiver in terracotta red doing puzzle together"
                  className="img-zoom absolute inset-0 h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Respite feature card — live mid-grid companion */}
            <div className="md:col-span-5 glass-card rounded-[24px] md:rounded-[28px] p-6 md:p-7 flex flex-col justify-between min-h-[280px]">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-mist flex items-center justify-center text-sapphire">
                  <Clock className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate">Family Relief</span>
                <h3 className="font-serif text-2xl font-semibold text-ink">Flexible Respite Care for Families</h3>
                <p className="text-[16px] text-slate leading-relaxed">
                  Dependable short-term or recurring coverage so family caregivers can rest, work, or travel with complete peace of mind.
                </p>
              </div>
              <ul className="mt-6 pt-5 border-t border-border-cool space-y-2 text-[14px] text-ink">
                <li className="flex items-center gap-2.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan" />Flexible hourly or daily blocks</li>
                <li className="flex items-center gap-2.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan" />Seamless routine handoffs</li>
                <li className="flex items-center gap-2.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan" />Real-time family updates</li>
              </ul>
            </div>

            <div className="md:col-span-7 feature-dark rounded-[24px] md:rounded-[28px] p-6 md:p-7 relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-[220px] h-[220px] rounded-full bg-cyan/20 blur-[2px]" />
              <div className="relative grid md:grid-cols-[1.2fr_0.8fr] gap-6 h-full items-center">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-cyan">
                    <Users className="w-5 h-5" />
                    <span className="text-xs font-semibold uppercase tracking-wider">1-on-1 Consistency</span>
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-white">
                    Dedicated companion consistency
                  </h3>
                  <p className="text-white/85 leading-relaxed">
                    Every care plan is co-designed with your family—respecting personal routines, favorite meals, and independence at every step.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="rounded-full bg-white/10 px-3 py-1.5 text-[12px]">CT DCP registered</span>
                    <span className="rounded-full bg-white/10 px-3 py-1.5 text-[12px]">State registered & insured</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[20px] overflow-hidden aspect-[0.9/1] bg-white/5 border border-white/10">
                    <img src={PHOTO_HERO} alt="" className="h-full w-full object-cover object-[30%_20%]" loading="lazy" />
                  </div>
                  <div className="rounded-[20px] overflow-hidden aspect-[0.9/1] bg-white/5 border border-white/10 mt-6">
                    <img src={PHOTO_PUZZLE} alt="" className="h-full w-full object-cover object-[70%_15%]" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {supportServices.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="rounded-3xl glass-card p-8 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-mist flex items-center justify-center text-sapphire">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-mint text-slate">
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-ink">{service.title}</h3>
                    <p className="text-[17px] text-slate leading-relaxed">{service.description}</p>
                  </div>
                  <ul className="mt-6 pt-5 border-t border-border-cool space-y-2.5 text-[15px] text-ink">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4) Mid-page trust & caregiver profiles */}
      <section id="trust" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-sm font-semibold uppercase tracking-widest text-sapphire">Why families choose Sanara</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              How care begins with Sanara
            </h2>
            <p className="text-lg text-slate">
              Starting home care shouldn’t feel overwhelming. We guide your family through three calm, structured steps.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-4 md:gap-5">
            <div className="md:col-span-5 glass-card rounded-[24px] p-6 flex flex-col justify-between">
              <div>
                <div className="flex -space-x-3 mb-5">
                  <img
                    src={PHOTO_HERO}
                    alt=""
                    className="w-14 h-14 rounded-full object-cover object-[28%_18%] border-2 border-white shadow-soft"
                    loading="lazy"
                  />
                  <img
                    src={PHOTO_PUZZLE}
                    alt=""
                    className="w-14 h-14 rounded-full object-cover object-[72%_12%] border-2 border-white shadow-soft"
                    loading="lazy"
                  />
                  <img
                    src={PHOTO_KITCHEN}
                    alt=""
                    className="w-14 h-14 rounded-full object-cover object-[48%_20%] border-2 border-white shadow-soft"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-ink">Personalized Caregiver Matching</h3>
                <p className="mt-3 text-slate leading-relaxed">
                  We design a clear, customized homemaker & companion schedule and match your loved one with a vetted caregiver who fits their temperament.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-mist px-3 py-1.5 text-[12px] font-semibold text-sapphire">100% Background-Checked</span>
                <span className="rounded-full bg-mint px-3 py-1.5 text-[12px] font-semibold text-sapphire">Photo ID Verified</span>
              </div>
            </div>

            <div className="md:col-span-7 feature-dark rounded-[24px] p-6 md:p-7 flex items-center justify-between gap-6 flex-col sm:flex-row">
              <div className="space-y-4 max-w-lg">
                <h3 className="font-serif text-2xl md:text-3xl font-semibold text-white">Family caregiver relief</h3>
                <p className="text-white/85 leading-relaxed">
                  Dependable short-term or recurring coverage so family caregivers can rest, work, or travel with complete peace of mind.
                </p>
                <ul className="space-y-2.5 text-[15px] text-white/90">
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-lime shrink-0" />Licensed • Bonded • Background-checked</li>
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-lime shrink-0" />No Long-Term Lock-In Contracts</li>
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-lime shrink-0" />CT DCP — State registered & insured agency</li>
                </ul>
              </div>
              <div className="shrink-0 grid gap-3">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-cyan/40 shadow-float">
                  <img src={PHOTO_HERO} alt="" className="h-full w-full object-cover object-[30%_15%]" loading="lazy" />
                </div>
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-emerald/40 shadow-float ml-8">
                  <img src={PHOTO_KITCHEN} alt="" className="h-full w-full object-cover object-center" loading="lazy" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Complimentary Care Conversation',
                desc: 'We listen to your family’s needs, daily routines, schedule preferences, and personality traits over the phone or in person.'
              },
              {
                step: '02',
                title: 'Thoughtful Careplan & Match',
                desc: 'We design a clear, customized homemaker & companion schedule and match your loved one with a vetted caregiver who fits their temperament.'
              },
              {
                step: '03',
                title: 'Ongoing Support & Check-Ins',
                desc: 'Care begins smoothly with proactive communication, flexible schedule adjustments, and dedicated family support whenever you need us.'
              }
            ].map((item) => (
              <div key={item.step} className="rounded-3xl glass-card p-8 space-y-4">
                <span className="font-serif text-4xl font-semibold text-gradient">{item.step}</span>
                <h3 className="font-serif text-2xl font-semibold text-ink">{item.title}</h3>
                <p className="text-[17px] text-slate leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5) Bottom CTA — We'll come to you + dual thumbnails */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-mist/70 border-t border-border-cool">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-5">
            <span className="text-sm font-semibold uppercase tracking-widest text-sapphire">Free In-Home Assessment</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              We’ll come to you. No cost. No pressure.
            </h2>
            <p className="text-lg text-slate leading-relaxed">
              We meet your family at home in Hartford County, listen to your needs, and build a custom plan — thoughtful, dignified support with genuine connection.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a href="tel:8602656211" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full cta-gradient font-semibold min-h-[48px]">
                <Phone className="w-4 h-4" />
                Call (860) 265-6211
              </a>
              <a href="mailto:care@sanarahomecare.com" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full glass-card font-semibold text-ink min-h-[48px]">
                care@sanarahomecare.com
              </a>
            </div>
          </div>
          <div className="md:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative rounded-[20px] overflow-hidden aspect-[0.9/1] shadow-soft border border-black/[0.06]">
              <img
                src={PHOTO_HERO}
                alt="Client assisted on couch"
                className="h-full w-full object-cover object-[center_28%]"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur rounded-full px-3 py-1 text-[10px] font-semibold text-sapphire shadow-sm">
                Windsor • Live-in
              </div>
            </div>
            <div className="relative rounded-[20px] overflow-hidden aspect-[0.9/1] shadow-soft border border-black/[0.06] mt-6">
              <img
                src={PHOTO_KITCHEN}
                alt="Kitchen assistance"
                className="h-full w-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur rounded-full px-3 py-1 text-[10px] font-semibold text-sapphire shadow-sm">
                Hartford County
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vercel intake form — kept above footer */}
      <section id="consultation" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto rounded-[32px] glass-card p-8 sm:p-12">
          {submitted ? (
            <div className="text-center py-12 space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald/10 text-emerald flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-serif text-3xl font-semibold text-ink">
                Thank you, {formData.name || 'Friend'}.
              </h3>
              <p className="text-lg text-slate max-w-xl mx-auto">
                We have received your care inquiry for <strong>{selectedCareFor}</strong>. A Sanara Care Coordinator will reach out shortly to discuss a personalized plan.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 rounded-full border border-border-cool text-base font-medium hover:bg-mist"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleIntakeSubmit} className="space-y-8">
              <div className="space-y-3">
                <span className="text-sm font-semibold uppercase tracking-widest text-sapphire">
                  30-Second Care Inquiry
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
                  Let’s build a comforting care plan together.
                </h2>
                <p className="text-lg text-slate">
                  Select a few quick options below and we will follow up with a no-pressure consultation.
                </p>
              </div>
              <div className="space-y-3">
                <label className="block text-base font-semibold text-ink">
                  1. Who are you seeking care for?
                </label>
                <div className="flex flex-wrap gap-3">
                  {['My Parent', 'My Spouse / Partner', 'Myself', 'Another Loved One'].map((person) => (
                    <button
                      type="button"
                      key={person}
                      onClick={() => setSelectedCareFor(person)}
                      className={`px-5 py-3 rounded-full text-base font-medium transition-all min-h-[48px] ${
                        selectedCareFor === person
                          ? 'cta-gradient shadow-soft'
                          : 'bg-canvas border border-border-cool text-ink hover:bg-mist'
                      }`}
                    >
                      {person}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <label className="block text-base font-semibold text-ink">
                  2. What kind of support would be most helpful? (Select all that apply)
                </label>
                <div className="flex flex-wrap gap-3">
                  {[
                    'Companionship',
                    'Meal Preparation',
                    'Light Housekeeping',
                    'Errands & Transportation',
                    'Respite Care',
                    'Not Sure Yet'
                  ].map((service) => {
                    const active = selectedServices.includes(service);
                    return (
                      <button
                        type="button"
                        key={service}
                        onClick={() => toggleServicePill(service)}
                        className={`px-5 py-3 rounded-full text-base font-medium transition-all min-h-[48px] ${
                          active
                            ? 'bg-sapphire text-white shadow-soft'
                            : 'bg-canvas border border-border-cool text-ink hover:bg-mist'
                        }`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <label className="block text-base font-medium text-ink mb-2">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Nathalie Williams"
                    className="w-full px-4 py-3.5 rounded-2xl bg-canvas border border-border-cool text-lg text-ink focus:outline-none focus:ring-2 focus:ring-cyan min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-ink mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(860) 555-0199"
                    className="w-full px-4 py-3.5 rounded-2xl bg-canvas border border-border-cool text-lg text-ink focus:outline-none focus:ring-2 focus:ring-cyan min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-ink mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3.5 rounded-2xl bg-canvas border border-border-cool text-lg text-ink focus:outline-none focus:ring-2 focus:ring-cyan min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-ink mb-2">Connecticut Town / Zip Code</label>
                  <input
                    type="text"
                    value={formData.town}
                    onChange={(e) => setFormData({ ...formData, town: e.target.value })}
                    placeholder="e.g., Windsor, West Hartford, Bloomfield"
                    className="w-full px-4 py-3.5 rounded-2xl bg-canvas border border-border-cool text-lg text-ink focus:outline-none focus:ring-2 focus:ring-cyan min-h-[52px]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="notes" className="block text-base font-medium text-ink mb-2">
                  Anything we should know?
                </label>
                <textarea
                  id="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Schedule preferences, daily routines, or questions for your care coordinator"
                  className="w-full px-4 py-3.5 rounded-2xl bg-canvas border border-border-cool text-lg text-ink focus:outline-none focus:ring-2 focus:ring-cyan resize-y"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full cta-gradient text-lg font-medium transition-all min-h-[56px] disabled:opacity-70"
              >
                <span>{submitting ? 'Sending Request...' : 'Request Free Care Consultation'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer — official logo only */}
      <footer className="bg-sapphire text-white/85 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 border-b border-white/15 pb-10">
          <div className="space-y-3">
            <img
              src="/sanara-logo.png"
              alt="Sanara Home Care"
              className="h-14 w-auto object-contain bg-white rounded-2xl p-2"
              loading="lazy"
            />
            <div className="font-serif text-2xl font-semibold text-white">Sanara Home Care</div>
            <p className="text-base text-white/70 max-w-md">
              Compassionate non-medical homemaker and companion care serving families across Windsor and Greater Hartford, Connecticut.
            </p>
            <div className="text-sm text-white/70 space-y-1 pt-2">
              <div>Primary: care@sanarahomecare.com</div>
              <div>Phone: (860) 265-6211</div>
              <div>45 Strawberry Hill, Windsor, CT 06095</div>
            </div>
          </div>
          <div className="text-sm text-white/70 space-y-1">
            <div>NAICS 624120 • Registered with the Connecticut Department of Consumer Protection</div>
            <div>© {new Date().getFullYear()} Sanara Home Care LLC. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
