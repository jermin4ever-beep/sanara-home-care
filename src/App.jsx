import React, { useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  ArrowRight,
  Menu,
  X,
  Phone,
} from 'lucide-react';
import { supabase } from './lib/supabase';

const BRAND = 'Sanara Care Concierge & Counseling';
const CONSULT_CTA = 'Request a Free Consultation';
const TAGLINE = 'Private Care Management, Nursing Education & Mental Health Counseling';

// Named polish photos were not in the repo. Keep each slot on its current image.
const IMG = {
  hero: '/images/lifestyle/social-engagement-reading-plain.webp',
  about: '/images/lifestyle/medication-reminders-plain.webp',
  team: '/images/lifestyle/companionship-mug-plain.webp',
  sofa: '/images/lifestyle/companionship-sofa-plain.webp',
  reading: '/images/lifestyle/social-engagement-reading-plain.webp',
  tablet: '/images/lifestyle/social-engagement-tablet-plain.webp',
  evening: '/images/lifestyle/evening-armchair-plain.jpg',
};

const NAV_LINKS = [
  { href: '#services', label: 'SERVICES' },
  { href: '#about', label: 'ABOUT' },
  { href: '#team', label: 'CARE TEAM' },
  { href: '#approach', label: 'OUR APPROACH' },
  { href: '#consultation', label: 'CONTACT' },
];

const SERVICE_OPTIONS = [
  'Care Coordination & Concierge',
  'Nursing & Health Education',
  'Mental Health Counseling',
  'Integrated Care & Counseling Package',
  'Intensive Support Package',
];

const TIERS = [
  {
    image: IMG.tablet,
    alt: 'A care professional and an older adult looking at a tablet together',
    block: 'bg-peach',
    label: 'Tier 1',
    title: 'Care Coordination & Concierge',
    description: 'Steady, organized help with the medical and practical details of care.',
    features: [
      'Weekly health check-ins',
      'Doctor appointment scheduling & coordination',
      'Medication & nursing education',
      'Delivery coordination & logistics',
      'Vetting and managing external home care aides',
    ],
    intakeOption: 'Care Coordination & Concierge',
  },
  {
    image: IMG.reading,
    alt: 'An older adult and a care professional smiling over a book',
    block: 'bg-mist',
    label: 'Tier 2',
    title: 'Integrated Care & Counseling',
    description: 'Care coordination and emotional support, planned together.',
    features: [
      'Everything in Care Coordination',
      'Weekly 1-on-1 mental health counseling (individual therapy)',
      'Integrated health & emotional wellness planning',
    ],
    intakeOption: 'Integrated Care & Counseling Package',
  },
  {
    image: IMG.evening,
    alt: 'A care professional settling a blanket over an older adult in an armchair',
    block: 'bg-[#F8E4DC]',
    label: 'Tier 3',
    title: 'Intensive Support',
    description: 'Closer involvement when needs are changing quickly.',
    features: [
      'Priority care coordination & family updates',
      'Complex care transitions (such as post-hospital discharge)',
      'Extended coordination with medical providers',
      'Up to twice-weekly mental health counseling sessions',
    ],
    intakeOption: 'Intensive Support Package',
  },
];

const TIER_OPTIONS = TIERS.map((tier) => tier.intakeOption);

const PRACTICE_AREAS = [
  {
    title: 'Private Care Management',
    description: 'Medical appointments, care coordination, and vetting of outside aides.',
  },
  {
    title: 'Nursing Education',
    description: 'Clear teaching about medications, health conditions, and what comes next.',
  },
  {
    title: 'Mental Health Counseling',
    description: '1-on-1 support for anxiety, depression, and life transitions.',
  },
];

const CARE_TEAM = [
  {
    name: 'Nathalie Williams, RN, MSN',
    title: 'Nurse Educator & Care Manager',
    credential: null,
    body: 'Registered Nurse with a Master of Science in Nursing Education and extensive background in long-term care management. Nathalie coordinates medical appointments, health and medication education, care transitions, and vets/manages external home care agencies.',
  },
  {
    name: 'Jermin Williams, MS, LPCA',
    title: 'Mental Health Counselor',
    credential: 'Licensed Professional Counselor Associate holding a Master of Science in Clinical Mental Health Counseling (Capella University). Jermin provides compassionate, 1-on-1 counseling for anxiety, depression, grief, life transitions, and emotional wellbeing, practicing under clinical supervision.',
    body: null,
  },
];

const FOOTER_LINKS = [
  ...TIERS.map((tier) => ({ href: '#services', label: tier.title })),
  {
    href: '#consultation',
    label: 'Nursing & Health Education',
    intakeOption: 'Nursing & Health Education',
  },
  {
    href: '#consultation',
    label: 'Mental Health Counseling',
    intakeOption: 'Mental Health Counseling',
  },
  { href: '#consultation', label: 'Contact' },
  { href: '#location', label: 'Location' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCareFor, setSelectedCareFor] = useState('My Parent');
  const [selectedServices, setSelectedServices] = useState(['Care Coordination & Concierge']);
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
    // Tiers are alternatives, so choosing one replaces any other tier already selected.
    setSelectedServices((prev) => {
      const kept = TIER_OPTIONS.includes(service)
        ? prev.filter((item) => !TIER_OPTIONS.includes(item))
        : prev.filter((item) => item !== service);
      return [...kept, service];
    });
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] md:h-20 flex items-center justify-between gap-2 sm:gap-4">
          <a href="#top" aria-label={BRAND} className="shrink-0 flex items-baseline gap-2 md:gap-2.5">
            <img
              src="/sanara-logo-mark.png"
              alt=""
              className="h-11 max-[359px]:h-8 md:h-14 w-auto object-contain"
              loading="eager"
              fetchPriority="high"
            />
            <span className="font-serif font-semibold text-charcoal whitespace-nowrap leading-none text-[12px] min-[375px]:text-[14px] md:text-base lg:text-[14px] xl:text-lg">
              Care Concierge & Counseling
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[12px] font-bold tracking-[0.14em] text-charcoal">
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
            {CONSULT_CTA}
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
              {CONSULT_CTA}
            </a>
          </div>
        )}
      </header>

      <section className="bg-charcoal">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 items-stretch lg:h-[560px]">
          <div className="px-6 lg:pl-10 xl:pl-16 lg:pr-8 xl:pr-12 py-12 lg:py-8 flex flex-col justify-center space-y-6 lg:space-y-5 text-white">
            <p className="text-sm font-bold tracking-[0.04em] text-blush leading-relaxed max-w-xl">{TAGLINE}</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[42px] xl:text-[52px] font-semibold leading-[1.12] tracking-tight text-white">
              Clinician-Led Care, Coordinated Around You.
            </h1>
            <p className="text-lg text-white/85 leading-relaxed max-w-xl">
              A Master&apos;s-prepared Nurse Educator and Care Manager handles medical appointments, care coordination, health education, and vetting outside aides, paired with integrated mental health counseling for anxiety, depression, and life transitions.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center gap-2 px-7 lg:px-5 xl:px-7 py-3.5 rounded-sm cta-blush text-base lg:text-sm xl:text-base whitespace-nowrap font-bold min-h-[52px] transition-colors"
              >
                {CONSULT_CTA}
              </a>
              <a
                href="#approach"
                className="inline-flex items-center justify-center gap-2 px-7 lg:px-5 xl:px-7 py-3.5 rounded-sm border border-white/35 text-white text-base lg:text-sm xl:text-base whitespace-nowrap font-bold hover:bg-white/10 min-h-[52px] transition-colors"
              >
                Explore Our Approach
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="relative w-full h-[380px] lg:h-full overflow-hidden">
            <img
              src={IMG.hero}
              alt="An older adult and a care professional sharing a smile over a book at home"
              className="absolute inset-0 w-full h-full object-cover object-[35%_20%]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 bg-gradient-to-b from-white from-50% to-charcoal to-50% lg:bg-[linear-gradient(to_right,#FFFFFF_0%,#FFFFFF_50%,#26313F_50%,#26313F_100%)] overflow-visible">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="lg:col-span-4 order-1 bg-white lg:bg-transparent px-2 sm:px-4 lg:px-2 py-6 lg:py-10 flex flex-col justify-center space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-blush">About Sanara</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal leading-tight">
              A High-Touch, Collaborative Practice
            </h2>
            <p className="text-lg text-slate leading-relaxed">
              Sanara is a boutique, clinician-led practice in Windsor. Our Master&apos;s-prepared Nurse Educator and Care Manager works side by side with integrated mental health counseling, so practical needs and emotional wellbeing are part of the same conversation.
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
                src={IMG.about}
                alt="A care professional explaining a medication bottle to an older adult"
                className="h-full w-full object-cover object-[60%_top]"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-4 order-3 bg-charcoal lg:bg-transparent rounded-2xl lg:rounded-none px-6 sm:px-8 lg:px-2 py-10 lg:py-10 flex flex-col justify-center space-y-5 text-white overflow-visible">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
              What We Bring Together
            </h2>
            <ul className="space-y-4 text-white/85">
              {PRACTICE_AREAS.map((area) => (
                <li key={area.title} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-blush shrink-0 mt-0.5" />
                  <span>
                    <strong className="block text-white">{area.title}</strong>
                    {area.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="team" className="scroll-mt-20 bg-white py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-soft aspect-[4/3]">
              <img
                src={IMG.team}
                alt="Two people smiling together over a mug at a table"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-blush">Meet Your Care Team</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal leading-tight">
                Clinicians who coordinate care and counseling together
              </h2>
            </div>
            <div className="space-y-6">
              {CARE_TEAM.map((person) => (
                <article key={person.name} className="rounded-2xl border border-border-cool bg-canvas p-6 space-y-2">
                  <h3 className="font-serif text-2xl font-semibold text-charcoal leading-snug">{person.name}</h3>
                  <p className="text-sm font-bold uppercase tracking-[0.12em] text-blush">{person.title}</p>
                  <p className="text-base text-slate leading-relaxed">{person.credential || person.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-20 py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-canvas">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-blush">Services</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
              Three levels of support for you and your family
            </h2>
            <p className="text-lg text-slate leading-relaxed">
              Choose the tier that sounds closest to what you need. We can talk through the details in your consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {TIERS.map((tier) => (
              <article
                key={tier.title}
                className="group bg-white rounded-2xl overflow-hidden shadow-soft card-blush-edge flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <img
                    src={tier.image}
                    alt={tier.alt}
                    className="img-zoom absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className={`p-6 space-y-3 flex-1 flex flex-col ${tier.block}`}>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal/70">
                    {tier.label}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal leading-snug">{tier.title}</h3>
                  <p className="text-base text-slate leading-relaxed">{tier.description}</p>
                  <ul className="space-y-2 text-[15px] text-slate leading-relaxed flex-1">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-charcoal shrink-0 mt-1" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#consultation"
                    onClick={(event) => requestService(event, tier.intakeOption)}
                    aria-label={`${CONSULT_CTA} for ${tier.title}`}
                    className="inline-flex w-fit items-center justify-center gap-2 px-5 py-2.5 rounded-sm cta-blush text-sm font-bold transition-colors min-h-[44px]"
                  >
                    {CONSULT_CTA}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="text-base text-slate leading-relaxed">
            Interested only in nursing education or counseling? You can choose either one on the{' '}
            <a href="#consultation" className="font-bold text-charcoal underline underline-offset-4">
              consultation form
            </a>
            .
          </p>
        </div>
      </section>

      <section id="approach" className="scroll-mt-20 bg-charcoal py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col justify-center space-y-4 text-white">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-blush">Our Approach</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-tight">
              Care Needs and Emotional Health, Considered Together
            </h2>
            <p className="text-base text-white/80 leading-relaxed">
              Families can find themselves managing appointments, medications, outside agencies, and their own stress all at once. Care management keeps the practical pieces organized, and counseling makes room for how it all feels.
            </p>
            <a
              href="#consultation"
              className="inline-flex w-fit items-center gap-2 px-5 py-2.5 rounded-sm cta-blush text-sm font-bold transition-colors"
            >
              {CONSULT_CTA}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2 rounded-2xl overflow-hidden aspect-[16/9]">
              <img
                src={IMG.sofa}
                alt="Two people sitting together on a sofa and smiling"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="rounded-xl bg-blush px-4 py-3 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/70">
                The Sanara Promise
              </span>
              <p className="font-serif text-sm font-semibold text-charcoal leading-snug">
                Personal, collaborative care, led by clinicians.
              </p>
            </div>
            <div className="rounded-xl bg-mist px-4 py-3 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal/70">
                Outside Home Care Agencies
              </span>
              <p className="text-sm font-medium text-charcoal leading-snug">
                When you need hands-on help at home, we vet and manage external aides for you.
              </p>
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
                We have received your care inquiry for <strong>{selectedCareFor}</strong>. Someone from Sanara will reach out shortly to discuss a personalized plan.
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
                  {SERVICE_OPTIONS.map((service) => {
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
                    placeholder="e.g., weekday mornings, evenings, flexible"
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
                  placeholder="Care needs, upcoming appointments, or questions for us"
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
                <span>{submitting ? 'Sending Request...' : CONSULT_CTA}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          )}
        </div>
      </section>

      <footer id="location" className="scroll-mt-20 bg-charcoal text-white/80 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-10 border-b border-white/15 pb-10">
            <div className="space-y-3 max-w-md">
              <div className="flex items-center gap-3">
                <img
                  src="/sanara-logo-mark-clear.png"
                  alt="Sanara"
                  className="h-16 w-auto shrink-0 object-contain"
                  loading="lazy"
                />
                <span className="font-serif text-xl sm:text-2xl font-semibold leading-tight text-white">
                  Care Concierge & Counseling
                </span>
              </div>
              <p className="text-base text-white/70">
                {TAGLINE} for families across Windsor and Hartford County, Connecticut.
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
                {FOOTER_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={item.intakeOption ? (event) => requestService(event, item.intakeOption) : undefined}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-sm text-white/65 space-y-1 lg:text-right">
              <div>© {new Date().getFullYear()} {BRAND}. All rights reserved.</div>
            </div>
          </div>
          <p className="text-xs text-white/50 leading-relaxed max-w-4xl">
            Lifestyle photographs are illustrative and do not depict actual employees or clients. {BRAND} does not employ home care aides. Hands-on care at home is provided by external aides and agencies that we vet and help manage.
          </p>
        </div>
      </footer>
    </div>
  );
}
