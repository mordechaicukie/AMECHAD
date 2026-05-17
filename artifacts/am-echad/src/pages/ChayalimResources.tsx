import { useState } from "react";

const CATEGORIES = [
  {
    id: "shabbos",
    title: "Shabbos Meals",
    color: "border-l-[#1a4731]",
    badgeColor: "bg-[#1a4731] text-white",
    forSoldier: true,
    forDiaspora: true,
    description: "Finding and hosting Shabbos meals for chayalim on leave or near base.",
    soldierContent: [
      {
        title: "Adopt-a-Soldier (Reut Miluim)",
        detail: "Matches chayalim with host families for Shabbos meals across Israel.",
        link: "https://www.reutmiluim.org.il",
        linkLabel: "reutmiluim.org.il",
        internal: false,
      },
      {
        title: "Chayal El HaBayit",
        detail: "Organization specifically focused on getting soldiers home or hosted for Shabbos.",
        link: "https://www.facebook.com/chayalelbayit",
        linkLabel: "Facebook page",
        internal: false,
      },
      {
        title: "Ask your base rabbi (Rav Tzva'i)",
        detail: "Every base has a Rav Tzva'i who can connect you with local families for Shabbos.",
        link: null,
        linkLabel: null,
        internal: false,
      },
    ],
    diasporaContent: [
      {
        title: "Host a Chayal Through Reut Miluim",
        detail: "If you're in Israel, register as a host family. Even a meal on Friday night makes a massive difference.",
        link: "https://www.reutmiluim.org.il",
        linkLabel: "Register as host",
        internal: false,
      },
      {
        title: "Fund Shabbos Meals",
        detail: "Organizations like Friends of the IDF (FIDF) and Lev Echad coordinate sponsored Shabbos meals on bases.",
        link: "https://www.fidf.org",
        linkLabel: "fidf.org",
        internal: false,
      },
    ],
  },
  {
    id: "laundry",
    title: "Laundry",
    color: "border-l-[#2d6a4f]",
    badgeColor: "bg-[#2d6a4f] text-white",
    forSoldier: true,
    forDiaspora: true,
    description: "Practical laundry solutions for soldiers in the field and on base.",
    soldierContent: [
      {
        title: "Reut Miluim Laundry Network",
        detail: "Volunteers across Israel accept laundry from chayalim, wash it, and return it. WhatsApp-based coordination.",
        link: "https://www.reutmiluim.org.il",
        linkLabel: "reutmiluim.org.il",
        internal: false,
      },
      {
        title: "Kvia Tzva'it (Base Facilities)",
        detail: "Most bases have laundry facilities. Ask your unit commander about access schedule — many soldiers don't know they exist.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Local chessed networks",
        detail: "WhatsApp groups in cities near bases (Be'er Sheva, Netivot, Ofakim) coordinate laundry volunteers. Ask your Rav Tzva'i for the right number.",
        link: null,
        linkLabel: null,
        internal: false,
      },
    ],
    diasporaContent: [
      {
        title: "Sponsor Laundry Services",
        detail: "Lev Echad and One Family Fund accept donations specifically for soldier practical needs including laundry.",
        link: "https://www.onefamilyfund.org",
        linkLabel: "onefamilyfund.org",
        internal: false,
      },
      {
        title: "If you're visiting Israel",
        detail: "Reach out to Reut Miluim before your trip — you can volunteer as a laundry host for a few days.",
        link: "https://www.reutmiluim.org.il",
        linkLabel: "Volunteer",
        internal: false,
      },
    ],
  },
  {
    id: "care-packages",
    title: "Care Packages",
    color: "border-l-[#c9a84c]",
    badgeColor: "bg-[#c9a84c] text-[#1a1a1a]",
    forSoldier: true,
    forDiaspora: true,
    description: "Getting essential items and treats to soldiers on the front and on base.",
    soldierContent: [
      {
        title: "IsraelGives — Soldier Wishlists",
        detail: "Soldiers and units can post wishlists of needed items. Donors worldwide fulfill them directly.",
        link: "https://www.israelgives.org",
        linkLabel: "israelgives.org",
        internal: false,
      },
      {
        title: "Post your unit's needs",
        detail: "Many units have WhatsApp groups with diaspora liaisons. If your unit needs something specific, post it — the response is usually overwhelming.",
        link: null,
        linkLabel: null,
        internal: false,
      },
    ],
    diasporaContent: [
      {
        title: "FIDF Care Packages",
        detail: "Friends of the IDF ships care packages directly to units. You can specify a unit or donate to the general pool.",
        link: "https://www.fidf.org/care-packages",
        linkLabel: "fidf.org/care-packages",
        internal: false,
      },
      {
        title: "Lev Echad",
        detail: "Israeli organization with boots on the ground — care packages, equipment, and morale items delivered directly to front-line units.",
        link: "https://www.levechad.org",
        linkLabel: "levechad.org",
        internal: false,
      },
      {
        title: "IsraelGives Wishlists",
        detail: "Browse specific unit wishlists and fulfill items directly. Highly transparent — you see exactly where your money goes.",
        link: "https://www.israelgives.org",
        linkLabel: "israelgives.org",
        internal: false,
      },
    ],
  },
  {
    id: "emotional",
    title: "Emotional Support",
    color: "border-l-[#4a7c59]",
    badgeColor: "bg-[#4a7c59] text-white",
    forSoldier: true,
    forDiaspora: true,
    description: "Mental health, peer support, and human connection for chayalim.",
    soldierContent: [
      {
        title: "ERAN — Emotional First Aid (1201)",
        detail: "Free, confidential emotional support hotline available 24/7 in Hebrew, Arabic, Russian, and English. Call 1201.",
        link: "https://www.eran.org.il",
        linkLabel: "eran.org.il",
        internal: false,
      },
      {
        title: "Natal — Israel Trauma Center",
        detail: "Specializes in trauma and PTSD support for veterans and active soldiers. Free services.",
        link: "https://www.natal.org.il",
        linkLabel: "natal.org.il",
        internal: false,
      },
      {
        title: "Chavrusa with a Jew Worldwide",
        detail: "Our chavrusa program pairs you with a Jewish person anywhere in the world — not therapy, just connection, Torah, and someone who cares.",
        link: "/chavrusa/chayalim",
        linkLabel: "Sign up for a chavrusa",
        internal: true,
      },
      {
        title: "Talk to your Rav Tzva'i",
        detail: "Your unit's army rabbi is trained for exactly this. There is no stigma in reaching out — it's their whole job.",
        link: null,
        linkLabel: null,
        internal: false,
      },
    ],
    diasporaContent: [
      {
        title: "One Family Fund",
        detail: "Provides ongoing emotional and psychological support to bereaved families and wounded soldiers.",
        link: "https://www.onefamilyfund.org",
        linkLabel: "onefamilyfund.org",
        internal: false,
      },
      {
        title: "Be a Chavrusa",
        detail: "The single most personal thing a diaspora Jew can do — a weekly chavrusa gives a soldier a real human connection outside the army.",
        link: "/chavrusa",
        linkLabel: "Sign up as a chavrusa partner",
        internal: true,
      },
    ],
  },
  {
    id: "halacha",
    title: "Halacha for Soldiers",
    color: "border-l-[#8b5e3c]",
    badgeColor: "bg-[#8b5e3c] text-white",
    forSoldier: true,
    forDiaspora: false,
    description: "Halachic guidance specific to military service — Shabbos, tefilla, kashrut, and more.",
    soldierContent: [
      {
        title: "Pikuach Nefesh & Shabbos",
        detail: "A soldier's primary obligation is pikuach nefesh. Nearly all activities required for military duty override Shabbos. Consult your Rav Tzva'i for your specific unit's psak.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Tefilla in the Field",
        detail: "Soldiers may daven while moving if stopping is dangerous. Kri'at Shema takes priority over Shemoneh Esrei when time is short. Details: Rav Aviner's responsa.",
        link: "https://www.ravaviner.com",
        linkLabel: "ravaviner.com",
        internal: false,
      },
      {
        title: "Kashrut on Base",
        detail: "IDF bases are generally under Rabbanut Tzva'it hashgacha. Field rations (manot krav) are certified kosher. When in doubt, ask your Rav Tzva'i.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Tzitzit & Kippah",
        detail: "Soldiers are permitted and encouraged to wear tzitzit under uniform. Kippah srugah or small kippah is standard. Halacha does not require removal during operations.",
        link: null,
        linkLabel: null,
        internal: false,
      },
      {
        title: "Halacha Bivrit (IDF Rabbinate App)",
        detail: "Official IDF Rabbinate halacha app with psak for common soldier questions. Available on iOS and Android.",
        link: "https://www.idf.il/rabbanut",
        linkLabel: "IDF Rabbinate",
        internal: false,
      },
      {
        title: "Ask Rav Aviner Directly",
        detail: "Rav Shlomo Aviner answers halacha questions by SMS/WhatsApp. Widely used by chayalim.",
        link: "https://www.ravaviner.com",
        linkLabel: "ravaviner.com",
        internal: false,
      },
    ],
    diasporaContent: [],
  },
];

type Audience = "soldier" | "diaspora";

export default function ChayalimResources() {
  const [audience, setAudience] = useState<Audience>("soldier");
  const [openCategory, setOpenCategory] = useState<string | null>("shabbos");

  const visibleCategories = CATEGORIES.filter((c) =>
    audience === "soldier" ? c.forSoldier : c.forDiaspora
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-[#1a4731] text-white">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-[#c9a84c] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Support & Resources
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold leading-tight mb-4">
            Chayalim Resources
          </h1>
          <p className="text-[#a8c5a0] text-base leading-relaxed max-w-2xl font-sans">
            Practical help for soldiers and for the Jews around the world who want to support them —
            from Shabbos meals to emotional wellbeing to halacha in the field.
          </p>
        </div>
      </div>

      <div className="bg-white border-b border-border sticky top-16 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex gap-3">
          <button
            data-testid="toggle-soldier"
            onClick={() => setAudience("soldier")}
            className={`flex-1 md:flex-none px-6 py-2.5 rounded-lg text-sm font-semibold transition-all border ${
              audience === "soldier"
                ? "bg-[#1a4731] text-white border-[#1a4731]"
                : "bg-white text-muted-foreground border-border hover:border-[#1a4731]"
            }`}
          >
            I'm a Chayal
          </button>
          <button
            data-testid="toggle-diaspora"
            onClick={() => setAudience("diaspora")}
            className={`flex-1 md:flex-none px-6 py-2.5 rounded-lg text-sm font-semibold transition-all border ${
              audience === "diaspora"
                ? "bg-[#1a4731] text-white border-[#1a4731]"
                : "bg-white text-muted-foreground border-border hover:border-[#1a4731]"
            }`}
          >
            I Want to Help
          </button>
        </div>
      </div>

      <div className="bg-[#f0f7f0] border-b border-[#c8dfc8]">
        <div className="max-w-4xl mx-auto px-6 py-4">
          {audience === "soldier" ? (
            <p className="text-sm text-[#1a4731] font-sans">
              <strong>For chayalim:</strong> Real resources, real contacts, real help. You've given everything — here's what's available to you.
            </p>
          ) : (
            <p className="text-sm text-[#1a4731] font-sans">
              <strong>For diaspora Jews:</strong> You don't have to feel helpless. Here's how to make a real, tangible difference.
            </p>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-4">
        {visibleCategories.map((cat) => {
          const isOpen = openCategory === cat.id;
          const content = audience === "soldier" ? cat.soldierContent : cat.diasporaContent;

          return (
            <div
              key={cat.id}
              data-testid={`category-${cat.id}`}
              className={`bg-white rounded-xl border border-border border-l-4 ${cat.color} shadow-sm overflow-hidden`}
            >
              <button
                data-testid={`toggle-${cat.id}`}
                onClick={() => setOpenCategory(isOpen ? null : cat.id)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-accent/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-serif text-xl text-foreground">{cat.title}</h3>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cat.badgeColor}`}>
                        {content.length} resource{content.length !== 1 ? "s" : ""}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground font-sans mt-0.5">{cat.description}</p>
                  </div>
                </div>
                <span className="text-muted-foreground text-lg shrink-0">
                  {isOpen ? "▲" : "▼"}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-border divide-y divide-border">
                  {content.map((item, i) => (
                    <div key={i} className="px-6 py-5">
                      <h4 className="font-semibold text-foreground text-sm mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-2">
                        {item.detail}
                      </p>
                      {item.link && (
                        item.internal ? (
                          <a
                            href={item.link}
                            data-testid={`internal-link-${i}`}
                            className="inline-block text-sm font-medium text-white bg-[#1a4731] px-4 py-1.5 rounded-lg hover:bg-[#2d6a4f] transition-colors"
                          >
                            {item.linkLabel}
                          </a>
                        ) : (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid={`external-link-${i}`}
                            className="text-sm font-medium text-[#1a4731] underline underline-offset-2 hover:text-[#c9a84c] transition-colors"
                          >
                            {item.linkLabel} ↗
                          </a>
                        )
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <div className="bg-[#1a4731] rounded-xl p-6 text-white">
          <h4 className="font-serif text-lg mb-3 text-[#c9a84c]">Emergency Contacts</h4>
          <div className="grid md:grid-cols-3 gap-4 font-sans text-sm">
            <div>
              <p className="font-semibold text-white">ERAN Hotline</p>
              <p className="text-[#a8c5a0]">Emotional first aid, 24/7</p>
              <p className="text-[#c9a84c] font-bold text-lg">1201</p>
            </div>
            <div>
              <p className="font-semibold text-white">Natal Trauma Center</p>
              <p className="text-[#a8c5a0]">PTSD & trauma support</p>
              <a href="https://www.natal.org.il" target="_blank" rel="noopener noreferrer"
                className="text-[#c9a84c] underline">natal.org.il</a>
            </div>
            <div>
              <p className="font-semibold text-white">IDF Rabbinate</p>
              <p className="text-[#a8c5a0]">Halacha & spiritual support</p>
              <a href="https://www.idf.il/rabbanut" target="_blank" rel="noopener noreferrer"
                className="text-[#c9a84c] underline">idf.il/rabbanut</a>
            </div>
          </div>
        </div>

        <div className="bg-[#f5f0e8] border border-[#e8e0d0] rounded-xl p-6 text-center">
          <h4 className="font-serif text-lg text-[#1a4731] mb-2">Know a resource we're missing?</h4>
          <p className="text-sm text-muted-foreground font-sans mb-4">
            This page is built for chayalim by people who care. If you know of an organization,
            hotline, or practical resource that belongs here, tell us.
          </p>
          <a
            href="mailto:mordechaicukie@gmail.com?subject=Chayalim Resources — Suggestion"
            data-testid="link-suggest-resource"
            className="inline-block bg-[#1a4731] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-[#2d6a4f] transition-colors"
          >
            Suggest a Resource
          </a>
        </div>
      </div>
    </div>
  );
}
