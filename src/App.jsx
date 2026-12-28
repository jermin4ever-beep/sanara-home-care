import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Menu,
  X,
  Phone,
} from 'lucide-react';
import { supabase } from './lib/supabase';

const IMG = {
  sofa: '/images/lifestyle/companionship-sofa.webp',
  mug: '/images/lifestyle/companionship-mug.webp',
  cane: '/images/lifestyle/outdoor-mobility-cane.webp',
  walker: '/images/lifestyle/outdoor-mobility-walker.webp',
  groceryCart: '/images/lifestyle/grocery-shopping-cart.webp',
  groceryProduce: '/images/lifestyle/grocery-shopping-produce.webp',
  carAssist: '/images/lifestyle/transportation-car-assist.webp',
  loadingBags: '/images/lifestyle/transportation-loading-bags.webp',
  meds: '/images/lifestyle/medication-reminders.webp',
  housekeeping: '/images/lifestyle/daily-living-housekeeping.webp',
  hydration: '/images/lifestyle/daily-living-hydration.webp',
  reading: '/images/lifestyle/social-engagement-reading.webp',
  tablet: '/images/lifestyle/social-engagement-tablet.webp',
  meals: '/images/lifestyle/meal-preparation.webp',
  liveIn: '/images/lifestyle/live-in-care.jpg',
  postProcedure: '/images/lifestyle/post-procedure-escort.webp',
};

const NAV_LINKS = [
  { href: '#services', label: 'SERVICES' },
  { href: '#live-in-care', label: 'LIVE-IN CARE' },
  { href: '#caregivers', label: 'CAREGIVERS' },
  { href: '#approach', label: 'OUR APPROACH' },
  { href: '#consultation', label: 'CONTACT' },
];

const FOOTER_SERVICES = [
  { href: '#live-in-care', label: 'Live-In Care' },
  { href: '#services', label: 'Companionship' },
  { href: '#services', label: 'Grocery Shopping' },
  { href: '#services', label: 'Transportation & Errands' },
  { href: '#services', label: 'Daily Living & Reminders' },
  { href: '#services', label: 'Meal Preparation' },
  { href: '#services', label: 'Light Housekeeping' },
  { href: '#services', label: 'Respite Care' },
  { href: '#services', label: 'Post-Procedure Escort', tab: 'more' },
];

const LIVE_IN_HIGHLIGHTS = [
  'Overnight presence for true 24/7 peace of mind',
  'Meals, light housekeeping, and familiar daily routines',
  'Gentle medication reminders and mobility support',
  'Consistent caregiver matching for continuity of care',
];

const CARD_BLOCKS = ['bg-peach', 'bg-mist', 'bg-[#F8E4DC]', 'bg-[#F8E8D4]'];

const CORE_CARDS = [
  {
    image: IMG.tablet,
    label: 'Companionship',
    title: 'At-Home Companionship',
    description:
      'Warm conversation, shared routines, and genuine presence that help loved ones feel connected and secure at home.',
  },
  {
    image: IMG.groceryCart,
    label: 'Errands',
    title: 'Grocery Shopping',
    description:
      'Accompanied shopping and thoughtful produce selections so kitchens stay stocked with familiar, nourishing favorites.',
  },
  {
    image: IMG.carAssist,
    label: 'Mobility',
    title: 'Transportation & Errands',
    description:
      'Door-through-door support for appointments, pharmacy stops, and community outings across Hartford County.',
  },
  {
    image: IMG.meds,
    label: 'Daily Living',
    title: 'Daily Living & Reminders',
    description:
      'Gentle medication reminders, hydration cues, and steady routines that support aging in place with dignity.',
  },
];

const MORE_CARDS = [
  {
    image: IMG.meals,
    label: 'Nourishment',
    title: 'Meal Preparation',
    description:
      'Fresh, wholesome home-cooked meals tailored to dietary preferences, cultural favorites, and physician-recommended plans.',
  },
  {
    image: IMG.housekeeping,
    label: 'Homemaker',
    title: 'Light Housekeeping',
    description:
      'Keeping the home sanctuary tidy, organized, and hazard-free without disrupting cherished personal routines.',
  },
  {
    image: IMG.reading,
    label: 'Engagement',
    title: 'Social Engagement',
    description:
      'Reading together, hobbies, cognitive games, and joyful companionship that prevent isolation and lift spirits.',
  },
  {
    image: IMG.walker,
    label: 'Respite',
    title: 'Flexible Respite Care',
    description:
      'Dependable short-term or recurring coverage so family caregivers can rest, work, or travel with peace of mind.',
  },
  {
    image: IMG.postProcedure,
    label: 'Recovery Support',
    title: 'Post-Procedure Escort & Recovery Support',
    description:
      'Safe, dependable non-medical transportation and bedside-to-front-door escort after outpatient surgery, dental procedures, colonoscopies, or hospital discharges—plus optional settling-in companionship at home.',
    highlights: [
      'Pickup from surgical centers, clinics, or hospitals (can help meet the “responsible adult” discharge requirement)',
      'Door-to-door escort safely into the home',
      'Optional post-discharge comfort support (light meal prep, pharmacy pickup, hydration reminders, and companionship for the first few hours home)',
    ],
    intakeOption: 'Post-Procedure Escort',
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [serviceTab, setServiceTab] = useState('core');
  const [selectedCareFor, setSelectedCareFor] = useState('My Parent');
  const [selectedServices, setSelectedServices] = useState(['Companionship']);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    town: '',
    preferredSchedule: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const toggleServicePill = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const requestService = (event, service) => {
    event.preventDefault();
    setSelectedServices((prev) =>
      prev.includes(service) ? prev : [...prev.filter((s) => s !== 'Not Sure Yet'), service]
    );
    setMobileMenuOpen(false);
    const target = document.getElementById('consultation');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleIntakeSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');

    const messageParts = [
      selectedCareFor ? `Care for: ${selectedCareFor}` : '',
      formData.town ? `Town / ZIP: ${formData.town}` : '',
      formData.notes.trim(),
    ].filter(Boolean);

    try {
      if (!supabase) {
        throw new Error('Care inquiry service is not configured.');
      }

      const { error } = await supabase.from('care_inquiries').insert([
        {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim() || null,
          services: selectedServices,
          preferred_schedule: formData.preferredSchedule.trim() || null,
          message: messageParts.join('\n') || null,
        },
      ]);

      if (error) {
        throw error;
      }

      setSubmitted(true);
    } catch (err) {
      console.error('Care inquiry submit failed:', err);
      setSubmitError('We could not send your request just now. Please call (860) 265-6211 and we will help right away.');
    } finally {
      setSubmitting(false);
    }
  };

  const visibleCards = serviceTab === 'core' ? CORE_CARDS : MORE_CARDS;

  return (
    <div id="top" className="min-h-screen bg-canvas text-slate antialiased">
      <div className="bg-charcoal text-white/90 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-medium">
            <MapPin className="w-3.5 h-3.5 text-blush shrink-0" />
            <span>Based in Windsor, serving Hartford County</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a href="tel:8602656211" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-blush shrink-0" />
              (860) 265-6211
            </a>
            <span className="hidden sm:inline text-white/30">|</span>
            <span>45 Strawberry Hill, Windsor, CT 06095</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white border-b border-border-cool">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] md:h-20 flex items-center justify-between gap-4">
          <a href="#top" className="shrink-0">
            <img
              src="/sanara-logo.png"
              alt="Sanara Home Care"
              className="h-11 md:h-14 w-auto object-contain"
              loading="eager"
              fetchPriority="high"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-[12px] font-bold tracking-[0.14em] text-charcoal">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-blush transition-colors py-2">
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#consultation"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-sm cta-peach text-[12px] font-bold tracking-[0.06em] uppercase transition-colors min-h-[44px]"
          >
            Book Free Consultation
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-3 rounded-md border border-border-cool text-charcoal hover:bg-mist"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-border-cool px-6 py-5 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-[13px] font-bold tracking-[0.12em] text-charcoal"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#consultation"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex w-full items-center justify-center mt-2 px-5 py-3 rounded-sm cta-peach text-[12px] font-bold tracking-[0.06em] uppercase"
            >
              Book Free Consultation
            </a>
          </div>
        )}
      </header>

      <section className="bg-charcoal">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 items-stretch lg:h-[560px]">
          <div className="px-6 lg:pl-16 lg:pr-12 py-12 lg:py-16 flex flex-col justify-center space-y-6 text-white">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-semibold leading-[1.12] tracking-tight text-white">
              Care That Feels Like Home.
            </h1>
            <p className="text-lg sm:text-xl text-white/85 leading-relaxed max-w-xl">
              Providing compassionate, dignified non-medical homemaker and companion care tailored to Windsor and Hartford County families.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm cta-blush text-base font-bold min-h-[52px] transition-colors"
              >
                Request a Custom Care Plan
              </a>
              <a
                href="#approach"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm border border-white/35 text-white text-base font-bold hover:bg-white/10 min-h-[52px] transition-colors"
              >
                Explore Our Approach
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="relative w-full h-[380px] lg:h-full overflow-hidden">
            <img
              src={IMG.sofa}
              alt="Sanara caregiver sharing a warm moment with a senior at home"
              className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section id="caregivers" className="bg-gradient-to-b from-white from-50% to-charcoal to-50% lg:bg-[linear-gradient(to_right,#FFFFFF_0%,#FFFFFF_50%,#26313F_50%,#26313F_100%)] overflow-visible">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="lg:col-span-4 order-1 bg-white lg:bg-transparent px-2 sm:px-4 lg:px-2 py-6 lg:py-10 flex flex-col justify-center space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-blush">Active Support</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal leading-tight">
              Active, Hands-On Support
            </h2>
            <p className="text-lg text-slate leading-relaxed">
              Certified, thoroughly vetted companions walk alongside your loved one—indoors and out—with calm confidence, clear communication, and consistent navy Sanara uniforms.
            </p>
            <a
              href="#services"
              className="inline-flex w-fit items-center gap-2 px-5 py-2.5 rounded-sm cta-blush text-sm font-bold transition-colors"
            >
              Explore Services
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-4 order-2 flex justify-center">
            <div className="w-full max-w-[320px] aspect-[3/4] rounded-2xl overflow-hidden shadow-float border-4 border-white">
              <img
                src={IMG.walker}
                alt="Sanara caregiver assisting a senior with a walker outdoors"
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-4 order-3 bg-charcoal lg:bg-transparent rounded-2xl lg:rounded-none px-6 sm:px-8 lg:px-2 py-10 lg:py-10 flex flex-col justify-center space-y-5 text-white overflow-visible">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
              The Sanara Uniform Standard
            </h2>
            <div className="inline-flex w-fit items-center gap-2 rounded-md bg-blush px-4 py-2 text-sm font-bold text-charcoal">
              <ShieldCheck className="w-4 h-4" />
              100% Vetted & Photo ID Verified
            </div>
            <ul className="space-y-3 text-white/85">
              {[
                'Verified Identity',
                'Fully Background Checked',
                'Consistent Navy Uniforms',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-blush shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 pt-20 md:pt-28 pb-8 md:pb-10 px-4 sm:px-6 lg:px-8 bg-canvas">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-blush">Everyday Care</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
                Thoughtful non-medical support for daily living
              </h2>
              <p className="text-lg text-slate leading-relaxed">
                Practical help and warm human connection—always non-medical homemaker and companion care designed around your family’s rhythm.
              </p>
            </div>

            <div className="inline-flex rounded-full border border-border-cool bg-white p-1 shadow-soft">
              <button
                type="button"
                onClick={() => setServiceTab('core')}
                className={`px-4 py-2.5 rounded-full text-sm font-bold transition-colors ${
                  serviceTab === 'core' ? 'bg-charcoal text-white' : 'text-charcoal hover:bg-mist'
                }`}
              >
                Core Daily Care
              </button>
              <button
                type="button"
                onClick={() => setServiceTab('more')}
                className={`px-4 py-2.5 rounded-full text-sm font-bold transition-colors ${
                  serviceTab === 'more' ? 'bg-charcoal text-white' : 'text-charcoal hover:bg-mist'
                }`}
              >
                More Ways We Help
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-0">
            {visibleCards.map((card, index) => (
              <article
                key={card.title}
                className={`group bg-white rounded-2xl overflow-hidden shadow-soft card-blush-edge flex flex-col ${
                  card.highlights ? 'col-span-full lg:flex-row' : ''
                }`}
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden bg-mist ${
                    card.highlights ? 'sm:aspect-[2/1] lg:aspect-auto lg:w-2/5 lg:shrink-0' : ''
                  }`}
                >
                  <img
                    src={card.image}
                    alt=""
                    className={`img-zoom absolute inset-0 h-full w-full object-cover object-top ${
                      card.highlights ? 'lg:object-[20%_top]' : ''
                    }`}
                    loading="lazy"
                  />
                </div>
                <div className={`p-5 space-y-2.5 flex-1 flex flex-col ${CARD_BLOCKS[index % CARD_BLOCKS.length]}`}>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-blush">
                    {card.label}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-charcoal">{card.title}</h3>
                  <p className={`text-sm text-slate leading-relaxed ${card.highlights ? '' : 'flex-1'}`}>{card.description}</p>
                  {card.highlights && (
                    <ul className="space-y-2 text-sm text-slate leading-relaxed flex-1">
                      {card.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-blush shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <a
                    href="#consultation"
                    onClick={card.intakeOption ? (event) => requestService(event, card.intakeOption) : undefined}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-charcoal hover:text-blush transition-colors pt-2"
                  >
                    Learn more
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="live-in-care" className="scroll-mt-24 mt-0 pt-0 pb-14 md:pb-16 px-4 sm:px-6 lg:px-8 bg-canvas">
        <div className="max-w-7xl mx-auto bg-charcoal rounded-[28px] overflow-hidden shadow-float">
          <div className="grid md:grid-cols-2 gap-0 items-stretch">
            <div className="relative min-h-[320px] md:min-h-full aspect-[4/5] md:aspect-auto">
              <img
                src={IMG.liveIn}
                alt="Sanara live-in caregiver tucking a blanket around a senior at home in the evening"
                className="absolute inset-0 h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
            <div className="p-8 md:p-12 lg:p-14 flex flex-col justify-center space-y-5 text-white">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-full bg-peach px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-charcoal">
                  Most Requested
                </span>
                <span className="inline-flex items-center rounded-full bg-peach/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-charcoal">
                  24/7 Peace of Mind
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
                Live-In Care
              </h2>
              <p className="text-lg text-white/85 leading-relaxed">
                Round-the-clock non-medical companionship so your loved one can age safely at home—day and night—with a consistent, vetted Sanara caregiver by their side.
              </p>
              <ul className="space-y-2.5 text-[15px] text-white/90">
                {LIVE_IN_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-blush shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#consultation"
                onClick={(event) => requestService(event, 'Live-In Care')}
                className="inline-flex w-fit items-center gap-2 px-6 py-3.5 rounded-sm cta-blush text-sm font-bold transition-colors min-h-[48px]"
              >
                Request Live-In Care Plan →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="approach" className="bg-charcoal py-10 md:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col justify-center space-y-4 text-white">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-blush">Our Approach</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-tight">
              Every Moment Matters — Windsor & Hartford County
            </h2>
            <p className="text-base text-white/80 leading-relaxed">
              Providing compassionate, dignified non-medical homemaker and companion care tailored to families who want loved ones to thrive at home.
            </p>
            <a
              href="#consultation"
              className="inline-flex w-fit items-center gap-2 px-5 py-2.5 rounded-sm cta-blush text-sm font-bold transition-colors"
            >
              Book Free Consultation
              <ArrowRight className="w-4 h-4" />
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl bg-blush px-4 py-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/70">
                  The Sanara Promise
                </span>
                <p className="font-serif text-sm font-semibold text-charcoal leading-snug">
                  Care that feels like family—vetted, consistent, and always non-medical.
                </p>
              </div>
              <div className="rounded-xl bg-mist px-4 py-3 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-blush">
                  Flexible Scheduling
                </span>
                <p className="text-sm font-medium text-charcoal leading-snug">
                  Hourly to live-in coverage that adapts to your family&apos;s rhythm.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl overflow-hidden h-[155px] sm:h-[175px]">
                <img
                  src={IMG.reading}
                  alt=""
                  className="h-full w-full object-cover object-[center_15%]"
                  loading="lazy"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-[155px] sm:h-[175px]">
                <img
                  src={IMG.hydration}
                  alt=""
                  className="h-full w-full object-cover object-[center_15%]"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
              <div className="rounded-2xl overflow-hidden h-[135px] sm:h-[150px]">
                <img
                  src={IMG.housekeeping}
                  alt=""
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-[135px] sm:h-[150px]">
                <img
                  src={IMG.groceryProduce}
                  alt=""
                  className="h-full w-full object-cover object-[center_18%]"
                  loading="lazy"
                />
              </div>
              <div className="col-span-2 md:col-span-1 rounded-2xl overflow-hidden h-[135px] sm:h-[150px]">
                <img
                  src={IMG.loadingBags}
                  alt=""
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="consultation" className="scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-canvas">
        <div className="max-w-4xl mx-auto rounded-[28px] bg-white border border-border-cool shadow-soft p-8 sm:p-12">
          {submitted ? (
            <div className="text-center py-12 space-y-5">
              <div className="w-16 h-16 rounded-full bg-blush/20 text-blush flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-serif text-3xl font-semibold text-charcoal">
                Thank you, {formData.name || 'Friend'}.
              </h3>
              <p className="text-lg text-slate max-w-xl mx-auto">
                We have received your care inquiry for <strong>{selectedCareFor}</strong>. A Sanara Care Coordinator will reach out shortly to discuss a personalized plan.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 rounded-sm border border-border-cool text-base font-medium hover:bg-mist"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleIntakeSubmit} className="space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-blush">
                  30-Second Care Inquiry
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
                  Let&apos;s build a comforting care plan together.
                </h2>
                <p className="text-lg text-slate">
                  Select a few quick options below and we will follow up with a no-pressure consultation.
                </p>
              </div>

              <div className="space-y-3">
                <label className="block text-base font-bold text-charcoal">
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
                          ? 'cta-blush shadow-soft'
                          : 'bg-canvas border border-border-cool text-charcoal hover:bg-mist'
                      }`}
                    >
                      {person}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-base font-bold text-charcoal">
                  2. What kind of support would be most helpful? (Select all that apply)
                </label>
                <div className="flex flex-wrap gap-3">
                  {[
                    'Live-In Care',
                    'Companionship',
                    'Meal Preparation',
                    'Light Housekeeping',
                    'Errands & Transportation',
                    'Post-Procedure Escort',
                    'Respite Care',
                    'Not Sure Yet',
                  ].map((service) => {
                    const active = selectedServices.includes(service);
                    return (
                      <button
                        type="button"
                        key={service}
                        onClick={() => toggleServicePill(service)}
                        className={`px-5 py-3 rounded-md text-base font-medium transition-all min-h-[48px] ${
                          active
                            ? 'bg-charcoal text-white shadow-soft'
                            : 'bg-canvas border border-border-cool text-charcoal hover:bg-mist'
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
                  <label className="block text-base font-medium text-charcoal mb-2">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Jane Smith"
                    className="w-full px-4 py-3.5 rounded-md bg-canvas border border-border-cool text-lg text-charcoal focus:outline-none focus:ring-2 focus:ring-blush/50 min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-charcoal mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(860) 555-0199"
                    className="w-full px-4 py-3.5 rounded-md bg-canvas border border-border-cool text-lg text-charcoal focus:outline-none focus:ring-2 focus:ring-blush/50 min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-charcoal mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3.5 rounded-md bg-canvas border border-border-cool text-lg text-charcoal focus:outline-none focus:ring-2 focus:ring-blush/50 min-h-[52px]"
                  />
                </div>
                <div>
                  <label className="block text-base font-medium text-charcoal mb-2">Preferred Schedule</label>
                  <input
                    type="text"
                    value={formData.preferredSchedule}
                    onChange={(e) => setFormData({ ...formData, preferredSchedule: e.target.value })}
                    placeholder="e.g., weekday mornings, overnight, live-in"
                    className="w-full px-4 py-3.5 rounded-md bg-canvas border border-border-cool text-lg text-charcoal focus:outline-none focus:ring-2 focus:ring-blush/50 min-h-[52px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-base font-medium text-charcoal mb-2">Connecticut Town / Zip Code</label>
                  <input
                    type="text"
                    value={formData.town}
                    onChange={(e) => setFormData({ ...formData, town: e.target.value })}
                    placeholder="e.g., Windsor, West Hartford, Bloomfield"
                    className="w-full px-4 py-3.5 rounded-md bg-canvas border border-border-cool text-lg text-charcoal focus:outline-none focus:ring-2 focus:ring-blush/50 min-h-[52px]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="notes" className="block text-base font-medium text-charcoal mb-2">
                  Anything we should know?
                </label>
                <textarea
                  id="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Daily routines, care needs, or questions for your care coordinator"
                  className="w-full px-4 py-3.5 rounded-md bg-canvas border border-border-cool text-lg text-charcoal focus:outline-none focus:ring-2 focus:ring-blush/50 resize-y"
                />
              </div>

              {submitError && (
                <p className="text-sm font-medium text-charcoal bg-peach px-4 py-3 rounded-md" role="alert">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 rounded-sm cta-blush text-lg font-bold transition-colors min-h-[56px] disabled:opacity-70"
              >
                <span>{submitting ? 'Sending Request...' : 'Request Free Care Consultation'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="bg-charcoal text-white/80 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-10 border-b border-white/15 pb-10">
            <div className="space-y-3 max-w-md">
              <img
                src="/sanara-logo.png"
                alt="Sanara Home Care"
                className="h-14 w-auto object-contain bg-white rounded-2xl p-2"
                loading="lazy"
              />
              <div className="font-serif text-2xl font-semibold text-white">Sanara Home Care</div>
              <p className="text-base text-white/70">
                Compassionate non-medical homemaker and companion care serving families across Windsor and Greater Hartford, Connecticut.
              </p>
              <div className="text-sm text-white/65 space-y-1 pt-2">
                <div>Primary: care@sanarahomecare.com</div>
                <div>Phone: (860) 265-6211</div>
                <div>45 Strawberry Hill, Windsor, CT 06095</div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-blush">Services</div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-white/75">
                {FOOTER_SERVICES.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={item.tab ? () => setServiceTab(item.tab) : undefined}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-sm text-white/65 space-y-1 lg:text-right">
              <div>NAICS 624120 • Registered with the Connecticut Department of Consumer Protection</div>
              <div>© {new Date().getFullYear()} Sanara Home Care LLC. All rights reserved.</div>
            </div>
          </div>
          <p className="text-xs text-white/50 leading-relaxed max-w-4xl">
            Lifestyle photographs are illustrative and do not depict actual employees or clients. Sanara Home Care provides non-medical homemaker and companion services only.
          </p>
        </div>
      </footer>
    </div>
  );
}
