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
  Smile
} from 'lucide-react';
import { supabase } from './lib/supabase';

const HERO_PHOTO = '/image_20261012_145815.webp';
const GALLERY_FEATURED = '/image_20261012_145815_1.webp';
const GALLERY_COMPANION = '/image_20261012_145816.webp';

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
  const services = [
    {
      icon: Smile,
      tag: 'Connection & Joy',
      title: 'Companion Care & Social Engagement',
      description:
        'Meaningful daily conversation, shared hobbies, cognitive games, and warm companionship that prevent isolation and keep spirits bright.',
      highlights: ['Daily check-ins & conversation', 'Accompanied walks & hobbies', 'Memory & cognitive engagement']
    },
    {
      icon: Home,
      tag: 'Calm Environment',
      title: 'Homemaker & Light Housekeeping',
      description:
        'Keeping the home sanctuary spotless, organized, and hazard-free without disrupting your loved one’s cherished routines.',
      highlights: ['Laundry & fresh linens', 'Dusting, vacuuming & tidying', 'Kitchen & bathroom sanitization']
    },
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
      icon: Clock,
      tag: 'Family Relief',
      title: 'Flexible Respite Care for Families',
      description:
        'Dependable short-term or recurring coverage so family caregivers can rest, work, or travel with complete peace of mind.',
      highlights: ['Flexible hourly or daily blocks', 'Seamless routine handoffs', 'Real-time family updates']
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
      {/* Top Reassurance Banner */}
      <div className="bg-banner-gradient text-white text-sm py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 text-lime shrink-0"/>
            <span>Registered Connecticut Non-Medical Homemaker & Companion Care Agency (DCP)</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-white/90">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-cyan"/>
              Serving Windsor, Greater Hartford & Surrounding CT Communities
            </span>
          </div>
        </div>
      </div>
      {/* Sticky Anti-Glare Header */}
      <header className="sticky top-0 z-50 bg-canvas/80 backdrop-blur-md border-b border-border-cool">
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
            <a href="#services" className="hover:text-sapphire transition-colors py-2">
              Our Services
            </a>
            <a href="#how-it-works" className="hover:text-sapphire transition-colors py-2">
              How Care Starts
            </a>
            <a href="#consultation" className="hover:text-sapphire transition-colors py-2">
              Care Assessment
            </a>
          </nav>
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full cta-gradient font-medium transition-all shadow-soft min-h-[48px]"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4"/>
            </a>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-3 rounded-xl border border-border-cool text-ink hover:bg-mist"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-canvas/95 border-b border-border-cool px-6 py-6 space-y-4">
            <div className="flex flex-col space-y-3 text-lg font-medium text-ink">
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-2">
                Our Services
              </a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="py-2">
                How Care Starts
              </a>
              <a href="#consultation" onClick={() => setMobileMenuOpen(false)} className="py-2">
                Book Free Consultation
              </a>
            </div>
          </div>
        )}
      </header>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card text-sapphire text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-cyan"/>
              <span>Elevated Homemaker & Companion Care in Connecticut</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-semibold text-ink leading-[1.15] tracking-tight">
              Thoughtful, dignified support in the comfort of{' '}
              <span className="italic font-normal text-gradient">home.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate leading-relaxed max-w-2xl">
              Sanara Home Care pairs your loved one with warm, thoroughly vetted companions who bring calm, structure, and genuine connection to everyday living—giving families across Connecticut complete peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full cta-gradient text-lg font-medium transition-all shadow-soft min-h-[54px]"
              >
                <CalendarCheck className="w-5 h-5"/>
                <span>Request a Custom Care Plan</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full glass-card text-ink text-lg font-medium hover:bg-mist transition-all min-h-[54px]"
              >
                <span>Explore Our Services</span>
              </a>
            </div>
            <div className="pt-6 border-t border-border-cool grid grid-cols-1 sm:grid-cols-3 gap-4 text-[16px] text-slate">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald shrink-0"/>
                <span>100% Background-Checked</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald shrink-0"/>
                <span>No Long-Term Lock-In Contracts</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald shrink-0"/>
                <span>Personalized Caregiver Matching</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative dual-glow">
              <div className="relative z-10 glass-rim rounded-[32px] p-3 sm:p-4">
                <div className="relative overflow-hidden rounded-[24px] aspect-[4/5] sm:aspect-[5/6]">
                  <img
                    src={HERO_PHOTO}
                    alt="Sanara Home Care companion support"
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sapphire/55 via-sapphire/10 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-semibold text-sapphire shadow-soft">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald"/>
                      100% Background-Checked
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-semibold text-sapphire shadow-soft">
                      <ShieldCheck className="w-3.5 h-3.5 text-cyan"/>
                      CT DCP Registered
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-semibold text-sapphire shadow-soft">
                      <Users className="w-3.5 h-3.5 text-emerald"/>
                      Personalized Caregiver Matching
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative z-10 mt-5 glass-card rounded-3xl p-6 sm:p-7 space-y-4">
                <span className="inline-block px-3.5 py-1 rounded-full bg-mist text-xs uppercase tracking-wider font-semibold text-sapphire">
                  The Sanara Standard
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-snug text-ink">
                  “Care that feels like family, delivered with quiet professionalism.”
                </h2>
                <p className="text-slate text-base leading-relaxed">
                  Every care plan is co-designed with your family—respecting personal routines, favorite meals, and independence at every step.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="rounded-2xl bg-mint/80 p-4 border border-border-cool">
                    <Users className="w-6 h-6 text-cyan mb-2"/>
                    <div className="font-serif text-2xl font-semibold text-ink">1-on-1</div>
                    <p className="text-sm text-slate mt-1">
                      Dedicated companion consistency
                    </p>
                  </div>
                  <div className="rounded-2xl bg-mist/90 p-4 border border-border-cool">
                    <ShieldCheck className="w-6 h-6 text-emerald mb-2"/>
                    <div className="font-serif text-2xl font-semibold text-ink">CT DCP</div>
                    <p className="text-sm text-slate mt-1">
                      State registered & insured agency
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Bento Service Grid */}
      <section id="services" className="py-20 md:py-28 bg-mint/70 px-4 sm:px-6 lg:px-8 border-y border-border-cool">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="text-sm font-semibold uppercase tracking-widest text-sapphire">
              Comprehensive Non-Medical Support
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              Tailored daily assistance designed around your loved one’s{' '}
              <span className="text-gradient italic font-normal">rhythm.</span>
            </h2>
            <p className="text-lg text-slate leading-relaxed">
              We focus on the practical tasks and warm human connection that make independent living safe, joyful, and sustainable.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl glass-card p-8 flex flex-col justify-between hover:border-cyan/40 transition-all duration-300"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-mist flex items-center justify-center text-sapphire">
                        <IconComponent className="w-6 h-6"/>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-mint text-slate">
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-ink">
                      {service.title}
                    </h3>
                    <p className="text-[17px] text-slate leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <ul className="mt-6 pt-5 border-t border-border-cool space-y-2.5 text-[15px] text-ink">
                    {service.highlights.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Asymmetrical welcoming photography bento */}
          <div className="grid md:grid-cols-12 gap-4 md:gap-5 pt-4">
            <div className="md:col-span-7 group relative overflow-hidden rounded-2xl shadow-soft">
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  src={GALLERY_FEATURED}
                  alt="Companion Care & Social Engagement"
                  className="img-zoom absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sapphire/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-semibold text-sapphire">
                    Companion Care & Social Engagement
                  </span>
                </div>
              </div>
            </div>
            <div className="md:col-span-5 flex flex-col gap-4 md:gap-5">
              <div className="group relative overflow-hidden rounded-2xl shadow-soft flex-1">
                <div className="relative aspect-[5/4] md:aspect-auto md:h-full overflow-hidden min-h-[180px]">
                  <img
                    src={GALLERY_COMPANION}
                    alt="Homemaker & Light Housekeeping"
                    className="img-zoom absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sapphire/45 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-semibold text-sapphire">
                      Homemaker & Light Housekeeping
                    </span>
                  </div>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-2xl shadow-soft flex-1">
                <div className="relative aspect-[5/4] md:aspect-auto md:h-full overflow-hidden min-h-[180px]">
                  <img
                    src={HERO_PHOTO}
                    alt="Flexible Respite Care for Families"
                    className="img-zoom absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sapphire/45 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-semibold text-sapphire">
                      Flexible Respite Care for Families
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* How It Works */}
      <section id="how-it-works" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-sm font-semibold uppercase tracking-widest text-sapphire">
              Simple & Transparent Process
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              How care begins with Sanara
            </h2>
            <p className="text-lg text-slate">
              Starting home care shouldn’t feel overwhelming. We guide your family through three calm, structured steps.
            </p>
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
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-3xl glass-card p-8 space-y-4"
              >
                <span className="font-serif text-4xl font-semibold text-gradient">
                  {item.step}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="text-[17px] text-slate leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Low-Friction Family Consultation Intake */}
      <section id="consultation" className="py-20 md:py-28 bg-mist/80 px-4 sm:px-6 lg:px-8 border-t border-border-cool">
        <div className="max-w-4xl mx-auto rounded-[32px] glass-card p-8 sm:p-12">
          {submitted ? (
            <div className="text-center py-12 space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald/10 text-emerald flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9"/>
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
                  <label className="block text-base font-medium text-ink mb-2">
                    Your Full Name *
                  </label>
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
                  <label className="block text-base font-medium text-ink mb-2">
                    Phone Number *
                  </label>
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
                  <label className="block text-base font-medium text-ink mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3.5 rounded-2xl bg-canvas border border-border-cool text-lg text-ink focus:outline-none focus:ring-2 focus:ring-cyan min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-ink mb-2">
                    Connecticut Town / Zip Code
                  </label>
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
                <ArrowRight className="w-5 h-5"/>
              </button>
            </form>
          )}
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-sapphire text-white/85 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 border-b border-white/15 pb-10">
          <div className="space-y-3">
            <img
              src="/sanara-logo.png"
              alt="Sanara Home Care"
              className="h-12 md:h-14 w-auto object-contain bg-white rounded-2xl p-2"
              loading="lazy"
            />
            <div className="font-serif text-2xl font-semibold text-white">
              Sanara Home Care
            </div>
            <p className="text-base text-white/70 max-w-md">
              Compassionate non-medical homemaker and companion care serving families across Windsor and Greater Hartford, Connecticut.
            </p>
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
