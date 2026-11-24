import React, { useState } from 'react';
import {
  ShieldCheck,
  Clock,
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
  Phone,
  Heart,
  HeartHandshake,
  BadgeCheck
} from 'lucide-react';
import { supabase } from './lib/supabase';

const PHOTO_HERO = '/photo-hero-sofa.webp';
const PHOTO_KITCHEN = '/photo-kitchen.webp';
const PHOTO_PUZZLE = '/photo-puzzle.webp';

const NAV_LINKS = [
  { href: '#top', label: 'HOME', active: true },
  { href: '#services', label: 'OUR SERVICES' },
  { href: '#trust', label: 'CAREGIVERS' },
  { href: '#consultation', label: 'CARE ASSESSMENT' }
];

const TRUST_STRIP = [
  '100% Background-Checked',
  'No Long-Term Lock-In Contracts',
  'Personalized Caregiver Matching',
  'CT DCP — State Registered'
];

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Thoroughly Vetted',
    description: 'Background-checked, photo ID verified companions you can trust in your home.'
  },
  {
    icon: HeartHandshake,
    title: 'Warm Companionship',
    description: 'Genuine connection, conversation, and presence that brightens everyday living.'
  },
  {
    icon: Home,
    title: 'Care at Home',
    description: 'Homemaker support delivered where your loved one feels safest and most independent.'
  },
  {
    icon: BadgeCheck,
    title: 'Family Peace of Mind',
    description: 'Clear communication, flexible scheduling, and a dedicated care coordinator.'
  }
];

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
    <div id="top" className="min-h-screen bg-canvas text-slate antialiased">
      {/* Dual-tier header */}
      <div className="bg-[#082447] text-white text-sm font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium tracking-wide">
            <MapPin className="w-3.5 h-3.5 text-white/80 shrink-0" />
            <span>Windsor / Hartford</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-white/95">
            <a href="tel:8602656211" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 shrink-0" />
              (860) 265-6211
            </a>
            <span className="hidden sm:inline text-white/40" aria-hidden="true">|</span>
            <span className="text-white/90">45 Strawberry Hill, Windsor, CT 06095</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-[#FFFFFF] border-b border-border-cool shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] md:h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center focus:outline-none shrink-0">
            <img
              src="/sanara-logo.png"
              alt="Sanara Home Care"
              className="h-11 md:h-14 w-auto object-contain"
              loading="eager"
              fetchPriority="high"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-semibold tracking-[0.08em] text-navy">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`relative py-2 transition-colors hover:text-crimson ${
                  link.active ? 'text-crimson' : ''
                }`}
              >
                {link.label}
                {link.active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-crimson rounded-full" />
                )}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-crimson hover:bg-crimson-hover text-white text-[13px] font-semibold tracking-[0.06em] uppercase transition-colors min-h-[44px]"
            >
              BOOK FREE CONSULTATION
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-3 rounded-md border border-border-cool text-navy hover:bg-mist"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-border-cool px-6 py-6 space-y-4">
            <div className="flex flex-col space-y-1 text-[13px] font-semibold tracking-[0.08em] text-navy">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 ${link.active ? 'text-crimson' : ''}`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="#consultation"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 px-5 py-3 rounded-md bg-crimson hover:bg-crimson-hover text-white text-[13px] font-semibold tracking-[0.06em] uppercase"
            >
              BOOK FREE CONSULTATION
            </a>
          </div>
        )}
      </header>

      {/* Full-bleed editorial hero */}
      <section className="relative overflow-hidden bg-canvas">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-y-0 right-0 w-full md:w-[58%]">
            <img
              src={PHOTO_HERO}
              alt="Caregiver in mustard yellow cardigan with senior in pink sweater holding hands on couch"
              className="h-full w-full object-cover object-[center_28%]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAFB] via-[#FAFAFB]/92 via-42% to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 md:pt-20 pb-28 md:pb-36">
          <div className="max-w-xl md:max-w-[42%] space-y-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.12] tracking-tight">
              <span className="block text-navy">Thoughtful, dignified support</span>
              <span className="block text-crimson-accent italic font-medium">in the comfort of home.</span>
            </h1>

            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="h-px w-10 bg-crimson/40" />
              <Heart className="w-4 h-4 text-crimson fill-crimson" />
              <span className="h-px w-10 bg-crimson/40" />
            </div>

            <p className="font-sans text-lg sm:text-xl text-slate leading-relaxed">
              Sanara Home Care pairs your loved one with warm, thoroughly vetted companions who bring calm,
              structure, and genuine connection to everyday living—giving families across Connecticut complete
              peace of mind.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-crimson hover:bg-crimson-hover text-white text-base font-semibold transition-colors min-h-[52px]"
              >
                <CalendarCheck className="w-5 h-5" />
                BOOK FREE CONSULTATION
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md border border-navy/20 bg-white text-navy text-base font-semibold hover:border-crimson hover:text-crimson transition-colors min-h-[52px]"
              >
                Explore Our Services
              </a>
            </div>

            <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-[15px] text-slate">
              {TRUST_STRIP.map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-crimson shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping navy 4-pillar bar */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 -mt-14">
        <div className="max-w-7xl mx-auto bg-[#082447] rounded-2xl shadow-float px-5 sm:px-8 py-8 md:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex flex-col items-start text-left gap-3">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-soft">
                    <Icon className="w-5 h-5 text-[#C41E3A]" strokeWidth={2.25} />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-white leading-snug">{pillar.title}</h3>
                  <p className="font-sans text-sm text-white/75 leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services — photo order unchanged; no face overlays */}
      <section id="services" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-canvas">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-4 overflow-visible">
            <span className="text-sm font-semibold uppercase tracking-widest text-crimson-accent">
              OUR SERVICES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-tight md:leading-snug py-1 overflow-visible">
              Tailored daily assistance designed around your loved one&apos;s{' '}
              <span className="text-crimson-accent italic font-normal leading-tight md:leading-snug py-1 overflow-visible inline-block">
                rhythm.
              </span>
            </h2>
            <p className="text-lg text-slate leading-relaxed">
              We focus on the practical tasks and warm human connection that make independent living safe, joyful, and sustainable.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-4 md:gap-5">
            <div className="md:col-span-7 group bg-white rounded-[24px] md:rounded-[28px] border border-black/[0.06] overflow-hidden shadow-soft flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden bg-mist shrink-0">
                <img
                  src={PHOTO_KITCHEN}
                  alt="Homemaker services - diverse caregivers in kitchen assisting with meal prep"
                  className="img-zoom absolute inset-0 h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="p-6 md:p-8 space-y-4 bg-white">
                <div className="flex items-center gap-2 text-crimson">
                  <Home className="w-5 h-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider">01 / Homemaker</span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-semibold text-navy leading-tight md:leading-snug py-1 overflow-visible">
                  Homemaker & Light Housekeeping
                </h3>
                <p className="text-slate text-[15px] md:text-base max-w-xl leading-relaxed">
                  Keeping the home sanctuary spotless, organized, and hazard-free without disrupting your loved one&apos;s cherished routines.
                </p>
                <div className="flex flex-wrap gap-2 text-[12px]">
                  <span className="rounded-md bg-mist text-navy px-3 py-1.5 font-medium">Laundry & fresh linens</span>
                  <span className="rounded-md bg-mist text-navy px-3 py-1.5 font-medium">Dusting, vacuuming & tidying</span>
                  <span className="rounded-md bg-mist text-navy px-3 py-1.5 font-medium">Kitchen & bathroom sanitization</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 feature-dark rounded-[24px] md:rounded-[28px] relative p-6 md:p-7 flex flex-col">
              <div className="relative space-y-3">
                <div className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white">
                  02 / Companion Care
                </div>
                <div className="flex items-center gap-2 text-crimson">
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
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-crimson" />Daily check-ins & conversation</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-crimson" />Accompanied walks & hobbies</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-crimson" />Memory & cognitive engagement</li>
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

            <div className="md:col-span-5 glass-card rounded-[24px] md:rounded-[28px] p-6 md:p-7 flex flex-col justify-between min-h-[280px]">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-white border border-border-cool flex items-center justify-center text-crimson shadow-soft">
                  <Clock className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-crimson-accent">Family Relief</span>
                <h3 className="font-serif text-2xl font-semibold text-navy">Flexible Respite Care for Families</h3>
                <p className="text-[16px] text-slate leading-relaxed">
                  Dependable short-term or recurring coverage so family caregivers can rest, work, or travel with complete peace of mind.
                </p>
              </div>
              <ul className="mt-6 pt-5 border-t border-border-cool space-y-2 text-[14px] text-navy">
                <li className="flex items-center gap-2.5"><span className="w-1.5 h-1.5 rounded-full bg-crimson" />Flexible hourly or daily blocks</li>
                <li className="flex items-center gap-2.5"><span className="w-1.5 h-1.5 rounded-full bg-crimson" />Seamless routine handoffs</li>
                <li className="flex items-center gap-2.5"><span className="w-1.5 h-1.5 rounded-full bg-crimson" />Real-time family updates</li>
              </ul>
            </div>

            <div className="md:col-span-7 feature-dark rounded-[24px] md:rounded-[28px] p-6 md:p-7 relative overflow-hidden">
              <div className="relative grid md:grid-cols-[1.2fr_0.8fr] gap-6 h-full items-center">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-crimson">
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
                    <span className="rounded-md bg-white/10 px-3 py-1.5 text-[12px]">CT DCP registered</span>
                    <span className="rounded-md bg-white/10 px-3 py-1.5 text-[12px]">State registered & insured</span>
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
                      <div className="w-12 h-12 rounded-full bg-white border border-border-cool flex items-center justify-center text-crimson shadow-soft">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-md bg-mist text-crimson-accent">
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-navy">{service.title}</h3>
                    <p className="text-[17px] text-slate leading-relaxed">{service.description}</p>
                  </div>
                  <ul className="mt-6 pt-5 border-t border-border-cool space-y-2.5 text-[15px] text-navy">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-crimson" />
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

      {/* Trust & caregivers */}
      <section id="trust" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white border-y border-border-cool">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-sm font-semibold uppercase tracking-widest text-crimson-accent">Why families choose Sanara</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">
              How care begins with Sanara
            </h2>
            <p className="text-lg text-slate">
              Starting home care shouldn&apos;t feel overwhelming. We guide your family through three calm, structured steps.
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
                <h3 className="font-serif text-2xl font-semibold text-navy">Personalized Caregiver Matching</h3>
                <p className="mt-3 text-slate leading-relaxed">
                  We design a clear, customized homemaker & companion schedule and match your loved one with a vetted caregiver who fits their temperament.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-md bg-mist px-3 py-1.5 text-[12px] font-semibold text-navy">100% Background-Checked</span>
                <span className="rounded-md bg-mist px-3 py-1.5 text-[12px] font-semibold text-crimson-accent">Photo ID Verified</span>
              </div>
            </div>

            <div className="md:col-span-7 feature-dark rounded-[24px] p-6 md:p-7 flex items-center justify-between gap-6 flex-col sm:flex-row">
              <div className="space-y-4 max-w-lg">
                <h3 className="font-serif text-2xl md:text-3xl font-semibold text-white">Family caregiver relief</h3>
                <p className="text-white/85 leading-relaxed">
                  Dependable short-term or recurring coverage so family caregivers can rest, work, or travel with complete peace of mind.
                </p>
                <ul className="space-y-2.5 text-[15px] text-white/90">
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-crimson shrink-0" />Licensed • Bonded • Background-checked</li>
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-crimson shrink-0" />No Long-Term Lock-In Contracts</li>
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-crimson shrink-0" />CT DCP — State registered & insured agency</li>
                </ul>
              </div>
              <div className="shrink-0 grid gap-3">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/30 shadow-float">
                  <img src={PHOTO_HERO} alt="" className="h-full w-full object-cover object-[30%_15%]" loading="lazy" />
                </div>
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/30 shadow-float ml-8">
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
                <span className="font-serif text-4xl font-semibold text-crimson-accent">{item.step}</span>
                <h3 className="font-serif text-2xl font-semibold text-navy">{item.title}</h3>
                <p className="text-[17px] text-slate leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lower CTA — crimson gradient banner */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-canvas">
        <div className="max-w-7xl mx-auto banner-crimson rounded-2xl md:rounded-3xl overflow-hidden shadow-float">
          <div className="grid md:grid-cols-12 gap-8 items-center p-8 md:p-12">
            <div className="md:col-span-7 space-y-5">
              <span className="text-sm font-semibold uppercase tracking-widest text-white/80">Free In-Home Assessment</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
                We&apos;ll come to you. No cost. No pressure.
              </h2>
              <p className="text-lg text-white/90 leading-relaxed max-w-xl">
                We meet your family at home in Hartford County, listen to your needs, and build a custom plan — thoughtful, dignified support with genuine connection.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="tel:8602656211"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-white text-crimson font-semibold min-h-[48px] hover:bg-canvas transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call (860) 265-6211
                </a>
                <a
                  href="mailto:care@sanarahomecare.com"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-white/40 text-white font-semibold min-h-[48px] hover:bg-white/10 transition-colors"
                >
                  care@sanarahomecare.com
                </a>
              </div>
            </div>
            <div className="md:col-span-5 grid grid-cols-2 gap-4">
              <div className="relative rounded-[16px] overflow-hidden aspect-[0.9/1] border border-white/20">
                <img
                  src={PHOTO_HERO}
                  alt="Client assisted on couch"
                  className="h-full w-full object-cover object-[center_28%]"
                  loading="lazy"
                />
              </div>
              <div className="relative rounded-[16px] overflow-hidden aspect-[0.9/1] border border-white/20 mt-6">
                <img
                  src={PHOTO_KITCHEN}
                  alt="Kitchen assistance"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intake form */}
      <section id="consultation" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto rounded-[32px] glass-card p-8 sm:p-12">
          {submitted ? (
            <div className="text-center py-12 space-y-5">
              <div className="w-16 h-16 rounded-full bg-crimson/10 text-crimson flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-serif text-3xl font-semibold text-navy">
                Thank you, {formData.name || 'Friend'}.
              </h3>
              <p className="text-lg text-slate max-w-xl mx-auto">
                We have received your care inquiry for <strong>{selectedCareFor}</strong>. A Sanara Care Coordinator will reach out shortly to discuss a personalized plan.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 rounded-md border border-border-cool text-base font-medium hover:bg-mist"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleIntakeSubmit} className="space-y-8">
              <div className="space-y-3">
                <span className="text-sm font-semibold uppercase tracking-widest text-crimson-accent">
                  30-Second Care Inquiry
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">
                  Let&apos;s build a comforting care plan together.
                </h2>
                <p className="text-lg text-slate">
                  Select a few quick options below and we will follow up with a no-pressure consultation.
                </p>
              </div>
              <div className="space-y-3">
                <label className="block text-base font-semibold text-navy">
                  1. Who are you seeking care for?
                </label>
                <div className="flex flex-wrap gap-3">
                  {['My Parent', 'My Spouse / Partner', 'Myself', 'Another Loved One'].map((person) => (
                    <button
                      type="button"
                      key={person}
                      onClick={() => setSelectedCareFor(person)}
                      className={`px-5 py-3 rounded-md text-base font-medium transition-all min-h-[48px] ${
                        selectedCareFor === person
                          ? 'bg-crimson hover:bg-crimson-hover text-white shadow-soft'
                          : 'bg-canvas border border-border-cool text-navy hover:bg-mist'
                      }`}
                    >
                      {person}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <label className="block text-base font-semibold text-navy">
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
                        className={`px-5 py-3 rounded-md text-base font-medium transition-all min-h-[48px] ${
                          active
                            ? 'bg-navy text-white shadow-soft'
                            : 'bg-canvas border border-border-cool text-navy hover:bg-mist'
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
                  <label className="block text-base font-medium text-navy mb-2">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Jane Smith"
                    className="w-full px-4 py-3.5 rounded-md bg-canvas border border-border-cool text-lg text-navy focus:outline-none focus:ring-2 focus:ring-crimson/40 min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-navy mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(860) 555-0199"
                    className="w-full px-4 py-3.5 rounded-md bg-canvas border border-border-cool text-lg text-navy focus:outline-none focus:ring-2 focus:ring-crimson/40 min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-navy mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3.5 rounded-md bg-canvas border border-border-cool text-lg text-navy focus:outline-none focus:ring-2 focus:ring-crimson/40 min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-navy mb-2">Connecticut Town / Zip Code</label>
                  <input
                    type="text"
                    value={formData.town}
                    onChange={(e) => setFormData({ ...formData, town: e.target.value })}
                    placeholder="e.g., Windsor, West Hartford, Bloomfield"
                    className="w-full px-4 py-3.5 rounded-md bg-canvas border border-border-cool text-lg text-navy focus:outline-none focus:ring-2 focus:ring-crimson/40 min-h-[52px]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="notes" className="block text-base font-medium text-navy mb-2">
                  Anything we should know?
                </label>
                <textarea
                  id="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Schedule preferences, daily routines, or questions for your care coordinator"
                  className="w-full px-4 py-3.5 rounded-md bg-canvas border border-border-cool text-lg text-navy focus:outline-none focus:ring-2 focus:ring-crimson/40 resize-y"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 rounded-md bg-crimson hover:bg-crimson-hover text-white text-lg font-medium transition-colors min-h-[56px] disabled:opacity-70"
              >
                <span>{submitting ? 'Sending Request...' : 'Request Free Care Consultation'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="bg-[#082447] text-white/85 py-14 px-4 sm:px-6 lg:px-8">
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
