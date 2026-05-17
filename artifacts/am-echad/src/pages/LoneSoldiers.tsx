import { useState } from "react";

const PHASES = [
  {
    id: "pre",
    label: "Pre-Draft",
    title: "Before You Serve",
    subtitle: "Arriving in Israel to draft as a lone soldier",
    description:
      "Getting to Israel with no family, no place to stay, and a thousand questions is overwhelming. Chayal el Chayal exists for exactly this moment.",
    items: [
      {
        title: "One-on-One Guidance",
        detail:
          "Former lone soldiers on staff walk you through every step of the drafting process — from paperwork to what to pack. They've been in those boots.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Temporary Lodging in Jerusalem",
        detail:
          "Chayal el Chayal operates a home in the center of Jerusalem. You have a place to sleep from the moment you land until you report to base.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Apartment Searching",
        detail:
          "Staff help you find permanent housing for your off-base time so you're not scrambling during your service.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Trips Around Israel",
        detail:
          "Before you draft, get to know the land you're about to defend. Organized trips help you connect to Eretz Yisrael before putting on the uniform.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Parental Communication",
        detail:
          "Your parents are terrified. Chayal el Chayal maintains communication with families abroad so they know you're okay.",
        link: null,
        linkLabel: null,
        internal: false,
      },
    ],
  },
  {
    id: "present",
    label: "During Service",
    title: "While You're Serving",
    subtitle: "A home when you're off base",
    description:
      "Being on base all week is hard enough. When you're off duty, you shouldn't have to figure out where to eat, sleep, or just breathe.",
    items: [
      {
        title: "Shabbos & Holiday Meals",
        detail:
          "Every Shabbat and Yom Tov, a gourmet home-cooked meal in a warm environment — singing, divrei Torah, and fellow soldiers. A real family table.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "A Bed in Jerusalem",
        detail:
          "The house is open to you every time you're off base. No charge. Ever. Come to eat, sleep, or just decompress.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Clean Laundry",
        detail:
          "Drop off your laundry, pick it up clean. One less thing to deal with when you have 48 hours off.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Gear & Equipment",
        detail:
          "High-quality gear delivered to your base. Care packages on Purim and Chanukah. Staff attends your military ceremonies (Tekesim).",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Emotional & Psychological Support",
        detail:
          "One-on-one counseling from staff who've served themselves. And a Rabbinical authority for any halachic or spiritual questions that come up in the field.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Chavrusa Partnership",
        detail:
          "Connect with a chavrusa partner worldwide through Am Echad — a weekly learning session and a real relationship with a Jew who cares about you.",
        link: "/chavrusa/chayalim",
        linkLabel: "Sign up for a chavrusa",
        internal: true,
      },
    ],
  },
  {
    id: "post",
    label: "After Service",
    title: "After You Finish",
    subtitle: "Transitioning out of uniform",
    description:
      "The army ends. The questions don't. University or yeshiva? Stay in Israel or go home? Chayal el Chayal doesn't disappear when your service does.",
    items: [
      {
        title: "Life Guidance & Counseling",
        detail:
          "Staff help you navigate the big decisions — Ulpan, higher education, job searching, staying in Israel vs. returning abroad.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Community",
        detail:
          "The Chayal el Chayal network doesn't end at discharge. Former lone soldiers stay connected, supporting the next wave of draftees.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Continued Spiritual Support",
        detail:
          "Rabbinical guidance for the transition back to civilian life, whatever that looks like for you.",
        link: null,
        linkLabel: null,
        internal: false,
      },
    ],
  },
];

const STATS = [
  { number: "6,300+", label: "Lone soldiers currently in the IDF" },
  { number: "2,800+", label: "English-speaking lone soldiers from abroad" },
  { number: "24%", label: "Increase in lone soldiers 2011–2014" },
  { number: "$423", label: "Monthly IDF pay for a combat soldier" },
];

export default function LoneSoldiers() {
  const [activePhase, setActivePhase] = useState("present");

  const phase = PHASES.find((p) => p.id === activePhase)!;

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-[#1a4731] text-white">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-[#c9a84c] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Chayal el Chayal
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold leading-tight mb-4">
            Lone Soldiers
          </h1>
          <h2 className="font-serif text-xl text-[#a8c5a0] italic mb-6">
            חייל אל חייל — A Soldier for Every Soldier
          </h2>
          <p className="text-[#c8d8c8] text-base leading-relaxed max-w-2xl font-sans">
            They left their families, their countries, and their comfort to serve in the IDF. A lone
            soldier is defined as someone who volunteers from outside Israel — or one without parental
            or financial support. There is no charge for any lone soldier. Ever.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://chayalelchayal.org"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-cec-main"
              className="bg-[#c9a84c] text-[#1a1a1a] px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#e2c97e] transition-colors"
            >
              Visit Chayal el Chayal
            </a>
            <a
              href="https://chayalelchayal.org/new-donate/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-donate"
              className="border border-white text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Donate
            </a>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-serif text-3xl text-[#1a4731] font-semibold">{s.number}</p>
              <p className="text-xs text-muted-foreground font-sans mt-1 leading-snug">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#f5f0e8] border-b border-[#e8e0d0]">
        <div className="max-w-4xl mx-auto px-6 py-10">
          <h3 className="font-serif text-xl text-[#1a4731] mb-5">
            What a lone soldier faces without support
          </h3>
          <div className="grid md:grid-cols-2 gap-3">
            {[
              "No place to stay or eat when off base",
              "No family nearby for Shabbos or Yom Tov",
              "No one to ask questions of",
              "A new language to master",
              "No job or income until draft date",
              "No community support system",
              "Monthly combat pay of ~$423",
              "Navigating IDF bureaucracy alone",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 bg-white border border-border rounded-lg px-4 py-3"
              >
                <span className="text-[#c9a84c] mt-0.5 font-bold">x</span>
                <span className="text-sm text-foreground font-sans">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-10">
        <h3 className="font-serif text-2xl text-foreground mb-6">
          How Chayal el Chayal Helps
        </h3>
        <div className="flex gap-2 flex-wrap mb-8">
          {PHASES.map((p) => (
            <button
              key={p.id}
              data-testid={`phase-${p.id}`}
              onClick={() => setActivePhase(p.id)}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold border transition-all ${
                activePhase === p.id
                  ? "bg-[#1a4731] text-white border-[#1a4731]"
                  : "bg-white text-muted-foreground border-border hover:border-[#1a4731] hover:text-[#1a4731]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="bg-white border border-border rounded-xl overflow-hidden mb-6">
          <div className="bg-[#1a4731] px-6 py-5">
            <h4 className="font-serif text-2xl text-white">{phase.title}</h4>
            <p className="text-[#a8c5a0] text-sm font-sans mt-1">{phase.subtitle}</p>
          </div>
          <div className="px-6 py-5 border-b border-border bg-[#f0f7f0]">
            <p className="text-sm text-[#1a4731] font-sans leading-relaxed">{phase.description}</p>
          </div>
          <div className="divide-y divide-border">
            {phase.items.map((item, i) => (
              <div key={i} className="px-6 py-5">
                <div className="flex items-start gap-3">
                  <span className="text-[#1a4731] font-bold mt-0.5">✓</span>
                  <div>
                    <h5 className="font-semibold text-sm text-foreground mb-1">{item.title}</h5>
                    <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                      {item.detail}
                    </p>
                    {item.link && (
                      <a
                        href={item.link}
                        data-testid={`item-link-${i}`}
                        className={`inline-block mt-2 text-sm font-medium px-4 py-1.5 rounded-lg transition-colors ${
                          item.internal
                            ? "bg-[#1a4731] text-white hover:bg-[#2d6a4f]"
                            : "text-[#1a4731] underline underline-offset-2 hover:text-[#c9a84c]"
                        }`}
                      >
                        {item.linkLabel}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-16">
        <div className="bg-[#1a4731] rounded-xl p-8 text-white">
          <h4 className="font-serif text-2xl mb-2 text-[#c9a84c]">
            Get Involved
          </h4>
          <p className="text-[#a8c5a0] text-sm font-sans mb-6 leading-relaxed max-w-xl">
            Chayal el Chayal is funded entirely by donations and run by volunteers.{" "}
            <span className="text-white font-medium">$72 gives 3 lone soldiers a home for a month.</span>{" "}
            Every dollar goes directly to the soldiers — no overhead games.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <a
              href="https://chayalelchayal.org/new-donate/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-donate-cta"
              className="bg-[#c9a84c] text-[#1a1a1a] px-5 py-3 rounded-lg text-sm font-semibold text-center hover:bg-[#e2c97e] transition-colors"
            >
              Donate
            </a>
            <a
              href="https://chayalelchayal.org/get-involved/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-volunteer"
              className="border border-white text-white px-5 py-3 rounded-lg text-sm font-semibold text-center hover:bg-white/10 transition-colors"
            >
              Volunteer
            </a>
            <a
              href="/chavrusa"
              data-testid="link-chavrusa-cta"
              className="border border-[#c9a84c] text-[#c9a84c] px-5 py-3 rounded-lg text-sm font-semibold text-center hover:bg-[#c9a84c]/10 transition-colors"
            >
              Be a Chavrusa
            </a>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground font-sans mt-6">
          Information sourced from{" "}
          <a
            href="https://chayalelchayal.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1a4731] underline"
          >
            chayalelchayal.org
          </a>
          . Chayal el Chayal is a registered 501(c)(3) nonprofit. Founded for soldiers, by soldiers.
        </p>
      </div>
    </div>
  );
}
