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
    <div id="top" className="min-h-screen bg-[#FAF8F5] text-[#1E2622] antialiased selection:bg-[#2E5A44] selection:text-[#FAF8F5]">
      {/* Top Reassurance Banner */}
      <div className="bg-[#2E5A44] text-[#FAF8F5] text-sm py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 text-[#D4A359] shrink-0"/>
            <span>Registered Connecticut Non-Medical Homemaker & Companion Care Agency (DCP)</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-[#FAF8F5]/90">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D4A359]"/>
              Serving Windsor, Greater Hartford & Surrounding CT Communities
            </span>
          </div>
        </div>
      </div>
      {/* Sticky Anti-Glare Header */}
      <header className="sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E6E1D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center focus:outline-none">
            <img
              src="/logo.png"
              alt="Sanara Home Care"
              className="h-16 sm:h-[72px] w-auto object-contain"
            />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-[17px] font-medium text-[#4A5550]">
            <a href="#services" className="hover:text-[#1E2622] transition-colors py-2">
              Our Services
            </a>
            <a href="#how-it-works" className="hover:text-[#1E2622] transition-colors py-2">
              How Care Starts
            </a>
            <a href="#consultation" className="hover:text-[#1E2622] transition-colors py-2">
              Care Assessment
            </a>
          </nav>
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E5A44] text-[#FAF8F5] font-medium hover:bg-[#234635] transition-all shadow-sm min-h-[48px]"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4"/>
            </a>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-3 rounded-xl border border-[#E6E1D6] text-[#1E2622] hover:bg-[#F3EFE6]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FAF8F5] border-b border-[#E6E1D6] px-6 py-6 space-y-4">
            <div className="flex flex-col space-y-3 text-lg font-medium text-[#1E2622]">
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
      <section className="relative overflow-hidden py-14 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F3EFE6] border border-[#E6E1D6] text-[#2E5A44] text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-[#C87D55]"/>
              <span>Elevated Homemaker & Companion Care in Connecticut</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-semibold text-[#1E2622] leading-[1.15] tracking-tight">
              Thoughtful, dignified support in the comfort of{' '}
              <span className="italic font-normal text-[#2E5A44]">home.</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#4A5550] leading-relaxed max-w-2xl">
              Sanara Home Care pairs your loved one with warm, thoroughly vetted companions who bring calm, structure, and genuine connection to everyday living—giving families across Connecticut complete peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#2E5A44] text-[#FAF8F5] text-lg font-medium hover:bg-[#234635] transition-all shadow-sm min-h-[54px]"
              >
                <CalendarCheck className="w-5 h-5"/>
                <span>Request a Custom Care Plan</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#FDFBF7] border border-[#E6E1D6] text-[#1E2622] text-lg font-medium hover:bg-[#F3EFE6] transition-all min-h-[54px]"
              >
                <span>Explore Our Services</span>
              </a>
            </div>
            <div className="pt-6 border-t border-[#E6E1D6] grid grid-cols-1 sm:grid-cols-3 gap-4 text-[16px] text-[#4A5550]">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#2E5A44] shrink-0"/>
                <span>100% Background-Checked</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#2E5A44] shrink-0"/>
                <span>No Long-Term Lock-In Contracts</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#2E5A44] shrink-0"/>
                <span>Personalized Caregiver Matching</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rounded-[32px] bg-[#F3EFE6] p-6 sm:p-8 border border-[#E6E1D6] shadow-sm space-y-6">
              <div className="rounded-3xl bg-gradient-to-br from-[#2E5A44] to-[#1E3F2F] p-8 text-[#FAF8F5] space-y-5">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#FAF8F5]/15 text-xs uppercase tracking-wider font-semibold">
                  The Sanara Standard
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-snug">
                  “Care that feels like family, delivered with quiet professionalism.”
                </h2>
                <p className="text-[#FAF8F5]/85 text-base leading-relaxed">
                  Every care plan is co-designed with your family—respecting personal routines, favorite meals, and independence at every step.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#FDFBF7] p-5 border border-[#E6E1D6]">
                  <Users className="w-6 h-6 text-[#C87D55] mb-2"/>
                  <div className="font-serif text-2xl font-semibold text-[#1E2622]">1-on-1</div>
                  <p className="text-sm text-[#4A5550] mt-1">
                    Dedicated companion consistency
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FDFBF7] p-5 border border-[#E6E1D6]">
                  <ShieldCheck className="w-6 h-6 text-[#2E5A44] mb-2"/>
                  <div className="font-serif text-2xl font-semibold text-[#1E2622]">CT DCP</div>
                  <p className="text-sm text-[#4A5550] mt-1">
                    State registered & insured agency
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Bento Service Grid */}
      <section id="services" className="py-20 sm:py-28 bg-[#F3EFE6] px-4 sm:px-6 lg:px-8 border-y border-[#E6E1D6]">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#2E5A44]">
              Comprehensive Non-Medical Support
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E2622]">
              Tailored daily assistance designed around your loved one’s rhythm.
            </h2>
            <p className="text-lg text-[#4A5550] leading-relaxed">
              We focus on the practical tasks and warm human connection that make independent living safe, joyful, and sustainable.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl bg-[#FDFBF7] border border-[#E6E1D6] p-8 flex flex-col justify-between hover:border-[#2E5A44]/40 transition-all duration-300"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[#F3EFE6] flex items-center justify-center text-[#2E5A44]">
                        <IconComponent className="w-6 h-6"/>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F3EFE6] text-[#4A5550]">
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#1E2622]">
                      {service.title}
                    </h3>
                    <p className="text-[17px] text-[#4A5550] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <ul className="mt-6 pt-5 border-t border-[#E6E1D6] space-y-2.5 text-[15px] text-[#1E2622]">
                    {service.highlights.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C87D55]" />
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
      {/* How It Works */}
      <section id="how-it-works" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#2E5A44]">
              Simple & Transparent Process
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E2622]">
              How care begins with Sanara
            </h2>
            <p className="text-lg text-[#4A5550]">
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
                className="rounded-3xl bg-[#FDFBF7] border border-[#E6E1D6] p-8 space-y-4"
              >
                <span className="font-serif text-4xl font-semibold text-[#C87D55]">
                  {item.step}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#1E2622]">
                  {item.title}
                </h3>
                <p className="text-[17px] text-[#4A5550] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Low-Friction Family Consultation Intake */}
      <section id="consultation" className="py-20 sm:py-28 bg-[#F3EFE6] px-4 sm:px-6 lg:px-8 border-t border-[#E6E1D6]">
        <div className="max-w-4xl mx-auto rounded-[32px] bg-[#FDFBF7] border border-[#E6E1D6] p-8 sm:p-12 shadow-sm">
          {submitted ? (
            <div className="text-center py-12 space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#2E5A44]/10 text-[#2E5A44] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9"/>
              </div>
              <h3 className="font-serif text-3xl font-semibold text-[#1E2622]">
                Thank you, {formData.name || 'Friend'}.
              </h3>
              <p className="text-lg text-[#4A5550] max-w-xl mx-auto">
                We have received your care inquiry for <strong>{selectedCareFor}</strong>. A Sanara Care Coordinator will reach out shortly to discuss a personalized plan.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 rounded-full border border-[#E6E1D6] text-base font-medium hover:bg-[#F3EFE6]"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleIntakeSubmit} className="space-y-8">
              <div className="space-y-3">
                <span className="text-sm font-semibold uppercase tracking-widest text-[#2E5A44]">
                  30-Second Care Inquiry
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E2622]">
                  Let’s build a comforting care plan together.
                </h2>
                <p className="text-lg text-[#4A5550]">
                  Select a few quick options below and we will follow up with a no-pressure consultation.
                </p>
              </div>
              <div className="space-y-3">
                <label className="block text-base font-semibold text-[#1E2622]">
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
                          ? 'bg-[#2E5A44] text-[#FAF8F5] shadow-sm'
                          : 'bg-[#FAF8F5] border border-[#E6E1D6] text-[#1E2622] hover:bg-[#F3EFE6]'
                      }`}
                    >
                      {person}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <label className="block text-base font-semibold text-[#1E2622]">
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
                            ? 'bg-[#C87D55] text-[#FAF8F5] shadow-sm'
                            : 'bg-[#FAF8F5] border border-[#E6E1D6] text-[#1E2622] hover:bg-[#F3EFE6]'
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
                  <label className="block text-base font-medium text-[#1E2622] mb-2">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Nathalie Williams"
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E6E1D6] text-lg text-[#1E2622] focus:outline-none focus:ring-2 focus:ring-[#2E5A44] min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-[#1E2622] mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(860) 555-0199"
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E6E1D6] text-lg text-[#1E2622] focus:outline-none focus:ring-2 focus:ring-[#2E5A44] min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-[#1E2622] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E6E1D6] text-lg text-[#1E2622] focus:outline-none focus:ring-2 focus:ring-[#2E5A44] min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-[#1E2622] mb-2">
                    Connecticut Town / Zip Code
                  </label>
                  <input
                    type="text"
                    value={formData.town}
                    onChange={(e) => setFormData({ ...formData, town: e.target.value })}
                    placeholder="e.g., Windsor, West Hartford, Bloomfield"
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E6E1D6] text-lg text-[#1E2622] focus:outline-none focus:ring-2 focus:ring-[#2E5A44] min-h-[52px]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="notes" className="block text-base font-medium text-[#1E2622] mb-2">
                  Anything we should know?
                </label>
                <textarea
                  id="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Schedule preferences, daily routines, or questions for your care coordinator"
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E6E1D6] text-lg text-[#1E2622] focus:outline-none focus:ring-2 focus:ring-[#2E5A44] resize-y"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full bg-[#2E5A44] text-[#FAF8F5] text-lg font-medium hover:bg-[#234635] transition-all min-h-[56px]"
              >
                <span>{submitting ? 'Sending Request...' : 'Request Free Care Consultation'}</span>
                <ArrowRight className="w-5 h-5"/>
              </button>
            </form>
          )}
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-[#1E2622] text-[#FAF8F5]/85 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 border-b border-[#FAF8F5]/15 pb-10">
          <div className="space-y-3">
            <img
              src="/logo.png"
              alt=""
              className="h-24 w-auto bg-white rounded-2xl p-2"
            />
            <div className="font-serif text-2xl font-semibold text-[#FAF8F5]">
              Sanara Home Care
            </div>
            <p className="text-base text-[#FAF8F5]/70 max-w-md">
              Compassionate non-medical homemaker and companion care serving families across Windsor and Greater Hartford, Connecticut.
            </p>
          </div>
          <div className="text-sm text-[#FAF8F5]/70 space-y-1">
            <div>NAICS 624120 • Registered with the Connecticut Department of Consumer Protection</div>
            <div>© {new Date().getFullYear()} Sanara Home Care LLC. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
