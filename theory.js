// "Theory" tab: a one-page cheat sheet for readers who know RLC circuits.
// The formulas are the ones model.js and app.js use; the worked example is the default design
// (0.697 m loop, 22 mm copper tube, 7 MHz, 25 mΩ other loss, 100 W).
'use strict';

// Formulas are the same in every language (HTML).
const THEORY_FORMULAS = [
  'f<sub>0</sub> = 1 / (2π √(LC))',
  'L = μ<sub>0</sub> r (ln(8r/a) − 2)',
  'R<sub>rad</sub> = 20 π² (P/λ)<sup>4</sup>',
  'R<sub>loss</sub> = (r/a) · √(π f μ<sub>0</sub> / σ)',
  'η = R<sub>rad</sub> / R &nbsp;&nbsp;·&nbsp;&nbsp; dB = 10 log η',
  'C = 1/(ω²L) − 2.69 pF/m · P',
  'Q = ωL / R',
  'BW<sub>−3 dB</sub> = f/Q &nbsp;&nbsp;·&nbsp;&nbsp; BW<sub>SWR s</sub> = (f/Q)(s − 1)/√s',
  'I = √(P<sub>tx</sub> / R)',
  'V = I · ωL = √(P<sub>tx</sub> · Q · ωL) &nbsp;&nbsp;·&nbsp;&nbsp; V<sub>peak</sub> = √2 · V',
];

const THEORY_EXAMPLE = [
  'L = 1.55 µH &nbsp;·&nbsp; ωL = 68 Ω &nbsp;·&nbsp; C = 328 pF',
  'R<sub>rad</sub> = 1.3 mΩ &nbsp;·&nbsp; R<sub>loss</sub> = 22 mΩ &nbsp;·&nbsp; R<sub>other</sub> = 25 mΩ &nbsp;→&nbsp; R = 48 mΩ',
  'η = 1.3 / 48 = 2.8 % (−15.5 dB)',
  'Q = 68 / 0.048 ≈ 1400 &nbsp;→&nbsp; BW<sub>−3 dB</sub> = 5.0 kHz, BW<sub>2:1</sub> = 3.5 kHz',
  'I = √(100 / 0.048) = 46 A &nbsp;→&nbsp; V = 46 × 68 = 3.1 kV RMS, 4.4 kV peak',
];

const THEORY = {
  en: {
    tab: 'Theory',
    sources: 'Sources',
    circuit: 'Series resonant circuit',
    lead: 'A magnetic loop is a series RLC circuit. The loop is the inductor L, the capacitor tunes it to resonance, and R is the sum of three very small resistances: radiation, tube loss and other losses (joints, capacitor, surroundings).',
    formulasTitle: 'Formulas used by the app',
    labels: ['Resonance', 'Inductance (single turn)', 'Radiation resistance', 'Loss resistance (skin effect)', 'Efficiency', 'Tuning capacitor', 'Quality factor', 'Bandwidth', 'Loop current', 'Capacitor voltage'],
    symbols: 'r loop radius · a tube radius · P perimeter = 2πr · λ wavelength · ω = 2πf · σ conductivity (Cu 58, Al 35 MS/m) · R = R<sub>rad</sub> + R<sub>loss</sub> + R<sub>other</sub> · P<sub>tx</sub> transmit power',
    meaningTitle: 'What it means in practice',
    points: [
      '<b>Size wins.</b> R<sub>rad</sub> grows with (size × frequency)<sup>4</sup>, R<sub>loss</sub> only with √f. Double the diameter and R<sub>rad</sub> is 16 times larger.',
      '<b>Every milliohm counts.</b> R<sub>rad</sub> is often smaller than the losses. Solder or weld the joints, use wide straps, avoid sliding contacts.',
      '<b>The capacitor sets the size.</b> A bigger loop needs less capacitance; the capacitor’s minimum decides the highest band and so the largest loop.',
      '<b>High Q, high stress.</b> Q of hundreds to thousands: narrow bandwidth, retuning every few kHz, kilovolts and tens of amps even at 100 W.',
      '<b>Small-loop limit.</b> The formulas assume uniform current: reliable below 0.1 λ circumference, optimistic up to about 0.25 λ.',
      '<b>Coupling loop.</b> The small loop (about D/5) is a transformer that brings the few milliohms up to 50 Ω.',
    ],
    exampleTitle: 'Worked example: 0.697 m loop, 22 mm copper, 7 MHz, 25 mΩ other loss, 100 W',
  },
  fr: {
    tab: 'Théorie',
    sources: 'Sources',
    circuit: 'Circuit résonant série',
    lead: 'Une loop magnétique est un circuit RLC série. La loop est l’inductance L, le condensateur l’accorde à la résonance, et R est la somme de trois très petites résistances : rayonnement, pertes du tube et autres pertes (connexions, condensateur, environnement).',
    formulasTitle: 'Formules utilisées par l’application',
    labels: ['Résonance', 'Inductance (une spire)', 'Résistance de rayonnement', 'Résistance de pertes (effet de peau)', 'Rendement', 'Condensateur d’accord', 'Facteur de qualité', 'Bande passante', 'Courant dans la loop', 'Tension du condensateur'],
    symbols: 'r rayon de la loop · a rayon du tube · P périmètre = 2πr · λ longueur d’onde · ω = 2πf · σ conductivité (Cu 58, Al 35 MS/m) · R = R<sub>rad</sub> + R<sub>loss</sub> + R<sub>other</sub> · P<sub>tx</sub> puissance d’émission',
    meaningTitle: 'Ce que cela signifie en pratique',
    points: [
      '<b>La taille gagne.</b> R<sub>rad</sub> croît avec (taille × fréquence)<sup>4</sup>, R<sub>loss</sub> seulement avec √f. Diamètre doublé : R<sub>rad</sub> multipliée par 16.',
      '<b>Chaque milliohm compte.</b> R<sub>rad</sub> est souvent plus petite que les pertes. Souder ou braser les connexions, utiliser des liaisons larges, éviter les contacts glissants.',
      '<b>Le condensateur fixe la taille.</b> Une loop plus grande demande moins de capacité ; le minimum du condensateur décide de la bande la plus haute, donc de la plus grande loop.',
      '<b>Q élevé, fortes contraintes.</b> Q de quelques centaines à quelques milliers : bande étroite, réaccord tous les quelques kHz, kilovolts et dizaines d’ampères même à 100 W.',
      '<b>Limite de petite loop.</b> Les formules supposent un courant uniforme : fiables sous 0,1 λ de circonférence, optimistes jusqu’à environ 0,25 λ.',
      '<b>Loop de couplage.</b> La petite loop (environ D/5) est un transformateur qui ramène les quelques milliohms à 50 Ω.',
    ],
    exampleTitle: 'Exemple : loop de 0,697 m, cuivre 22 mm, 7 MHz, 25 mΩ d’autres pertes, 100 W',
  },
  de: {
    tab: 'Theorie',
    sources: 'Quellen',
    circuit: 'Serienschwingkreis',
    lead: 'Eine Magnetloop ist ein Serien-RLC-Kreis. Die Loop ist die Induktivität L, der Kondensator stimmt sie auf Resonanz ab, und R ist die Summe dreier sehr kleiner Widerstände: Strahlung, Rohrverluste und sonstige Verluste (Verbindungen, Kondensator, Umgebung).',
    formulasTitle: 'Von der App verwendete Formeln',
    labels: ['Resonanz', 'Induktivität (eine Windung)', 'Strahlungswiderstand', 'Verlustwiderstand (Skineffekt)', 'Wirkungsgrad', 'Abstimmkondensator', 'Güte', 'Bandbreite', 'Loop-Strom', 'Kondensatorspannung'],
    symbols: 'r Loop-Radius · a Rohrradius · P Umfang = 2πr · λ Wellenlänge · ω = 2πf · σ Leitfähigkeit (Cu 58, Al 35 MS/m) · R = R<sub>rad</sub> + R<sub>loss</sub> + R<sub>other</sub> · P<sub>tx</sub> Sendeleistung',
    meaningTitle: 'Was das in der Praxis bedeutet',
    points: [
      '<b>Größe gewinnt.</b> R<sub>rad</sub> wächst mit (Größe × Frequenz)<sup>4</sup>, R<sub>loss</sub> nur mit √f. Doppelter Durchmesser: R<sub>rad</sub> 16-mal größer.',
      '<b>Jedes Milliohm zählt.</b> R<sub>rad</sub> ist oft kleiner als die Verluste. Verbindungen löten oder schweißen, breite Bänder verwenden, Schleifkontakte vermeiden.',
      '<b>Der Kondensator bestimmt die Größe.</b> Eine größere Loop braucht weniger Kapazität; das Minimum des Kondensators bestimmt das höchste Band und damit die größte Loop.',
      '<b>Hohe Güte, hohe Belastung.</b> Güte von einigen Hundert bis einigen Tausend: schmale Bandbreite, Nachstimmen alle paar kHz, Kilovolt und Dutzende Ampere schon bei 100 W.',
      '<b>Kleinloop-Grenze.</b> Die Formeln setzen gleichförmigen Strom voraus: zuverlässig unter 0,1 λ Umfang, optimistisch bis etwa 0,25 λ.',
      '<b>Koppelschleife.</b> Die kleine Schleife (etwa D/5) ist ein Transformator, der die wenigen Milliohm auf 50 Ω bringt.',
    ],
    exampleTitle: 'Beispiel: Loop 0,697 m, Kupfer 22 mm, 7 MHz, 25 mΩ sonstige Verluste, 100 W',
  },
  it: {
    tab: 'Teoria',
    sources: 'Fonti',
    circuit: 'Circuito risonante serie',
    lead: 'Una loop magnetica è un circuito RLC serie. La loop è l’induttanza L, il condensatore la accorda in risonanza e R è la somma di tre resistenze molto piccole: radiazione, perdite del tubo e altre perdite (giunzioni, condensatore, ambiente).',
    formulasTitle: 'Formule usate dall’app',
    labels: ['Risonanza', 'Induttanza (una spira)', 'Resistenza di radiazione', 'Resistenza di perdita (effetto pelle)', 'Efficienza', 'Condensatore di accordo', 'Fattore di merito', 'Larghezza di banda', 'Corrente nella loop', 'Tensione sul condensatore'],
    symbols: 'r raggio della loop · a raggio del tubo · P perimetro = 2πr · λ lunghezza d’onda · ω = 2πf · σ conducibilità (Cu 58, Al 35 MS/m) · R = R<sub>rad</sub> + R<sub>loss</sub> + R<sub>other</sub> · P<sub>tx</sub> potenza di trasmissione',
    meaningTitle: 'Cosa significa in pratica',
    points: [
      '<b>Vince la dimensione.</b> R<sub>rad</sub> cresce con (dimensione × frequenza)<sup>4</sup>, R<sub>loss</sub> solo con √f. Diametro doppio: R<sub>rad</sub> 16 volte più grande.',
      '<b>Ogni milliohm conta.</b> R<sub>rad</sub> è spesso più piccola delle perdite. Saldare le giunzioni, usare collegamenti larghi, evitare contatti striscianti.',
      '<b>Il condensatore fissa la dimensione.</b> Una loop più grande richiede meno capacità; il minimo del condensatore decide la banda più alta e quindi la loop più grande.',
      '<b>Q alto, sollecitazioni alte.</b> Q da centinaia a migliaia: banda stretta, riaccordo ogni pochi kHz, kilovolt e decine di ampere già a 100 W.',
      '<b>Limite di loop piccola.</b> Le formule presuppongono corrente uniforme: affidabili sotto 0,1 λ di circonferenza, ottimistiche fino a circa 0,25 λ.',
      '<b>Anello di accoppiamento.</b> L’anello piccolo (circa D/5) è un trasformatore che porta i pochi milliohm a 50 Ω.',
    ],
    exampleTitle: 'Esempio: loop da 0,697 m, rame 22 mm, 7 MHz, 25 mΩ di altre perdite, 100 W',
  },
};

/** The loop and its equivalent series RLC circuit, side by side. */
function theoryFigure(caption) {
  const copper = '#c58a4a', accent = '#47c4ba', red = '#f87171', wire = '#a5b8c5', text = '#dfedf1';
  const sub = (s) => `<tspan baseline-shift="sub" font-size="10">${s}</tspan>`;
  return `
  <svg class="theory-figure" viewBox="0 0 580 230" role="img" aria-label="${caption}">
    <defs><marker id="var-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" fill="${accent}"/></marker></defs>
    <!-- Loop with tuning capacitor at the top and coupling loop at the bottom -->
    <path d="M 100 35.6 A 80 80 0 1 0 120 35.6" fill="none" stroke="${copper}" stroke-width="9"/>
    <line x1="100" y1="36" x2="105" y2="36" stroke="${accent}" stroke-width="3"/>
    <line x1="115" y1="36" x2="120" y2="36" stroke="${accent}" stroke-width="3"/>
    <line x1="105" y1="20" x2="105" y2="52" stroke="${accent}" stroke-width="4"/>
    <line x1="115" y1="20" x2="115" y2="52" stroke="${accent}" stroke-width="4"/>
    <line x1="94" y1="56" x2="126" y2="16" stroke="${accent}" stroke-width="2" marker-end="url(#var-arrow)"/>
    <text x="134" y="22" fill="${accent}" font-size="16">C</text>
    <text x="196" y="92" fill="${copper}" font-size="16">L</text>
    <circle cx="110" cy="170" r="22" fill="none" stroke="${accent}" stroke-width="5"/>
    <polyline points="110,192 110,212 168,212" fill="none" stroke="${accent}" stroke-width="3"/>
    <text x="174" y="217" fill="${text}" font-size="14">50 Ω</text>
    <!-- Equivalent series RLC circuit -->
    <path d="M300 40 H375 M445 40 H540 V75 M540 155 V190 H300 V122 M300 108 V40" fill="none" stroke="${wire}" stroke-width="2.5"/>
    <path d="M375 40 l5 -9 l10 18 l10 -18 l10 18 l10 -18 l10 18 l10 -18 l5 9" fill="none" stroke="${red}" stroke-width="3"/>
    <path d="M540 75 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20" fill="none" stroke="${copper}" stroke-width="3.5"/>
    <line x1="284" y1="108" x2="316" y2="108" stroke="${accent}" stroke-width="4"/>
    <line x1="284" y1="122" x2="316" y2="122" stroke="${accent}" stroke-width="4"/>
    <line x1="280" y1="138" x2="322" y2="92" stroke="${accent}" stroke-width="2" marker-end="url(#var-arrow)"/>
    <text x="410" y="18" fill="${red}" font-size="14" text-anchor="middle">R = R${sub('rad')} + R${sub('loss')} + R${sub('other')}</text>
    <text x="262" y="120" fill="${accent}" font-size="16">C</text>
    <text x="558" y="120" fill="${copper}" font-size="16">L</text>
    <text x="420" y="217" fill="${text}" font-size="14" text-anchor="middle">${caption}</text>
  </svg>`;
}

/** Fills the Theory tab in the current language. */
function renderTheory(lang) {
  const t = THEORY[lang] || THEORY.en;
  const rows = THEORY_FORMULAS.map((f, i) => `<tr><th>${t.labels[i]}</th><td>${f}</td></tr>`).join('');
  document.getElementById('tabbtn-theory').textContent = t.tab;
  document.getElementById('theory').innerHTML = `
    <p class="theory-lead">${t.lead}</p>
    <div class="theory-grid">
      <div>
        ${theoryFigure(t.circuit)}
        <h3>${t.formulasTitle}</h3>
        <table class="theory-formulas">${rows}</table>
        <p class="theory-symbols">${t.symbols}</p>
      </div>
      <div>
        <h3>${t.meaningTitle}</h3>
        <ul class="theory-points">${t.points.map((p) => `<li>${p}</li>`).join('')}</ul>
        <h3>${t.exampleTitle}</h3>
        <div class="theory-example">${THEORY_EXAMPLE.map((l) => `<div>${l}</div>`).join('')}</div>
        <h3 class="theory-sources-title">${t.sources}</h3>
        <ul class="theory-sources">${['vk3cpuEq', 'vk3cpuCalc', 'ww', 'balanis', 'qst', 'arrlEsr']
          .map((k) => `<li><a href="${LINKS[k][1]}" target="_blank" rel="noopener">${LINKS[k][0]}</a></li>`).join('')}</ul>
      </div>
    </div>`;
}
