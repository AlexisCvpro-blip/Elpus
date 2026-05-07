import React from "react";

const brand = {
  name: "Elpus",
  tagline: "Création & optimisation de CV premium",
  email: "Alexis.CVPRO@gmail.com",
  facebook:
    "https://www.facebook.com/profile.php?viewas=&id=61574415281375&show_switched_toast=false&show_switched_tooltip=false&is_tour_dismissed=false&is_tour_completed=false&show_podcast_settings=false&show_community_review_changes=false&should_open_composer=false&badge_type=NEW_MEMBER&show_community_rollback_toast=false&show_community_rollback=false&show_follower_visibility_disclosure=false&bypass_exit_warning=true",
};

const services = [
  {
    icon: "✦",
    title: "Création complète",
    text: "Un CV moderne réalisé à partir de vos informations, pensé pour être clair, professionnel et agréable à lire.",
  },
  {
    icon: "◆",
    title: "Refonte de CV",
    text: "Amélioration de votre CV actuel : structure, design, mise en valeur des expériences et formulation plus impactante.",
  },
  {
    icon: "✉",
    title: "Accompagnement personnalisé",
    text: "Conseils pour adapter votre CV au poste visé, rassurer le recruteur et présenter votre parcours avec confiance.",
  },
];

const highlights = [
  "Réponse rapide",
  "CV clair et moderne",
  "Accompagnement humain",
  "Fichier prêt à envoyer",
];

const benefits = [
  { value: "01", title: "Design soigné", text: "Une présentation moderne, claire et professionnelle." },
  { value: "02", title: "Texte optimisé", text: "Des phrases plus simples, rassurantes et efficaces." },
  { value: "03", title: "Tous profils", text: "Stage, alternance, emploi, reconversion ou premier CV." },
  { value: "04", title: "Prêt à envoyer", text: "Un fichier propre pour candidater plus facilement." },
];

const companyProcess = [
  {
    title: "Analyse du profil",
    text: "Chaque demande est étudiée individuellement afin de comprendre le parcours, les expériences et le type de poste recherché.",
  },
  {
    title: "Création personnalisée",
    text: "Le CV est restructuré avec une mise en page moderne, une meilleure lisibilité et des formulations plus professionnelles.",
  },
  {
    title: "Échanges & modifications",
    text: "Des ajustements peuvent être réalisés afin que le résultat final corresponde réellement aux attentes du client.",
  },
  {
    title: "Livraison finale",
    text: "Le CV est envoyé en format PDF prêt à être utilisé pour les candidatures, stages, alternances ou recherches d’emploi.",
  },
];

const steps = [
  "Vous envoyez votre CV actuel ou vos informations.",
  "J’analyse votre profil et le type de poste recherché.",
  "Je crée une version claire, moderne et professionnelle.",
  "Vous recevez votre CV final prêt à envoyer aux recruteurs.",
];

const profiles = [
  "Étudiants",
  "Stages",
  "Alternance",
  "Recherche d’emploi",
  "Reconversion professionnelle",
  "Tous secteurs d’activité",
];

const faq = [
  {
    question: "Je n’ai pas encore de CV, est-ce possible ?",
    answer:
      "Oui. Vous pouvez simplement envoyer vos informations, expériences, diplômes et le poste recherché. Le CV peut être créé à partir de zéro.",
  },
  {
    question: "Puis-je demander des modifications ?",
    answer:
      "Oui. L’objectif est que le résultat vous convienne et que le CV soit clair, professionnel et adapté à votre candidature.",
  },
  {
    question: "Quels fichiers puis-je envoyer ?",
    answer:
      "Vous pouvez joindre un CV en PDF, DOC ou DOCX directement dans le formulaire de contact.",
  },
];

const testimonials = [
  {
    quote:
      "Exemple de témoignage : CV beaucoup plus propre et professionnel. J’ai pu postuler avec plus de confiance.",
    name: "Exemple client — Étudiant",
  },
  {
    quote:
      "Exemple de témoignage : Très bonne aide pour reformuler mes expériences et mettre en valeur mon profil.",
    name: "Exemple client — Reconversion",
  },
  {
    quote:
      "Exemple de témoignage : Le CV est beaucoup plus moderne et rassurant visuellement.",
    name: "Exemple client — Alternance",
  },
];

const cvGallery = [
  {
    title: "CV Débutant",
    level: "Étudiant / premier emploi",
    category: "Simple & rassurant",
    color: "from-slate-900 to-slate-700",
    person: "Lucas Bernard",
    role: "Étudiant en alternance",
    initials: "LB",
    accent: "bg-slate-950",
    side: "bg-slate-950",
    skills: ["Canva", "Réseaux sociaux", "Créativité"],
    sections: ["Objectif", "Formation", "Langues"],
    complexity: "light",
  },
  {
    title: "CV Professionnel",
    level: "Intermédiaire",
    category: "Profil expérimenté",
    color: "from-blue-900 to-blue-700",
    person: "Emma Laurent",
    role: "Chargée d’accueil",
    initials: "EL",
    accent: "bg-blue-900",
    side: "bg-blue-950",
    skills: ["Accueil", "Rigueur", "Communication"],
    sections: ["À propos", "Expériences", "Formation", "Compétences"],
    complexity: "medium",
  },
  {
    title: "CV Confirmé",
    level: "Confirmé / premium",
    category: "Management & expertise",
    color: "from-amber-700 to-orange-500",
    person: "Thomas Martin",
    role: "Responsable commercial",
    initials: "TM",
    accent: "bg-amber-600",
    side: "bg-amber-700",
    skills: ["Management", "Stratégie", "Développement"],
    sections: ["Profil", "Expériences", "Résultats", "Compétences", "Références"],
    complexity: "high",
  },
];

const pricing = [
  {
    color: "border-green-500",
    badge: "🟢",
    title: "Pack Essentiel",
    price: "9€",
    features: ["Correction du CV", "Mise en page plus propre", "Amélioration de la lisibilité"],
  },
  {
    color: "border-blue-500",
    badge: "🔵",
    title: "Pack Professionnel",
    price: "19€",
    popular: true,
    features: [
      "Refonte complète du CV",
      "Design moderne et professionnel",
      "Valorisation des compétences et expériences",
      "CV optimisé pour les recruteurs",
    ],
  },
  {
    color: "border-purple-500",
    badge: "🟣",
    title: "Pack Premium",
    price: "29€",
    features: [
      "CV complet premium",
      "Optimisation avancée du profil",
      "Conseils candidature",
      "Accompagnement personnalisé jusqu’à l’obtention d’un entretien",
      "Modifications supplémentaires possibles",
    ],
  },
];

function runSelfTests() {
  console.assert(Array.isArray(services), "services doit être un tableau.");
  console.assert(services.length === 3, "Le site doit afficher 3 services.");
  console.assert(benefits.length === 4, "Le site doit afficher 4 avantages.");
  console.assert(steps.length === 4, "Le site doit afficher 4 étapes.");
  console.assert(profiles.includes("Stages"), "Le site doit mentionner les stages.");
  console.assert(profiles.includes("Alternance"), "Le site doit mentionner l’alternance.");
  console.assert(
    services.every((service) => service.title && service.text && service.icon),
    "Chaque service doit contenir une icône, un titre et un texte."
  );
  console.assert(brand.email.includes("@"), "L’email de contact doit être valide.");
  console.assert(testimonials.length >= 2, "Le site doit afficher au moins 2 témoignages.");
  console.assert(pricing.length === 3, "Le site doit afficher 3 packs tarifaires.");
  console.assert(!("phone" in brand), "Le site ne doit pas afficher de bouton WhatsApp sans numéro.");
  console.assert(pricing.some((pack) => pack.popular), "Un pack doit être mis en avant.");
  console.assert(cvGallery.length >= 3, "La galerie doit contenir au moins 3 exemples de CV.");
  console.assert(highlights.length === 4, "Le site doit afficher 4 points forts.");
  console.assert(faq.length >= 3, "Le site doit afficher une FAQ.");
  console.assert(companyProcess.length === 4, "Le fonctionnement doit contenir 4 étapes.");
}

runSelfTests();

function CVPreview({ cv }) {
  return (
    <div className={`relative h-[460px] overflow-hidden bg-gradient-to-br ${cv.color} p-5`}>
      <div className="absolute left-6 top-6 h-28 w-28 rounded-full bg-white/10 blur-xl" />
      <div className="absolute bottom-6 right-6 h-36 w-36 rounded-full bg-black/10 blur-2xl" />
      <div className="relative z-10 flex h-full overflow-hidden rounded-[1.5rem] bg-white shadow-2xl">
        <aside className={`${cv.side} w-[35%] p-4 text-white`}>
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-lg font-black text-slate-950">
            {cv.initials}
          </div>
          <h4 className="text-sm font-black leading-tight">{cv.person}</h4>
          <p className="mt-1 text-[10px] leading-tight text-white/70">{cv.role}</p>
          <div className="my-5 h-px bg-white/20" />
          <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white/60">Contact</p>
          <div className="space-y-2 text-[9px] text-white/75">
            <p>📍 Ville</p>
            <p>✉ email@mail.fr</p>
            <p>📞 06 00 00 00 00</p>
          </div>
          <div className="my-5 h-px bg-white/20" />
          <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white/60">Compétences</p>
          <div className="space-y-2">
            {cv.skills.map((skill) => (
              <div key={skill}>
                <p className="mb-1 text-[9px] text-white/75">{skill}</p>
                <div className="h-1.5 rounded bg-white/20">
                  <div className="h-1.5 w-4/5 rounded bg-white" />
                </div>
              </div>
            ))}
          </div>
        </aside>
        <main className="flex-1 p-5">
          <div className="mb-5 border-b border-slate-100 pb-4">
            <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">Curriculum Vitae</p>
            <h4 className="text-xl font-black leading-none text-slate-950">{cv.person}</h4>
            <p className="mt-1 text-xs font-semibold text-slate-500">{cv.role}</p>
          </div>
          {cv.sections.map((section, index) => (
            <div key={section} className="mb-5">
              <div className="mb-2 flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${cv.accent}`} />
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-800">{section}</p>
              </div>
              <div className="space-y-2">
                <div className="h-2 rounded bg-slate-200" />
                <div className="h-2 w-11/12 rounded bg-slate-100" />
                {index !== 0 && <div className="h-2 w-4/5 rounded bg-slate-100" />}
                {cv.complexity === "medium" && index > 1 && <div className="h-2 w-3/4 rounded bg-slate-100" />}
                {cv.complexity === "high" && index > 1 && (
                  <>
                    <div className="h-2 w-3/4 rounded bg-slate-100" />
                    <div className="h-2 w-2/3 rounded bg-slate-50" />
                  </>
                )}
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}

export default function CVServiceWebsite() {
  return (
    <div className="min-h-screen bg-[#f7f3ec] text-slate-950">
      <header className="sticky top-0 z-50 border-b border-amber-900/10 bg-[#f7f3ec]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#top" className="group">
            <div className="text-xl font-black tracking-tight text-slate-950">{brand.name}</div>
            <div className="text-xs uppercase tracking-[0.28em] text-amber-700">CV Premium</div>
          </a>
          <nav className="hidden items-center gap-3 rounded-full border border-amber-900/10 bg-white/80 px-3 py-2 shadow-lg shadow-slate-900/5 backdrop-blur md:flex">
            {["Services", "Méthode", "Tarifs", "Avis"].map((item) => (
              <a
                key={item}
                href={item === "Méthode" ? "#process" : `#${item.toLowerCase()}`}
                className="rounded-full px-5 py-2 text-sm font-bold text-slate-700 transition hover:bg-amber-700 hover:text-white"
              >
                {item}
              </a>
            ))}
          </nav>
          <a href="#contact" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-amber-800">
            Demander mon CV
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="absolute left-8 top-28 hidden h-24 w-24 rounded-full border border-amber-700/20 md:block" />
          <div className="absolute bottom-14 right-10 hidden h-40 w-40 rounded-full bg-slate-950/5 blur-2xl md:block" />
          <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-amber-300/20 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-[1.05fr_0.95fr] md:py-28">
            <div className="relative z-10">
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-amber-700/20 bg-white/70 px-5 py-3 text-sm font-semibold text-amber-800 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-amber-600" />
                {brand.tagline}
              </div>
              <h1 className="mb-7 max-w-3xl text-5xl font-black leading-[0.95] tracking-tight text-slate-950 md:text-7xl">
                Un CV élégant qui inspire confiance dès les premières secondes.
              </h1>
              <p className="mb-9 max-w-2xl text-lg leading-8 text-slate-700 md:text-xl">
                Je vous aide à transformer votre parcours en un CV clair, moderne et professionnel, adapté aux recruteurs et au poste que vous visez.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a href="#contact" className="rounded-2xl bg-slate-950 px-8 py-4 text-center font-bold text-white shadow-xl shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-amber-800">
                  Être accompagné maintenant
                </a>
                <a href="#services" className="rounded-2xl border border-slate-300 bg-white/70 px-8 py-4 text-center font-bold text-slate-950 transition hover:-translate-y-0.5 hover:border-amber-700 hover:text-amber-800">
                  Voir l’accompagnement
                </a>
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 text-center">
                {[
                  ["PDF", "prêt à envoyer"],
                  ["100%", "personnalisé"],
                  ["Tous", "profils"],
                ].map(([top, bottom]) => (
                  <div key={top} className="rounded-2xl bg-white/70 p-4 shadow-sm">
                    <div className="text-2xl font-black text-slate-950">{top}</div>
                    <div className="text-xs text-slate-500">{bottom}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10">
              <div className="absolute -left-6 top-10 z-20 hidden rounded-2xl bg-white px-5 py-4 shadow-xl shadow-slate-900/10 md:block">
                <div className="text-sm font-black text-slate-950">+ de clarté</div>
                <div className="text-xs text-slate-500">profil mieux valorisé</div>
              </div>
              <div className="absolute -bottom-6 right-8 z-20 hidden rounded-2xl bg-amber-400 px-5 py-4 shadow-xl shadow-amber-900/20 md:block">
                <div className="text-sm font-black text-slate-950">Prêt à postuler</div>
                <div className="text-xs text-slate-800">PDF professionnel</div>
              </div>
              <div className="rounded-[2rem] border border-white/70 bg-white p-5 shadow-2xl shadow-slate-900/10">
                <CVPreview cv={cvGallery[1]} />
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-amber-900/10 bg-slate-950 py-5 text-white">
          <div className="mx-auto grid max-w-7xl gap-4 px-6 text-center sm:grid-cols-2 md:grid-cols-4">
            {highlights.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-bold text-amber-100">
                ✦ {item}
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto mb-16 max-w-3xl text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-amber-700">Services</p>
              <h2 className="mb-5 text-4xl font-black tracking-tight md:text-5xl">Un accompagnement sérieux, humain et rassurant</h2>
              <p className="text-lg leading-8 text-slate-600">Le but n’est pas seulement de faire joli : le CV doit être clair, crédible et adapté à votre objectif professionnel.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {services.map((item) => (
                <article key={item.title} className="group rounded-[2rem] border border-slate-200 bg-[#fbfaf7] p-8 shadow-sm transition hover:-translate-y-1 hover:border-amber-600/40 hover:shadow-2xl hover:shadow-slate-900/10">
                  <div className="mb-7 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-2xl text-amber-300 transition group-hover:bg-amber-700 group-hover:text-white">{item.icon}</div>
                  <h3 className="mb-4 text-2xl font-black">{item.title}</h3>
                  <p className="leading-7 text-slate-600">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f3eee6] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto mb-16 max-w-3xl text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-amber-700">Exemples</p>
              <h2 className="mb-5 text-4xl font-black tracking-tight md:text-5xl">Aperçu des CV réalisés</h2>
              <p className="text-lg leading-8 text-slate-600">Des modèles différents selon le niveau du profil : débutant, professionnel ou confirmé.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {cvGallery.map((cv) => (
                <div key={cv.title} className="group overflow-hidden rounded-[2rem] border border-white/60 bg-white shadow-xl shadow-slate-900/10 transition hover:-translate-y-1 hover:shadow-2xl">
                  <CVPreview cv={cv} />
                  <div className="p-6">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div className="text-sm font-bold uppercase tracking-[0.22em] text-amber-700">{cv.category}</div>
                      <div className="rounded-full bg-slate-950 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">{cv.level}</div>
                    </div>
                    <h3 className="text-2xl font-black text-slate-950">{cv.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-28">
          <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-amber-300/10 blur-3xl" />
          <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-slate-900/5 blur-3xl" />
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto mb-16 max-w-3xl text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-amber-700">Pourquoi Elpus</p>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Un service pensé pour rassurer et valoriser votre profil</h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
              {benefits.map((item) => (
                <div key={item.title} className="group relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-xl shadow-slate-900/5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-900/10">
                  <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-amber-300/20 blur-2xl transition group-hover:scale-125" />
                  <div className="relative z-10">
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-xl font-black text-white shadow-lg shadow-slate-900/20">{item.value}</div>
                      <div className="ml-4 h-px flex-1 bg-gradient-to-r from-amber-500/40 to-transparent" />
                    </div>
                    <h3 className="mb-4 text-2xl font-black tracking-tight text-slate-950">{item.title}</h3>
                    <p className="leading-7 text-slate-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto mb-16 max-w-3xl text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-amber-700">Fonctionnement</p>
              <h2 className="mb-5 text-4xl font-black tracking-tight md:text-5xl">Comment fonctionne Elpus ?</h2>
              <p className="text-lg leading-8 text-slate-600">L’objectif est d’offrir un accompagnement simple, sérieux et rassurant pour permettre à chacun d’obtenir un CV professionnel sans difficulté.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
              {companyProcess.map((item, index) => (
                <div key={item.title} className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-[#fbfaf7] p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10">
                  <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-amber-300/20 blur-2xl" />
                  <div className="relative z-10">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-xl font-black text-white shadow-lg shadow-slate-900/20">0{index + 1}</div>
                    <h3 className="mb-4 text-2xl font-black text-slate-950">{item.title}</h3>
                    <p className="leading-7 text-slate-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="bg-slate-950 py-24 text-white">
          <div className="mx-auto grid max-w-7xl items-start gap-14 px-6 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-amber-300">Méthode</p>
              <h2 className="mb-6 text-4xl font-black tracking-tight md:text-5xl">Simple, rapide et sans stress</h2>
              <p className="text-lg leading-8 text-slate-300">Vous n’avez pas besoin de savoir quoi écrire parfaitement. Je vous guide, je reformule et je structure les informations pour obtenir un résultat professionnel.</p>
            </div>
            <div className="space-y-5">
              {steps.map((step, index) => (
                <div key={step} className="flex gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-400 font-black text-slate-950">{index + 1}</div>
                  <p className="pt-2 text-slate-200">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="tarifs" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-amber-700">Tarifs</p>
              <h2 className="mb-5 text-4xl font-black tracking-tight md:text-5xl">Des offres simples et accessibles</h2>
              <p className="text-lg leading-8 text-slate-600">Choisissez la formule adaptée à votre besoin et à votre niveau d’accompagnement.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {pricing.map((pack) => (
                <div key={pack.title} className={`relative rounded-[2rem] border-2 ${pack.color} bg-[#fbfaf7] p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10`}>
                  {pack.popular && <div className="absolute -top-3 right-6 rounded-full bg-blue-600 px-4 py-1 text-xs font-bold text-white shadow-lg">⭐ Le plus choisi</div>}
                  <div className="mb-5 text-3xl">{pack.badge}</div>
                  <h3 className="mb-2 text-2xl font-black">{pack.title}</h3>
                  <div className="mb-6 text-5xl font-black text-slate-950">{pack.price}</div>
                  <ul className="space-y-3 text-slate-700">
                    {pack.features.map((feature) => (
                      <li key={feature} className="flex gap-3 leading-6">
                        <span className="font-bold text-amber-700">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f3eee6] py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-8 shadow-sm">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-amber-700">Profils</p>
              <h2 className="mb-6 text-3xl font-black">Pour qui ?</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {profiles.map((profile) => (
                  <div key={profile} className="rounded-2xl bg-[#f7f3ec] px-4 py-3 font-semibold text-slate-700 shadow-sm">✓ {profile}</div>
                ))}
              </div>
            </div>
            <div id="avis" className="rounded-[2rem] bg-slate-950 p-8 text-white">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-amber-300">Confiance</p>
              <h2 className="mb-6 text-3xl font-black">Ce que l’accompagnement apporte</h2>
              <div className="space-y-4">
                {testimonials.map((testimonial) => (
                  <blockquote key={testimonial.quote} className="rounded-3xl border border-white/10 bg-white/[0.05] p-5">
                    <p className="mb-3 leading-7 text-slate-200">“{testimonial.quote}”</p>
                    <footer className="text-sm font-semibold text-amber-300">— {testimonial.name}</footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f3eee6] py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-14 text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-amber-700">Questions fréquentes</p>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Pour rassurer avant de passer à l’action</h2>
            </div>
            <div className="space-y-4">
              {faq.map((item) => (
                <div key={item.question} className="rounded-[1.5rem] border border-white/70 bg-white p-6 shadow-sm">
                  <h3 className="mb-2 text-xl font-black text-slate-950">{item.question}</h3>
                  <p className="leading-7 text-slate-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-5xl px-6 py-24 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-amber-700">Contact</p>
          <h2 className="mb-5 text-4xl font-black tracking-tight md:text-5xl">Prêt à améliorer votre CV ?</h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-8 text-slate-600">Envoyez-moi votre CV actuel, le poste recherché et vos informations. Je vous répondrai rapidement pour voir comment je peux vous aider.</p>
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-900/10">
            <form action={`https://formsubmit.co/${brand.email}`} method="POST" encType="multipart/form-data" className="mx-auto max-w-3xl text-left">
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_subject" value="Nouvelle demande client - Elpus" />
              <input type="hidden" name="_template" value="table" />
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">Nom</label>
                  <input type="text" name="Nom" required className="w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 outline-none transition focus:border-amber-700" placeholder="Votre nom" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">Email</label>
                  <input type="email" name="Email" required className="w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 outline-none transition focus:border-amber-700" placeholder="Votre adresse mail" />
                </div>
              </div>
              <div className="mt-5">
                <label className="mb-2 block text-sm font-bold text-slate-700">Sujet</label>
                <input type="text" name="Sujet" required className="w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 outline-none transition focus:border-amber-700" placeholder="Exemple : Demande de CV professionnel" />
              </div>
              <div className="mt-5">
                <label className="mb-2 block text-sm font-bold text-slate-700">Ajouter votre CV</label>
                <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-[#f8f5ef] p-6 transition hover:border-amber-700">
                  <input type="file" name="CV" accept=".pdf,.doc,.docx" className="block w-full cursor-pointer text-sm text-slate-700 file:mr-4 file:rounded-xl file:border-0 file:bg-slate-950 file:px-5 file:py-3 file:font-bold file:text-white hover:file:bg-amber-800" />
                  <p className="mt-3 text-sm text-slate-500">Formats acceptés : PDF, DOC, DOCX</p>
                </div>
              </div>
              <div className="mt-5">
                <label className="mb-2 block text-sm font-bold text-slate-700">Message</label>
                <textarea name="Message" required rows={6} className="w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 outline-none transition focus:border-amber-700" placeholder="Expliquez votre besoin, le poste recherché, vos expériences ou votre demande." />
              </div>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <button type="submit" className="rounded-2xl bg-slate-950 px-8 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-amber-800">Envoyer la demande</button>
                <a href={brand.facebook} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-300 bg-white px-8 py-4 text-center font-bold text-slate-950 transition hover:-translate-y-0.5 hover:border-amber-700 hover:text-amber-800">Facebook</a>
              </div>
            </form>
            <p className="mt-6 text-center text-sm text-slate-500">Les demandes envoyées via ce formulaire arrivent directement sur : {brand.email}</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-amber-900/10 bg-[#f7f3ec] py-8 text-center text-sm text-slate-500">
        <p>© 2026 {brand.name} — Création et modification de CV professionnels</p>
      </footer>
    </div>
  );
}
