import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/faq";
import { WaitlistForm } from "@/components/waitlist-form";
import { site, type Faq } from "@/lib/content";

export const metadata: Metadata = {
  title: "Airplane Mode — Digital Detox Retreats",
  description:
    "Airplane Mode by Soul Sanchari: short digital detox retreats where your phone returns for 20 minutes a day and the rest belongs to nature, movement and the people beside you. Soul Sanchari Unplugged weekend resets and 3–5 day retreats.",
  alternates: { canonical: "/airplane-mode" },
  openGraph: {
    title: "Airplane Mode — Digital Detox Retreats by Soul Sanchari",
    description:
      "Put your life in Airplane Mode. Short retreats built around movement, nature and real conversation — with a 20-minute daily phone window.",
    images: [{ url: "/images/manali-trekking.jpg" }],
  },
};

const whatsappHref =
  `https://wa.me/${site.whatsapp.number}?text=Hi%20Soul%20Sanchari%2C%20I%27d%20like%20to%20know%20more%20about%20the%20Airplane%20Mode%20digital%20detox%20retreats.%20Please%20share%20dates%20and%20pricing.`;

// The "sound familiar?" vignettes — written to be felt, not just read. These
// name the small, ordinary moments people recognise rather than reciting
// statistics at them.
const symptoms = [
  {
    title: "The phantom buzz",
    text: "Your pocket buzzes. Nothing's there. You check anyway — and then keep scrolling for the next eleven minutes.",
  },
  {
    title: "Dinner for two screens",
    text: "You're at the table with people you love, and somehow all four of you are somewhere else.",
  },
  {
    title: "Tired but wired",
    text: "It's 1 a.m. You're exhausted. You're also on your seventh reel. Sleep keeps moving further away.",
  },
  {
    title: "Lonely in a full inbox",
    text: "Three hundred contacts, twelve group chats, and still that quiet feeling that no one really knows how your week actually went.",
  },
];

// The two retreat formats — the product line is "Soul Sanchari Unplugged".
const formats = [
  {
    name: "Soul Sanchari Unplugged",
    title: "The Weekend Reset",
    duration: "2 days · 1 night",
    audience: "For students, working professionals and friend groups",
    pitch:
      "A short, social weekend you can actually commit to. Movement in the morning, open road and hills by day, real conversation by the fire at night.",
    activities: [
      "Group bike ride or hill trail",
      "Sunrise yoga",
      "Strength & breathwork",
      "Campfire conversations",
    ],
    note: "Easiest first step. No prior fitness needed — every activity has a gentler track.",
  },
  {
    name: "Soul Sanchari Unplugged",
    title: "The 3–5 Day Retreat",
    duration: "3 to 5 days",
    audience: "For burnout, big life transitions and a deeper reset",
    pitch:
      "More time, more quiet, more change. A nature stay built around routine, rest and shared meals — long enough for your sleep, your attention and your mood to actually settle.",
    activities: [
      "Daily yoga & meditation",
      "Long nature walks",
      "Strength training",
      "Sound meditation",
    ],
    note: "The full reset. People most often tell us this is where the noise finally goes quiet.",
  },
];

// A concrete day, hour by hour — sensory and specific, so a reader can picture
// themselves in it instead of reading a feature list.
const day = [
  ["6:30 am", "Wake to birdsong, not an alarm. Warm water, slow stretch."],
  ["7:00 am", "Sunrise yoga on the grass. Then breathwork while the valley lights up."],
  ["8:30 am", "A long shared breakfast. The kind where conversations wander."],
  ["10:00 am", "Your 20-minute phone window. Reply to what matters. Then it goes back in the box."],
  ["10:30 am", "Group ride or a hill trail — moving together, no headphones, just terrain and talk."],
  ["1:00 pm", "Lunch under the trees. An hour of nothing in particular."],
  ["4:00 pm", "Strength session, or a slow walk for the quieter ones."],
  ["7:00 pm", "Sound meditation as it gets dark. Most people fall asleep right there."],
  ["8:30 pm", "Dinner, then the fire. Stories, music, and the easiest sleep you've had in months."],
];

const personas = [
  {
    age: "18–25",
    voice:
      "“I want new people and new places, and a real break from comparing my life to everyone's highlight reel.”",
  },
  {
    age: "26–35",
    voice:
      "“I need a weekend where work can't keep following me into my own time.”",
  },
  {
    age: "36–50",
    voice:
      "“I want my sleep, my body and my family dinners to feel normal again.”",
  },
  {
    age: "50+",
    voice:
      "“I want nature, gentle routine and conversation — without a screen on the table.”",
  },
];

const takeaways = [
  ["Deeper sleep", "A nervous system that finally downshifts after days without the 1 a.m. scroll."],
  ["Real conversation", "The muscle for slow, unhurried talk — and a few people who now actually know you."],
  ["A body that moved", "Rides, trails and strength work that remind you what energy feels like."],
  ["A calmer phone habit", "You go home having proved you can put it down. That changes how you pick it up."],
];

const faqs: Faq[] = [
  {
    question: "What is the 20-minute phone rule?",
    answer:
      "Phones are kept aside for the retreat. Once a day you get a 20-minute window to check essentials, reply to anyone who needs you, and reassure people at home. The rest of the day, the phone stays in the box — so your attention can go to the trail, the table and the people beside you.",
  },
  {
    question: "What if I have a genuine work or family emergency?",
    answer:
      "You are never cut off. We hold an emergency contact number, and facilitators can reach you immediately if someone truly needs you. The 20-minute window covers normal day-to-day messages; emergencies are always an exception.",
  },
  {
    question: "Do I need to be fit to join?",
    answer:
      "No. Every activity — rides, trails, strength, yoga — has a gentler track, and you can sit any of them out. The Weekend Reset is designed as an easy first step for complete beginners.",
  },
  {
    question: "Who is this actually for?",
    answer:
      "Anyone who feels permanently switched-on and wants a real break — students, working professionals, friend groups, couples, and travellers in their 40s, 50s and beyond. The Weekend Reset leans younger and social; the 3–5 day retreat suits a deeper reset at any age.",
  },
  {
    question: "Is this a treatment for anxiety, depression or burnout?",
    answer:
      "No. Airplane Mode is a wellness travel experience, not medical or psychological treatment. It can genuinely help you rest, move and reconnect — but it is not a substitute for professional mental-health care. If you are going through something serious, please also speak to a qualified professional.",
  },
  {
    question: "Where are the retreats held, and what does it cost?",
    answer:
      "We run them at nature stays within easy reach of major cities, with the first routes being announced to our waitlist. Dates and pricing for the first cohort go to the waitlist first — join below and you'll hear before anyone else.",
  },
];

export default function AirplaneModePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-ivory">
        <Image
          src="/images/manali-trekking.jpg"
          alt="A traveller walking a quiet mountain trail, away from the city"
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/40" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 md:py-32 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wide text-brass">
            Digital detox retreats · by Soul Sanchari
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-6xl leading-[0.92] md:text-8xl">
            Airplane Mode
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-ivory/85">
            You already know the feeling. Always reachable, rarely rested.
            Surrounded by people, somehow still scrolling. Airplane Mode is a
            short retreat that gives your attention back — to nature, to movement,
            and to the people right in front of you.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#waitlist"
              className="rounded-full bg-brass px-6 py-3 text-center text-sm font-bold text-ink transition hover:bg-ivory"
            >
              Join the first cohort
            </Link>
            <Link
              href="#formats"
              className="rounded-full border border-ivory/40 px-6 py-3 text-center text-sm font-bold text-ivory transition hover:bg-ivory hover:text-ink"
            >
              See the retreats
            </Link>
          </div>
          <p className="mt-5 text-xs leading-6 text-ivory/55">
            A wellness travel experience — not a substitute for professional
            mental-health care.
          </p>
        </div>
      </section>

      {/* The problem — felt, not lectured */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <p className="text-xs font-bold uppercase text-rust">Sound familiar?</p>
        <h2 className="mt-3 max-w-4xl font-serif text-5xl leading-[1.02] text-ink md:text-6xl">
          The phone was supposed to make life lighter. Lately it just feels loud.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">
          None of this is a character flaw. The apps are engineered to hold you,
          and they&apos;re winning a little more of everyone&apos;s attention every year.
          But you can feel what it costs — in your sleep, your focus, and the way
          you half-listen to people you love.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {symptoms.map((s) => (
            <div
              key={s.title}
              className="rounded-lg border border-black/10 bg-white p-6 shadow-sm"
            >
              <h3 className="font-serif text-2xl leading-tight text-ink">{s.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ink/68">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The reset — the rule */}
      <section className="bg-forest px-5 py-20 text-ivory lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase text-brass">The one rule</p>
            <h2 className="mt-3 font-serif text-5xl leading-[1.02] md:text-6xl">
              Your phone comes back for 20 minutes a day. The rest is yours again.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ivory/78">
              No cold-turkey panic, no being unreachable. Once a day you check
              what matters and let people know you&apos;re fine. Then it goes back in
              the box — and the trail, the table and the people beside you get the
              version of you that&apos;s actually present.
            </p>
            <p className="mt-5 max-w-xl text-base leading-8 text-ivory/65">
              It&apos;s a small rule that does something big: it gives your attention
              somewhere better to go.
            </p>
          </div>
          <div className="relative min-h-[24rem] overflow-hidden rounded-lg border border-ivory/15">
            <Image
              src="/images/uttarakhand-valley-flowers.jpg"
              alt="A quiet open valley, the kind of place a retreat slows down into"
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <p className="font-serif text-3xl leading-tight md:text-4xl">
                20 minutes on. The other twenty-three hours, off.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The formats — Soul Sanchari Unplugged */}
      <section id="formats" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <p className="text-xs font-bold uppercase text-rust">Soul Sanchari Unplugged</p>
        <h2 className="mt-3 max-w-4xl font-serif text-5xl leading-[1.02] text-ink md:text-6xl">
          Two ways in: a weekend you can commit to, and a reset that goes deeper.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">
          Same idea, two doses. Start with a weekend, or give yourself the longer
          stretch — both run on the 20-minute rule, real movement, and time with
          other people doing the same thing.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {formats.map((f) => (
            <div
              key={f.title}
              className="flex flex-col rounded-lg border border-black/10 bg-white p-7 shadow-sm md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase text-brass">{f.name}</p>
                  <h3 className="mt-2 font-serif text-4xl leading-none text-ink">{f.title}</h3>
                </div>
                <span className="shrink-0 rounded-full bg-mist px-3 py-1 text-xs font-bold uppercase text-forest">
                  {f.duration}
                </span>
              </div>
              <p className="mt-3 text-sm font-bold text-rust">{f.audience}</p>
              <p className="mt-4 text-base leading-8 text-ink/70">{f.pitch}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {f.activities.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-forest/20 bg-forest/5 px-3 py-1 text-xs font-bold text-forest"
                  >
                    {a}
                  </span>
                ))}
              </div>
              <p className="mt-6 border-t border-black/10 pt-4 text-sm leading-7 text-ink/60">
                {f.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* A day in Airplane Mode */}
      <section className="bg-mist/60 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase text-rust">A day in Airplane Mode</p>
          <h2 className="mt-3 max-w-4xl font-serif text-5xl leading-[1.02] text-ink md:text-6xl">
            What a day without the scroll actually feels like.
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-0 md:grid-cols-2">
            {day.map(([time, text], i) => (
              <div
                key={time}
                className={`flex gap-5 border-t border-black/10 py-5 ${
                  i === 0 || i === Math.ceil(day.length / 2) ? "md:border-t-0" : ""
                }`}
              >
                <span className="w-20 shrink-0 font-serif text-xl text-rust">{time}</span>
                <p className="text-base leading-7 text-ink/72">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <p className="text-xs font-bold uppercase text-rust">Who it&apos;s for</p>
        <h2 className="mt-3 max-w-4xl font-serif text-5xl leading-[1.02] text-ink md:text-6xl">
          Built for the always-online generation. Open to every age.
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((p) => (
            <div key={p.age} className="rounded-lg border-l-2 border-brass bg-white p-6 shadow-sm">
              <p className="font-serif text-3xl text-ink">{p.age}</p>
              <p className="mt-3 text-sm leading-7 text-ink/68">{p.voice}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What you take home */}
      <section className="bg-ink px-5 py-20 text-ivory lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase text-brass">What you take home</p>
          <h2 className="mt-3 max-w-4xl font-serif text-5xl leading-[1.02] md:text-6xl">
            You leave with more than photos.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {takeaways.map(([title, text]) => (
              <div key={title} className="rounded-lg border border-ivory/12 bg-ivory/[0.06] p-6">
                <h3 className="font-serif text-2xl leading-tight text-ivory">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-ivory/68">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist CTA */}
      <section id="waitlist" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <WaitlistForm whatsappHref={whatsappHref} />
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <FaqSection faqs={faqs} />
      </section>
    </>
  );
}
