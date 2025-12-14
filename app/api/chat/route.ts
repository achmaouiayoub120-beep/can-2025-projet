export const maxDuration = 30

const CAN_2025_INFO = {
  event: {
    name: "Coupe d'Afrique des Nations 2025",
    host: "Maroc",
    dates: "21 décembre 2025 au 18 janvier 2026",
    teams: 24,
    stadiums: 6,
  },
  groups: {
    A: ["Maroc", "Mali", "Zambie", "Comores"],
    B: ["Égypte", "Afrique du Sud", "Angola", "Zimbabwe"],
    C: ["Nigeria", "Tunisie", "Ouganda", "Tanzanie"],
    D: ["Sénégal", "RD Congo", "Bénin", "Botswana"],
    E: ["Algérie", "Burkina Faso", "Guinée Équatoriale", "Soudan"],
    F: ["Côte d'Ivoire", "Cameroun", "Gabon", "Mozambique"],
  },
  stadiums: [
    { name: "Complexe Sportif Prince Moulay Abdellah", city: "Rabat", capacity: 65000 },
    { name: "Stade Mohammed V", city: "Casablanca", capacity: 45000 },
    { name: "Grand Stade de Marrakech", city: "Marrakech", capacity: 45000 },
    { name: "Grand Stade de Tanger", city: "Tanger", capacity: 65000 },
    { name: "Complexe Sportif de Fès", city: "Fès", capacity: 45000 },
    { name: "Grand Stade d'Agadir", city: "Agadir", capacity: 45000 },
  ],
  tickets: [
    { category: "Catégorie 3", price: "50 MAD", description: "Places standard" },
    { category: "Catégorie 2", price: "100 MAD", description: "Bonnes places" },
    { category: "Catégorie 1", price: "200 MAD", description: "Excellentes places" },
    { category: "VIP", price: "500 MAD", description: "Experience premium avec lounge" },
  ],
  volunteers: {
    total: 3000,
    missions: ["Accueil", "Sécurité", "Transport", "Média", "Médical", "Logistique"],
    benefits: ["Uniforme officiel", "Repas", "Certificat", "Accès aux matchs"],
  },
}

function getResponse(message: string): string {
  const msg = message
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")

  // Greetings
  if (msg.match(/^(salut|bonjour|hello|hi|salam|marhaba|coucou|hey)/)) {
    return "Marhaba! 🦁 Je suis Assad, le lion mascotte de la CAN Maroc 2025! Comment puis-je t'aider aujourd'hui? Tu veux en savoir plus sur les matchs, les billets, les équipes ou les stades?"
  }

  // Questions about Assad/mascot
  if (msg.match(/(qui es[- ]tu|mascotte|assad|lion|toi)/)) {
    return "Je suis Assad, le lion mascotte officielle de la CAN Maroc 2025! 🦁 Mon nom signifie 'lion' en arabe. Je suis fier de représenter l'Afrique et le Maroc pour cette grande fête du football!"
  }

  // Dates and general info
  if (msg.match(/(quand|date|debut|commence|fin|periode|duree)/)) {
    return `La CAN 2025 se déroule au Maroc du ${CAN_2025_INFO.event.dates}. C'est presque un mois de football africain incroyable! 🏆`
  }

  // Location/host
  if (msg.match(/(ou|lieu|pays|hote|maroc|localisation)/)) {
    return `La CAN 2025 se déroule au Maroc! 🇲🇦 Le royaume accueille ${CAN_2025_INFO.event.teams} équipes dans ${CAN_2025_INFO.event.stadiums} magnifiques stades à travers le pays.`
  }

  // Teams and groups
  if (msg.match(/(equipe|groupe|participant|qualifie|pays|nation)/)) {
    const groups = Object.entries(CAN_2025_INFO.groups)
      .map(([g, teams]) => `Groupe ${g}: ${teams.join(", ")}`)
      .join("\n")
    return `Voici les 24 équipes qualifiées réparties en 6 groupes:\n\n${groups}\n\nQuelle équipe supportes-tu? 🦁`
  }

  // Specific team mentions
  const teamSearch = msg.match(/(maroc|egypte|nigeria|senegal|algerie|cameroun|cote d.?ivoire|tunisie|mali|ghana)/i)
  if (teamSearch) {
    const team = teamSearch[1].charAt(0).toUpperCase() + teamSearch[1].slice(1)
    for (const [group, teams] of Object.entries(CAN_2025_INFO.groups)) {
      const found = teams.find((t) => t.toLowerCase().includes(teamSearch[1].toLowerCase()))
      if (found) {
        return `${found} est dans le Groupe ${group} avec ${teams.filter((t) => t !== found).join(", ")}. Que le meilleur gagne! 🏆`
      }
    }
  }

  // Stadiums
  if (msg.match(/(stade|stadium|terrain|infrastructure|capacite)/)) {
    const stadiumList = CAN_2025_INFO.stadiums
      .map((s) => `• ${s.name} (${s.city}) - ${s.capacity.toLocaleString()} places`)
      .join("\n")
    return `Voici les 6 stades de la CAN 2025:\n\n${stadiumList}\n\nTous sont prêts pour accueillir les supporters! 🏟️`
  }

  // Tickets
  if (msg.match(/(billet|ticket|prix|tarif|place|acheter|reservation|combien)/)) {
    const ticketList = CAN_2025_INFO.tickets.map((t) => `• ${t.category}: ${t.price} - ${t.description}`).join("\n")
    return `Voici les tarifs des billets:\n\n${ticketList}\n\nRéserve vite tes places sur notre page Billetterie! 🎫`
  }

  // Volunteers
  if (msg.match(/(benevole|volontaire|aider|participer|mission)/)) {
    return `Nous recrutons ${CAN_2025_INFO.volunteers.total}+ bénévoles! 🙌\n\nMissions: ${CAN_2025_INFO.volunteers.missions.join(", ")}\n\nAvantages: ${CAN_2025_INFO.volunteers.benefits.join(", ")}\n\nRejoins l'aventure sur notre page Bénévoles!`
  }

  // Match/schedule
  if (msg.match(/(match|calendrier|programme|jouer|rencontre|score)/)) {
    return "Le calendrier complet des matchs sera bientôt disponible! 📅 Le match d'ouverture aura lieu le 21 décembre 2025 avec le Maroc. Consulte notre page Matchs pour les dernières mises à jour!"
  }

  // Final
  if (msg.match(/(finale|final|champion|vainqueur|gagnant)/)) {
    return "La grande finale de la CAN 2025 aura lieu le 18 janvier 2026! 🏆 Qui soulèvera le trophée? Inshallah ce sera une finale mémorable!"
  }

  // Creator
  if (msg.match(/(createur|developpe|fait|ayoub|achmaoui|qui a cree)/)) {
    return "Ce site a été créé avec passion par Ayoub Achmaoui! 👨‍💻 Un grand merci à lui pour cette belle plateforme dédiée à la CAN Maroc 2025!"
  }

  // Help
  if (msg.match(/(aide|help|comment|quoi|info|information)/)) {
    return "Je peux t'aider avec:\n• 📅 Les dates et lieux de la CAN 2025\n• ⚽ Les équipes et groupes\n• 🏟️ Les stades\n• 🎫 Les billets et tarifs\n• 🙌 Le bénévolat\n\nPose-moi ta question!"
  }

  // Thanks
  if (msg.match(/(merci|thanks|shukran|choukran)/)) {
    return "Avec plaisir! 🦁 Shukran à toi! N'hésite pas si tu as d'autres questions sur la CAN Maroc 2025!"
  }

  // Goodbye
  if (msg.match(/(bye|au revoir|a bientot|ciao|salut$)/)) {
    return "À bientôt! 🦁 Maa salama! J'espère te voir dans les stades marocains pour célébrer le football africain! 🏆🇲🇦"
  }

  // Default response
  const defaultResponses = [
    "Marhaba! 🦁 Je suis Assad et je suis là pour t'aider! Tu peux me poser des questions sur les matchs, les billets, les équipes, les stades ou le bénévolat!",
    "Intéressant! 🦁 Pour mieux t'aider, dis-moi ce que tu veux savoir: équipes, stades, billets, dates ou bénévolat?",
    "Je suis Assad, ton guide pour la CAN 2025! 🦁 Demande-moi des infos sur les groupes, les stades, les tarifs ou comment devenir bénévole!",
  ]
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()
    const lastMessage = messages[messages.length - 1]?.content || ""

    const text = getResponse(lastMessage)

    return Response.json({ text })
  } catch (error) {
    console.error("Chat API error:", error)
    return Response.json({
      text: "Marhaba! 🦁 Je suis Assad! Pose-moi tes questions sur la CAN Maroc 2025: matchs, billets, équipes, stades ou bénévolat!",
    })
  }
}
