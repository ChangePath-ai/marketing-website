// All copy for the employer page (/employers), EN and DE.
// German copy always uses "du". Line breaks: "\n" (rendered with white-space: pre-line).
// Form field `name` keys are used by /api/subscribe: keep them.
const EMP_COPY = {
  en: {
    title: 'ChangePath – Evidence-based hiring for roles that need AI skills',
    navHow: 'How it works', navRoles: 'Roles', navPricing: 'Pricing', navTrust: 'Trust', navFaq: 'FAQ',
    navCta: 'Get started for free',

    heroLabel: 'Evidence-based hiring for roles that need AI skills',
    heroA: 'Understand how candidates ', heroB: 'think', heroC: '.',
    heroSub: 'ChangePath turns your job post into a case.\nCandidates solve it with an AI companion.\nYou see their AI fluency ratings & thinking score.',
    heroCta: 'Try for your open role', heroCta2: 'Get help scoping AI role',
    heroOffer: 'Founding member price: 50% off until 31 Dec 2026',

    cvLabel: 'CV.PDF',
    rpBadge: 'PROOF OF WORK', rpWho: 'Lena W. · AI Product Manager', rpWhere: 'BERLIN · EN/DE',
    rpLevel: 'AI Fluency: Advanced', rpScore: '8.9 / 10',
    rpCand: 'Candidate:', rpAI: 'AI:',
    rpMsg1: 'Before we compare tools: which process costs the team the most time today?', rpTag1: 'Framed the problem',
    rpMsg2: 'Here are five tools with savings of up to 60% …',
    rpMsg3: 'I can’t verify the 60%. Please cite a source or drop it.', rpTag3: 'Challenged the AI’s answer',
    rpScoreLabel: 'Thinking score',
    rpScores: [['Problem framing', '4 / 4'], ['Directing AI', '3 / 4'], ['Critical thinking', '4 / 4'], ['Communication', '3 / 4']],

    bandA: 'CVs became a low quality hiring signal.', bandB: 'Evidence-based hiring is the future.',
    bandSub: 'AI generated CVs means hundreds of applications and limited credibility.\nSuddenly a skills list, a badge or a certificate is a claim, but not always the reality.\nEvidence-based hiring shows what candidates can do and how they actually think.',
    stats: [
      ['2×', 'as many applications per hire in EMEA as in 2021.', 'Source: Ashby'],
      ['59%', 'of Germany’s 288 AI job titles sit outside software and IT occupations.', 'Source: Indeed Hiring Lab, Q1 2026'],
      ['~35%', 'less time per hire. We help you reduce the inbound noise and increase signal quality.', 'ChangePath estimate']
    ],

    howLabel: 'How it works', howTitle: 'Three steps to a shortlist you can trust',
    steps: [
      ['Link to your open role', 'Share your job post. We scope the case and scorecard with you, based on the analysis of 2.5M jobs database.'],
      ['Invite inbound applicants', 'Send each candidate in your pipeline an invite to ChangePath and they’ll get a unique link to solve the case.'],
      ['Review the results & decide', 'For every candidate you get: transcript, score, rationale and deliverable. Your team decides who moves on in the process.']
    ],

    rolesLabel: 'Roles', rolesTitle: 'Built for roles that require AI skills, outside of engineering',
    scopeTitle: 'Role not defined yet?',
    scopeBody: 'AI roles are hard to scope. We co-create the role with you, based on our analysis of 2.5M job posts in Germany: role profile, scenario and scorecard in one 30-minute session.',
    scopeCta: 'Scope the role with us', scopeRole: 'Not defined yet – help me scope it',

    cmpLabel: 'Comparison', cmpTitle: 'A case interview shows you a result.\nWe show the thinking behind it.',
    cmpCols: ['ChangePath', 'CV screening', 'Skills & personality tests', 'Case interview'],
    cmpRows: [
      ['Shows how they think', '✓', '—', '—', '—'],
      ['Shows how they work with AI', '✓', '—', '—', 'Partly'],
      ['Built from your job posting', '✓', '—', '—', 'Partly'],
      ['Covers every applicant', '✓', '✓', '✓', '—'],
      ['Explains every score', '✓', '—', 'Partly', '—']
    ],

    priceLabel: 'Pricing', priceTitle: 'Transparent pricing, on demand.',
    priceSub: 'Pay per completed assessment, so you control the spend.\nNo contract, no setup fee.',
    priceList: ['1:1 Role scoping session with our team', 'Case and levelled scorecard built from your job post', 'A report for every candidate: transcript, score and rationale', 'Candidates never pay'],
    priceBadge: 'FOUNDING MEMBER PRICE · UNTIL 31 DEC 2026',
    priceNow: '€75', priceUnit: 'per assessment', priceWas: '€150',
    priceBody: '12 weeks at 50% off. Role scoping, scenario, scorecard and a report for every candidate who completes it.',
    priceCta: 'Become a founding member',
    priceAfter: 'After the pilot, we’re moving to a flat fee and a success fee model.\nTake advantage of the founding member pricing!',

    trustLabel: 'Compliance first', trustTitle: 'We score. You decide.',
    trustSub: 'Built for HR teams and designed for GDPR and the EU AI Act.',
    trust: [
      ['Every applicant is visible.', 'With transcript, deliverable and rationale. We filter no one out.'],
      ['No video or audio recording of the candidate.', 'We assess their output and how they got there.'],
      ['No emotion analysis.', 'Only clear criteria from your scorecard.'],
      ['Candidates never pay.', 'We contract with employers only.']
    ],

    dpLabel: 'Design partners wanted', dpTitle: 'Help shape ChangePath.',
    dpSub: 'We’re working with a small group of hiring teams in DACH. 1 of 3 pilot spots left.',
    dpGetT: 'What you get', dpGet: '1:1 consultation for AI role scoping, scenario refinement, influence on the scoring system and our founding member price.',
    dpAskT: 'What we ask', dpAsk: 'One role, a bi-weekly 30-minute feedback call, and a pre-approved case study.',
    quote: '“After speaking to hiring managers, recruiters and candidates we understood that automation just leads to thousands of applications that all look the same.\n\nWe want to help hiring teams find the people that will build the AI revolution: AI fluent talents that think critically.”',
    quoteRole: 'Founder & CEO · 14 years building teams in Tech',

    faqTitle: 'FAQ',
    faq: [
      ['Isn’t this just a case interview?', 'A case interview is a take home exercise where candidates use AI to produce a result. We show the output and the thinking behind it, for every applicant, before hiring managers spend interview time. We help you achieve what you’re actually looking for: understanding how a candidate thinks.'],
      ['Won’t candidates just let the AI do the work?', 'Ultimately, we want candidates to use AI to solve the case since this is part of the skills validation. The difference is we don’t want them to ask for a solution.\n\nWith ChangePath, candidates are incentivised to use our AI companion since it provides critical information to successfully solve the case. This creates a transcript we can analyse so we understand how candidates think. You see how someone directs, questions and corrects the AI.'],
      ['What happens if people cheat?', 'Using AI is part of the task, so it isn’t cheating. The scenario is built from your job posting, so there are no answers to copy from the internet. We record the candidate’s screen during the session (no camera, no microphone), so the work can be traced. And because you see each candidate’s reasoning step by step, you can ask them to walk you through it in any follow-up interview.'],
      ['Does this replace interviews?', 'ChangePath can replace the case interview step in the process, but we do not replace human judgement. We create a high quality signal you can trust to move candidates into high-touch parts of the process. We don’t filter out candidates automatically and the human conversation with your team stays.'],
      ['How long does it take candidates?', 'Case length can vary depending on the brief, but most cases will last 3–4 hours.']
    ],

    startA: 'Send us your ', startB: 'open role.',
    startSub: 'We’ll get back to you within 24 hours to scope the case in a free consult. Founding member price until 31 Dec 2026.',
    callCta: 'Book a 20-minute call',
    fields: [
      { name: 'firstName', label: 'First name', ph: 'Jonas', type: 'text', req: true },
      { name: 'lastName', label: 'Last name', ph: 'Becker', type: 'text', req: true },
      { name: 'email', label: 'Work email', ph: 'jonas@company.de', type: 'email', req: true },
      { name: 'company', label: 'Company', ph: 'Company GmbH', type: 'text', req: true },
      { name: 'role', label: 'Role you’re hiring for', ph: 'e.g. AI Product Manager', type: 'text', req: false }
    ],
    consentPre: 'I agree that ChangePath may store and use my data to contact me about a pilot. I can withdraw my consent at any time by emailing support@changepath.ai. Details in our ',
    consentLink: 'privacy policy', consentPost: '.',
    formCta: 'Request your free consult', formFine: 'We’ll reply within 24 hours.',
    doneTitle: 'Thanks — we’ll be in touch.',
    doneBody: 'Please confirm your email address via the link we’ve just sent you. Our founder will reach out within 24 hours to set up your free consult.',
    forTalent: 'For talent', imprint: 'Imprint', privacy: 'Privacy',
    errGeneric: 'Something went wrong. Please try again, or email support@changepath.ai.',
    errNetwork: 'We couldn’t reach the server. Check your connection and try again.',
    errEmail: 'Please enter a valid email address.',
    errWorkEmail: 'Please use your work email address (no Gmail, GMX, web.de etc.).'
  },

  de: {
    title: 'ChangePath – Evidenzbasiertes Recruiting für Rollen mit KI-Skills',
    navHow: 'So funktioniert’s', navRoles: 'Rollen', navPricing: 'Preise', navTrust: 'Vertrauen', navFaq: 'FAQ',
    navCta: 'Kostenlos starten',

    heroLabel: 'Evidenzbasiertes Recruiting für Rollen mit KI-Skills',
    heroA: 'Verstehe, wie Bewerbende ', heroB: 'denken', heroC: '.',
    heroSub: 'ChangePath macht aus deiner Stellenanzeige einen Case.\nBewerbende lösen ihn mit einem KI-Begleiter.\nDu siehst ihr KI-Kompetenz-Rating und ihren Thinking Score.',
    heroCta: 'Für deine offene Stelle testen', heroCta2: 'Hilfe beim Zuschnitt deiner KI-Rolle',
    heroOffer: 'Gründungsmitglieder-Preis: 50 % Rabatt bis 31.12.2026',

    cvLabel: 'LEBENSLAUF.PDF',
    rpBadge: 'PROOF OF WORK', rpWho: 'Lena W. · AI Product Manager', rpWhere: 'BERLIN · EN/DE',
    rpLevel: 'KI-Kompetenz: Fortgeschritten', rpScore: '8,9 / 10',
    rpCand: 'Kandidatin:', rpAI: 'KI:',
    rpMsg1: 'Bevor wir Tools vergleichen: Welcher Prozess kostet das Team heute die meiste Zeit?', rpTag1: 'Problem gerahmt',
    rpMsg2: 'Hier sind fünf Tools mit Einsparungen von bis zu 60 % …',
    rpMsg3: 'Die 60 % kann ich nicht verifizieren. Bitte Quelle nennen oder streichen.', rpTag3: 'KI-Antwort hinterfragt',
    rpScoreLabel: 'Thinking Score',
    rpScores: [['Problemrahmung', '4 / 4'], ['KI steuern', '3 / 4'], ['Kritisches Denken', '4 / 4'], ['Kommunikation', '3 / 4']],

    bandA: 'Lebensläufe sind zum schwachen Signal geworden.', bandB: 'Evidenzbasiertes Recruiting ist die Zukunft.',
    bandSub: 'KI-generierte Lebensläufe bedeuten Hunderte Bewerbungen und wenig Glaubwürdigkeit.\nEine Skill-Liste, ein Badge oder ein Zertifikat ist plötzlich eine Behauptung, aber nicht immer die Realität.\nEvidenzbasiertes Recruiting zeigt, was Bewerbende können und wie sie wirklich denken.',
    stats: [
      ['2×', 'so viele Bewerbungen pro Einstellung in EMEA wie 2021.', 'Quelle: Ashby'],
      ['59 %', 'der 288 KI-Jobtitel in Deutschland liegen außerhalb von Software- und IT-Berufen.', 'Quelle: Indeed Hiring Lab, Q1 2026'],
      ['~35 %', 'weniger Zeit pro Einstellung. Wir reduzieren das Rauschen im Bewerbungseingang und erhöhen die Signalqualität.', 'Schätzung von ChangePath']
    ],

    howLabel: 'So funktioniert’s', howTitle: 'In drei Schritten zu einer Shortlist, der du vertrauen kannst',
    steps: [
      ['Offene Stelle verlinken', 'Teile deine Stellenanzeige. Wir entwickeln Case und Scorecard gemeinsam mit dir, auf Basis unserer Analyse von 2,5 Mio. Stellenanzeigen.'],
      ['Bewerbende einladen', 'Lade alle Bewerbenden aus deiner Pipeline zu ChangePath ein. Jede Person erhält einen persönlichen Link, um den Case zu lösen.'],
      ['Ergebnisse prüfen & entscheiden', 'Für jede Person erhältst du Transkript, Score, Begründung und Ergebnis. Dein Team entscheidet, wer im Prozess weiterkommt.']
    ],

    rolesLabel: 'Rollen', rolesTitle: 'Für Rollen mit KI-Skills außerhalb des Engineerings',
    scopeTitle: 'Rolle noch nicht definiert?',
    scopeBody: 'KI-Rollen sind schwer zu schneiden. Wir entwickeln die Rolle gemeinsam mit dir, auf Basis unserer Analyse von 2,5 Mio. Stellenanzeigen in Deutschland: Rollenprofil, Szenario und Scorecard in einer 30-minütigen Session.',
    scopeCta: 'Rolle mit uns schärfen', scopeRole: 'Noch nicht definiert – Hilfe beim Zuschnitt',

    cmpLabel: 'Vergleich', cmpTitle: 'Ein Case-Interview zeigt dir ein Ergebnis.\nWir zeigen das Denken dahinter.',
    cmpCols: ['ChangePath', 'CV-Screening', 'Skill- & Persönlichkeitstests', 'Case-Interview'],
    cmpRows: [
      ['Zeigt, wie sie denken', '✓', '—', '—', '—'],
      ['Zeigt, wie sie mit KI arbeiten', '✓', '—', '—', 'Teilweise'],
      ['Basiert auf deiner Stellenanzeige', '✓', '—', '—', 'Teilweise'],
      ['Deckt alle Bewerbenden ab', '✓', '✓', '✓', '—'],
      ['Begründet jede Bewertung', '✓', '—', 'Teilweise', '—']
    ],

    priceLabel: 'Preise', priceTitle: 'Transparente Preise, nach Bedarf.',
    priceSub: 'Du zahlst pro abgeschlossenem Assessment und behältst die Kosten im Griff.\nKein Vertrag, keine Einrichtungsgebühr.',
    priceList: ['1:1-Session zum Rollenzuschnitt mit unserem Team', 'Case und Scorecard mit Levels, aufgebaut auf deiner Stellenanzeige', 'Ein Report für jede Person: Transkript, Score und Begründung', 'Bewerbende zahlen nie'],
    priceBadge: 'GRÜNDUNGSMITGLIEDER-PREIS · BIS 31.12.2026',
    priceNow: '75 €', priceUnit: 'pro Assessment', priceWas: '150 €',
    priceBody: '12 Wochen mit 50 % Rabatt. Rollenzuschnitt, Szenario, Scorecard und ein Report für jede Person, die den Case abschließt.',
    priceCta: 'Gründungsmitglied werden',
    priceAfter: 'Nach dem Pilot stellen wir auf eine Pauschale plus Erfolgsgebühr um.\nSichere dir jetzt den Gründungsmitglieder-Preis!',

    trustLabel: 'Compliance zuerst', trustTitle: 'Wir bewerten. Du entscheidest.',
    trustSub: 'Gebaut für HR-Teams und ausgelegt auf DSGVO und EU AI Act.',
    trust: [
      ['Alle Bewerbenden sind sichtbar.', 'Mit Transkript, Ergebnis und Begründung. Wir sortieren niemanden aus.'],
      ['Keine Video- oder Audioaufnahme der Bewerbenden.', 'Wir bewerten das Ergebnis und den Weg dorthin.'],
      ['Keine Emotionsanalyse.', 'Nur klare Kriterien aus deiner Scorecard.'],
      ['Bewerbende zahlen nie.', 'Verträge schließen wir nur mit Arbeitgebern.']
    ],

    dpLabel: 'Design-Partner gesucht', dpTitle: 'Gestalte ChangePath mit.',
    dpSub: 'Wir arbeiten mit einer kleinen Gruppe von Hiring-Teams in DACH. Noch 1 von 3 Pilotplätzen frei.',
    dpGetT: 'Du bekommst', dpGet: '1:1-Beratung zum Zuschnitt von KI-Rollen, Feinschliff am Szenario, Einfluss auf das Scoring-System und unseren Gründungsmitglieder-Preis.',
    dpAskT: 'Wir wünschen uns', dpAsk: 'Eine Rolle, alle zwei Wochen einen 30-minütigen Feedback-Call und eine freigegebene Case Study.',
    quote: '„Nach vielen Gesprächen mit Hiring Managern, Recruiter:innen und Bewerbenden war uns klar: Automatisierung führt nur zu Tausenden Bewerbungen, die alle gleich aussehen.\n\nWir wollen Hiring-Teams helfen, die Menschen zu finden, die die KI-Revolution gestalten: KI-kompetente Talente, die kritisch denken.“',
    quoteRole: 'Gründerin & CEO · 14 Jahre Teamaufbau in der Tech-Branche',

    faqTitle: 'Häufige Fragen',
    faq: [
      ['Ist das nicht einfach ein Case-Interview?', 'Ein Case-Interview ist eine Aufgabe für zu Hause, bei der Bewerbende mit KI ein Ergebnis erstellen. Wir zeigen das Ergebnis und das Denken dahinter, für alle Bewerbenden, bevor Hiring Manager Zeit in Interviews investieren. So erreichst du, worum es dir eigentlich geht: zu verstehen, wie jemand denkt.'],
      ['Lassen Bewerbende nicht einfach die KI die Arbeit machen?', 'Wir wollen, dass Bewerbende KI nutzen, um den Case zu lösen, denn das ist Teil der Skill-Validierung. Der Unterschied: Bewerbende sollen nicht einfach nach der Lösung fragen.\n\nBei ChangePath lohnt es sich für Bewerbende, unseren KI-Begleiter zu nutzen, denn er liefert wichtige Informationen für den Case. So entsteht ein Transkript, das wir analysieren, um zu verstehen, wie jemand denkt. Du siehst, wie die Person die KI steuert, hinterfragt und korrigiert.'],
      ['Was passiert, wenn jemand schummelt?', 'KI zu nutzen ist Teil der Aufgabe, also kein Schummeln. Das Szenario basiert auf deiner Stellenanzeige, es gibt also keine Antworten zum Abschreiben aus dem Internet. Wir zeichnen während der Session den Bildschirm auf (keine Kamera, kein Mikrofon), damit die Arbeit nachvollziehbar ist. Und weil du die Überlegungen jeder Person Schritt für Schritt siehst, kannst du sie im Folgeinterview bitten, dich durch ihren Lösungsweg zu führen.'],
      ['Ersetzt das Interviews?', 'ChangePath kann den Schritt des Case-Interviews ersetzen, aber nicht das menschliche Urteil. Wir liefern ein verlässliches Signal, damit du die richtigen Bewerbenden in die intensiveren Prozessschritte holst. Wir sortieren niemanden automatisch aus, und das persönliche Gespräch mit deinem Team bleibt.'],
      ['Wie lange brauchen Bewerbende?', 'Das hängt vom Briefing ab, die meisten Cases dauern 3–4 Stunden.']
    ],

    startA: 'Sende uns deine ', startB: 'offene Stelle.',
    startSub: 'Wir melden uns innerhalb von 24 Stunden, um den Case in einem kostenlosen Erstgespräch mit dir zu schärfen. Gründungsmitglieder-Preis bis 31.12.2026.',
    callCta: '20-minütigen Call buchen',
    fields: [
      { name: 'firstName', label: 'Vorname', ph: 'Jonas', type: 'text', req: true },
      { name: 'lastName', label: 'Nachname', ph: 'Becker', type: 'text', req: true },
      { name: 'email', label: 'Geschäftliche E-Mail', ph: 'jonas@firma.de', type: 'email', req: true },
      { name: 'company', label: 'Unternehmen', ph: 'Firma GmbH', type: 'text', req: true },
      { name: 'role', label: 'Zu besetzende Rolle', ph: 'z. B. AI Product Manager', type: 'text', req: false }
    ],
    consentPre: 'Ich willige ein, dass ChangePath meine Daten speichert und nutzt, um mich zu einem Pilotprojekt zu kontaktieren. Ich kann meine Einwilligung jederzeit per E-Mail an support@changepath.ai widerrufen. Mehr in der ',
    consentLink: 'Datenschutzerklärung', consentPost: '.',
    formCta: 'Kostenloses Erstgespräch anfragen', formFine: 'Wir antworten innerhalb von 24 Stunden.',
    doneTitle: 'Danke – wir melden uns.',
    doneBody: 'Bitte bestätige deine E-Mail-Adresse über den Link, den wir dir gerade geschickt haben. Unsere Gründerin meldet sich innerhalb von 24 Stunden, um dein kostenloses Erstgespräch zu planen.',
    forTalent: 'Für Talente', imprint: 'Impressum', privacy: 'Datenschutz',
    errGeneric: 'Da ist etwas schiefgelaufen. Bitte versuch es noch einmal oder schreib an support@changepath.ai.',
    errNetwork: 'Keine Verbindung zum Server. Bitte prüf deine Verbindung und versuch es erneut.',
    errEmail: 'Bitte gib eine gültige E-Mail-Adresse ein.',
    errWorkEmail: 'Bitte nutze deine geschäftliche E-Mail-Adresse (kein Gmail, GMX, web.de usw.).'
  }
};

const EMP_ROLES = ['AI Solutions Consultant / Forward Deployed', 'AI Transformation & Enablement', 'GTM Engineer / RevOps (AI)', 'AI & Process Automation Manager', 'AI Product Manager'];
