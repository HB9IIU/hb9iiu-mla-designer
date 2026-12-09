// HB9IIU MLA Designer — user interface, design search and charts.
'use strict';

const $ = (id) => document.getElementById(id);

// Amateur bands: [name, lower edge, upper edge] in MHz, IARU Region 1.
// The lowest band is evaluated at its lower edge (worst efficiency, largest capacitance);
// the highest band at its upper edge (smallest capacitance: the capacitor minimum must still be reached there).
const BANDS = [['160 m', 1.81, 2.0], ['80 m', 3.5, 3.8], ['60 m', 5.3515, 5.3665], ['40 m', 7.0, 7.2], ['30 m', 10.1, 10.15],
  ['20 m', 14.0, 14.35], ['17 m', 18.068, 18.168], ['15 m', 21.0, 21.45], ['12 m', 24.89, 24.99], ['10 m', 28.0, 29.7],
  ['6 m', 50.0, 52.0], ['4 m', 70.0, 70.5], ['2 m', 144.0, 146.0]];
/** Upper edge of the band that starts at f (MHz). */
const bandTop = (f) => (BANDS.find((b) => b[1] === f) || [null, f, f])[2];
const TUBES = [[8, 10, 12, 15, 18, 22, 28, 35, 42, 54], [10, 12, 15, 20, 25, 30, 40, 50]];
const CONDUCTIVITY = [58e6, 35e6];

// UI strings (the larger texts shared with the reference popups are in translations.js).
const UI = {
  subtitle: { en: 'Magnetic Loop Antenna Design & Analysis', fr: 'Conception et analyse d’antennes à loop magnétique', de: 'Entwurf und Analyse magnetischer Schleifenantennen', it: 'Progettazione e analisi di antenne a loop magnetica' },
  labels: { en: ['Lowest band', 'Limit loop size', 'Maximum available diameter'], fr: ['Bande la plus basse', 'Limiter la taille', 'Diamètre maximal disponible'], de: ['Niedrigstes Band', 'Loop-Größe begrenzen', 'Maximal verfügbarer Durchmesser'], it: ['Banda più bassa', 'Limita la dimensione', 'Diametro massimo disponibile'] },
  initial: { en: 'Choose your requirements, then find a design.', fr: 'Choisissez vos critères, puis lancez la recherche.', de: 'Wählen Sie Ihre Anforderungen und starten Sie die Berechnung.', it: 'Scegli i requisiti e avvia la ricerca.' },
  chartTab: { en: 'Chart', fr: 'Graphique', de: 'Diagramm', it: 'Grafico' },
  emptyTitle: { en: 'Your design starts here', fr: 'Votre conception commence ici', de: 'Hier beginnt Ihr Entwurf', it: 'Il tuo progetto inizia qui' },
  emptyDesc: { en: 'Follow steps 1 to 3 on the left. Your results will appear here.', fr: 'Suivez les étapes 1 à 3 à gauche. Vos résultats apparaîtront ici.', de: 'Folgen Sie links den Schritten 1 bis 3. Ihre Ergebnisse erscheinen hier.', it: 'Segui i passi da 1 a 3 a sinistra. I risultati appariranno qui.' },
  // Welcome page: the idea behind the app, in plain words.
  welcome: {
    en: { lead: 'How the app thinks, in four simple ideas:', points: [
      ['📏', 'Bigger is better', 'A small loop radiates poorly: most of the power is lost as heat. The bigger the loop, the more it radiates. So we look for the biggest loop possible.'],
      ['🎛️', 'But it must still tune', 'The bigger the loop, the less capacitance it needs. On your highest band it must still need at least your capacitor’s minimum (15 pF by default), otherwise it cannot be tuned. This is often what sets the size.'],
      ['〰️', 'And stay a “small” loop', 'Beyond about a quarter wavelength, the loop no longer behaves like a magnetic loop. So the size is capped (0.25 λ or 0.1 λ).'],
      ['🏆', 'The result: the best compromise', 'A thicker tube wastes less power. Tell the app the thickest tube you can buy and bend: for each tube up to that size, it calculates the biggest loop that respects these limits, then proposes the loop + tube pair with the best efficiency.'],
    ], note: 'Already have a loop? Choose “Analyse my loop”. All results are estimates from theoretical formulas, not measurements.' },
    fr: { lead: 'Comment l’application raisonne, en quatre idées simples :', points: [
      ['📏', 'Plus grand, c’est mieux', 'Une petite loop rayonne mal : l’essentiel de la puissance se perd en chaleur. Plus la loop est grande, plus elle rayonne. On cherche donc la plus grande loop possible.'],
      ['🎛️', 'Mais elle doit encore s’accorder', 'Plus la loop est grande, moins il faut de capacité. Sur votre bande la plus haute, il faut encore au moins la capacité minimale de votre condensateur (15 pF par défaut), sinon impossible d’accorder. C’est souvent ce qui fixe la taille.'],
      ['〰️', 'Et rester une « petite » loop', 'Au-delà d’environ un quart de longueur d’onde, la loop ne se comporte plus comme une loop magnétique. La taille est donc plafonnée (0,25 λ ou 0,1 λ).'],
      ['🏆', 'Le résultat : le meilleur compromis', 'Un tube plus gros gaspille moins de puissance. Indiquez le plus gros tube que vous pouvez acheter et cintrer : pour chaque tube jusqu’à cette taille, l’application calcule la plus grande loop qui respecte ces limites, puis vous propose le couple loop + tube qui donne le meilleur rendement.'],
    ], note: 'Vous avez déjà une loop ? Choisissez « Analyser ma loop ». Tous les résultats sont des estimations tirées de formules théoriques, pas des mesures.' },
    de: { lead: 'So denkt die App, in vier einfachen Ideen:', points: [
      ['📏', 'Größer ist besser', 'Eine kleine Loop strahlt schlecht: Der Großteil der Leistung geht als Wärme verloren. Je größer die Loop, desto mehr strahlt sie. Gesucht ist also die größtmögliche Loop.'],
      ['🎛️', 'Aber sie muss abstimmbar bleiben', 'Je größer die Loop, desto weniger Kapazität braucht sie. Auf Ihrem höchsten Band muss sie noch mindestens die Minimalkapazität Ihres Kondensators brauchen (standardmäßig 15 pF), sonst lässt sie sich nicht abstimmen. Das bestimmt oft die Größe.'],
      ['〰️', 'Und eine „kleine“ Loop bleiben', 'Ab etwa einer Viertelwellenlänge verhält sich die Loop nicht mehr wie eine Magnetloop. Die Größe wird deshalb begrenzt (0,25 λ oder 0,1 λ).'],
      ['🏆', 'Das Ergebnis: der beste Kompromiss', 'Ein dickeres Rohr verschwendet weniger Leistung. Geben Sie das dickste Rohr an, das Sie kaufen und biegen können: Für jedes Rohr bis zu dieser Größe berechnet die App die größte Loop innerhalb dieser Grenzen und schlägt dann die Kombination Loop + Rohr mit dem besten Wirkungsgrad vor.'],
    ], note: 'Sie haben schon eine Loop? Wählen Sie „Meine Loop analysieren“. Alle Ergebnisse sind Schätzungen aus theoretischen Formeln, keine Messungen.' },
    it: { lead: 'Come ragiona l’app, in quattro idee semplici:', points: [
      ['📏', 'Più grande è meglio', 'Una loop piccola irradia male: gran parte della potenza si perde in calore. Più la loop è grande, più irradia. Cerchiamo quindi la loop più grande possibile.'],
      ['🎛️', 'Ma deve ancora accordarsi', 'Più la loop è grande, meno capacità serve. Sulla banda più alta deve servire ancora almeno la capacità minima del condensatore (15 pF di default), altrimenti non si accorda. Spesso è questo a fissare la dimensione.'],
      ['〰️', 'E restare una loop “piccola”', 'Oltre circa un quarto di lunghezza d’onda, la loop non si comporta più come una loop magnetica. La dimensione è quindi limitata (0,25 λ o 0,1 λ).'],
      ['🏆', 'Il risultato: il miglior compromesso', 'Un tubo più grosso spreca meno potenza. Indica il tubo più grosso che puoi comprare e piegare: per ogni tubo fino a quella misura, l’app calcola la loop più grande che rispetta questi limiti, poi propone la coppia loop + tubo con la migliore efficienza.'],
    ], note: 'Hai già una loop? Scegli «Analizza la mia loop». Tutti i risultati sono stime da formule teoriche, non misure.' },
  },
  explanation: { en: 'The suggested design maximises estimated efficiency on your lowest band while still tuning on your highest band. Actual losses and construction affect performance.', fr: 'La solution maximise le rendement estimé sur la bande la plus basse tout en restant accordable sur la bande la plus haute. Les pertes et la construction influencent les performances réelles.', de: 'Der Entwurf maximiert den geschätzten Wirkungsgrad auf dem niedrigsten Band und bleibt auf dem höchsten Band abstimmbar. Verluste und Aufbau beeinflussen die tatsächliche Leistung.', it: 'Il progetto massimizza l’efficienza stimata sulla banda più bassa restando accordabile sulla banda più alta. Perdite e costruzione influenzano le prestazioni reali.' },
  voltageMax: { en: 'Maximum peak voltage across your bands ({low:g}–{high:g} MHz): {v:sig} kV at {f:g} MHz', fr: 'Crête maximale sur vos bandes ({low:g}–{high:g} MHz) : {v:sig} kV à {f:g} MHz', de: 'Maximale Spitzenspannung über Ihre Bänder ({low:g}–{high:g} MHz): {v:sig} kV bei {f:g} MHz', it: 'Picco massimo sulle tue bande ({low:g}–{high:g} MHz): {v:sig} kV a {f:g} MHz' },
  voltageSingle: { en: 'Peak voltage at {f:g} MHz: {v:sig} kV', fr: 'Tension de crête à {f:g} MHz : {v:sig} kV', de: 'Spitzenspannung bei {f:g} MHz: {v:sig} kV', it: 'Tensione di picco a {f:g} MHz: {v:sig} kV' },
  sizeApplied: { en: 'Size limit applied. Without it: {diam:.3f} m and {eff:pct}% ({eff:db} dB) estimated efficiency.', fr: 'Limite de taille appliquée. Sans elle : {diam:.3f} m et {eff:pct} % ({eff:db} dB) de rendement estimé.', de: 'Größenlimit angewendet. Ohne Limit: {diam:.3f} m und {eff:pct} % ({eff:db} dB) geschätzter Wirkungsgrad.', it: 'Limite dimensionale applicato. Senza limite: {diam:.3f} m e {eff:pct}% ({eff:db} dB) di efficienza stimata.' },
  currentHint: { en: 'Current flowing around the loop at resonance (RMS), with all transmit power reaching it. Use it to size the joints, straps and the capacitor’s current rating.', fr: 'Courant qui circule dans la loop à la résonance (RMS), toute la puissance d’émission y parvenant. Sert à dimensionner les connexions, les liaisons et le courant admissible du condensateur.', de: 'Strom in der Loop bei Resonanz (RMS), wenn die gesamte Sendeleistung ankommt. Zur Auslegung der Verbindungen, Bänder und der Strombelastbarkeit des Kondensators.', it: 'Corrente che circola nella loop alla risonanza (RMS), con tutta la potenza di trasmissione. Serve a dimensionare giunzioni, collegamenti e la corrente ammessa dal condensatore.' },
  report: {
    en: { button: '📄 PDF report', hint: 'Opens the print window: choose “Save as PDF” as the printer. Untick “Headers and footers” for a cleaner report.', title: 'Magnetic loop report', inputs: 'Inputs', result: 'Result', mode: 'Mode', yes: 'yes', no: 'no', footer: 'Generated by HB9IIU MLA Designer. All values are estimates from theoretical formulas (VK3CPU model), not measurements.' },
    fr: { button: '📄 Rapport PDF', hint: 'Ouvre la fenêtre d’impression : choisissez « Enregistrer au format PDF » comme imprimante. Décochez « En-têtes et pieds de page » pour un rapport plus net.', title: 'Rapport de loop magnétique', inputs: 'Paramètres', result: 'Résultat', mode: 'Mode', yes: 'oui', no: 'non', footer: 'Généré par HB9IIU MLA Designer. Toutes les valeurs sont des estimations tirées de formules théoriques (modèle VK3CPU), pas des mesures.' },
    de: { button: '📄 PDF-Bericht', hint: 'Öffnet das Druckfenster: „Als PDF speichern“ als Drucker wählen. „Kopf- und Fußzeilen“ abwählen für einen saubereren Bericht.', title: 'Magnetloop-Bericht', inputs: 'Eingaben', result: 'Ergebnis', mode: 'Modus', yes: 'ja', no: 'nein', footer: 'Erstellt mit HB9IIU MLA Designer. Alle Werte sind Schätzungen aus theoretischen Formeln (VK3CPU-Modell), keine Messungen.' },
    it: { button: '📄 Rapporto PDF', hint: 'Apre la finestra di stampa: scegli «Salva come PDF» come stampante. Deseleziona «Intestazioni e piè di pagina» per un rapporto più pulito.', title: 'Rapporto loop magnetica', inputs: 'Parametri', result: 'Risultato', mode: 'Modalità', yes: 'sì', no: 'no', footer: 'Generato da HB9IIU MLA Designer. Tutti i valori sono stime da formule teoriche (modello VK3CPU), non misure.' },
  },
  step1: { en: 'Choose what you want to do', fr: 'Choisissez ce que vous voulez faire', de: 'Wählen Sie, was Sie tun möchten', it: 'Scegli cosa vuoi fare' },
  step2: { en: ['Enter your bands and tube', 'Describe your loop'], fr: ['Indiquez vos bandes et votre tube', 'Décrivez votre loop'], de: ['Bänder und Rohr angeben', 'Ihre Loop beschreiben'], it: ['Indica bande e tubo', 'Descrivi la tua loop'] },
  step3: { en: ['Find the best loop', 'Read the summary'], fr: ['Lancez la recherche', 'Lisez le résumé'], de: ['Berechnung starten', 'Zusammenfassung lesen'], it: ['Avvia la ricerca', 'Leggi il riepilogo'] },
  step4: { en: 'Explore the charts and tables', fr: 'Explorez les graphiques et les tableaux', de: 'Diagramme und Tabellen ansehen', it: 'Esplora grafici e tabelle' },
  modeDesign: { en: 'Design a loop', fr: 'Concevoir une loop', de: 'Loop entwerfen', it: 'Progetta una loop' },
  modeAnalyse: { en: 'Analyse my loop', fr: 'Analyser ma loop', de: 'Meine Loop analysieren', it: 'Analizza la mia loop' },
  headingAnalyse: { en: 'Analyse an existing loop', fr: 'Analyser une loop existante', de: 'Bestehende Loop analysieren', it: 'Analizza una loop esistente' },
  introAnalyse: { en: 'Enter the dimensions of your loop. Results update as you type.', fr: 'Saisissez les dimensions de votre loop. Les résultats se mettent à jour pendant la saisie.', de: 'Geben Sie die Abmessungen Ihrer Loop ein. Die Ergebnisse werden beim Tippen aktualisiert.', it: 'Inserisci le dimensioni della tua loop. I risultati si aggiornano mentre scrivi.' },
  inputRange: { en: '⚠ “{label}”: enter a value between {min} and {max} {unit}.', fr: '⚠ « {label} » : saisissez une valeur entre {min} et {max} {unit}.', de: '⚠ „{label}“: Geben Sie einen Wert zwischen {min} und {max} {unit} ein.', it: '⚠ «{label}»: inserisci un valore tra {min} e {max} {unit}.' },
  capSuggest: { en: '💡 With {band} as highest band: {diam:.3f} m loop, {eff:pct}% ({eff:db} dB) at {freq:g} MHz.', fr: '💡 Avec {band} comme bande la plus haute : loop de {diam:.3f} m, {eff:pct} % ({eff:db} dB) à {freq:g} MHz.', de: '💡 Mit {band} als höchstem Band: {diam:.3f} m Loop, {eff:pct} % ({eff:db} dB) bei {freq:g} MHz.', it: '💡 Con {band} come banda più alta: loop da {diam:.3f} m, {eff:pct}% ({eff:db} dB) a {freq:g} MHz.' },
  bwIntro: { en: 'How far you can tune away from resonance before the SWR rises above the chosen threshold. The upper chart and the table follow the SWR threshold selector.', fr: 'Jusqu’où vous pouvez vous écarter de la résonance avant que le ROS dépasse le seuil choisi. Le graphique du haut et le tableau suivent le sélecteur de seuil de ROS.', de: 'Wie weit Sie sich von der Resonanz entfernen können, bevor das SWR die gewählte Schwelle überschreitet. Das obere Diagramm und die Tabelle folgen der gewählten SWR-Schwelle.', it: 'Quanto puoi allontanarti dalla risonanza prima che il ROS superi la soglia scelta. Il grafico in alto e la tabella seguono il selettore della soglia di ROS.' },
  analyseResult: {
    en: 'Your loop: {diameter:.3f} m diameter, {tube:g} mm tube\nEstimated efficiency at {freq:g} MHz: {eff:pct}% ({eff:db} dB)\nCapacitor range needed: {crange}\n\nModel limit: approximately {limit:.1f} MHz.',
    fr: 'Votre loop : diamètre {diameter:.3f} m, tube de {tube:g} mm\nRendement estimé à {freq:g} MHz : {eff:pct} % ({eff:db} dB)\nPlage de capacité nécessaire : {crange}\n\nLimite du modèle : environ {limit:.1f} MHz.',
    de: 'Ihre Loop: {diameter:.3f} m Durchmesser, {tube:g} mm Rohr\nGeschätzter Wirkungsgrad bei {freq:g} MHz: {eff:pct} % ({eff:db} dB)\nBenötigter Kapazitätsbereich: {crange}\n\nModellgrenze: etwa {limit:.1f} MHz.',
    it: 'La tua loop: diametro {diameter:.3f} m, tubo da {tube:g} mm\nEfficienza stimata a {freq:g} MHz: {eff:pct}% ({eff:db} dB)\nIntervallo di capacità necessario: {crange}\n\nLimite del modello: circa {limit:.1f} MHz.',
  },
  notTunable: { en: 'not tunable (no positive capacitance predicted)', fr: 'non accordable (aucune capacité positive prévue)', de: 'nicht abstimmbar (keine positive Kapazität vorhergesagt)', it: 'non accordabile (nessuna capacità positiva prevista)' },
  warnBeyond: { en: '⚠ Your primary band is beyond the small-loop limit for this loop: estimates are less reliable.', fr: '⚠ Votre bande principale dépasse la limite de petite loop pour cette loop : estimations moins fiables.', de: '⚠ Ihr Hauptband liegt jenseits der Kleinloop-Grenze dieser Loop: Schätzungen weniger zuverlässig.', it: '⚠ La banda principale è oltre il limite per loop piccola di questa loop: stime meno affidabili.' },
  warnThick: { en: '⚠ Loop diameter is less than 10× the tube diameter: the thin-conductor approximation is less reliable.', fr: '⚠ Le diamètre de la loop est inférieur à 10 × celui du tube : l’approximation de conducteur fin est moins fiable.', de: '⚠ Der Loop-Durchmesser ist kleiner als das 10-Fache des Rohrdurchmessers: Die Dünnleiter-Näherung ist weniger zuverlässig.', it: '⚠ Il diametro della loop è inferiore a 10 volte quello del tubo: l’approssimazione a conduttore sottile è meno affidabile.' },
  analyseInvalid: { en: 'No valid result for these dimensions. The tube must be much thinner than the loop.', fr: 'Aucun résultat valable pour ces dimensions. Le tube doit être bien plus fin que la loop.', de: 'Kein gültiges Ergebnis für diese Abmessungen. Das Rohr muss deutlich dünner als die Loop sein.', it: 'Nessun risultato valido per queste dimensioni. Il tubo deve essere molto più sottile della loop.' },
  feedback: { en: 'Comments, bugs or ideas? Open an issue on GitHub', fr: 'Remarques, bogues ou idées ? Ouvrez une « issue » sur GitHub', de: 'Anmerkungen, Fehler oder Ideen? Eröffnen Sie ein Issue auf GitHub', it: 'Commenti, errori o idee? Apri una «issue» su GitHub' },
  capMax: { en: 'Capacitor maximum', fr: 'Capacité maximale', de: 'Maximale Kapazität', it: 'Capacità massima' },
  noValidNeed: { en: 'At {flow:g} MHz the best loop would need {c} pF, but your capacitor maximum is {cmax:g} pF.', fr: 'À {flow:g} MHz, la meilleure boucle demanderait {c} pF, mais votre capacité maximale est de {cmax:g} pF.', de: 'Bei {flow:g} MHz bräuchte die beste Loop {c} pF, Ihre maximale Kapazität beträgt aber {cmax:g} pF.', it: 'A {flow:g} MHz la loop migliore richiederebbe {c} pF, ma la tua capacità massima è {cmax:g} pF.' },
  tryIntro: { en: 'What you can change:', fr: 'Ce que vous pouvez modifier :', de: 'Was Sie ändern können:', it: 'Cosa puoi cambiare:' },
  tryCapMax: { en: '• Capacitor maximum: use a capacitor that reaches at least {c} pF.', fr: '• Capacité maximale : prenez un condensateur qui monte au moins à {c} pF.', de: '• Maximale Kapazität: einen Kondensator verwenden, der mindestens {c} pF erreicht.', it: '• Capacità massima: usa un condensatore che arrivi ad almeno {c} pF.' },
  tryHighest: { en: '• Highest band: with {band} as highest band it works ({diam:.3f} m loop, {eff:pct}% on {freq:g} MHz).', fr: '• Bande la plus haute : avec {band} comme bande la plus haute, cela fonctionne (boucle de {diam:.3f} m, {eff:pct} % à {freq:g} MHz).', de: '• Höchstes Band: mit {band} als höchstem Band funktioniert es (Loop {diam:.3f} m, {eff:pct} % bei {freq:g} MHz).', it: '• Banda più alta: con {band} come banda più alta funziona (loop da {diam:.3f} m, {eff:pct}% a {freq:g} MHz).' },
  tryCapMin: { en: '• Capacitor minimum: for this highest band it must be at most {c} pF.', fr: '• Capacité minimale : pour cette bande la plus haute, elle doit être d’au plus {c} pF.', de: '• Minimale Kapazität: für dieses höchste Band höchstens {c} pF.', it: '• Capacità minima: per questa banda più alta al massimo {c} pF.' },
  unlimited: { en: 'unlimited', fr: 'illimité', de: 'unbegrenzt', it: 'illimitato' },
  noLimit: { en: 'no limit', fr: 'sans limite', de: 'ohne Limit', it: 'nessun limite' },
  warnCapMax: { en: '⚠ On {flow:g} MHz the loop needs {c} pF, above your capacitor maximum of {cmax:g} pF: it cannot be tuned there.', fr: '⚠ Sur {flow:g} MHz, la boucle demande {c} pF, plus que la capacité maximale de {cmax:g} pF : elle ne peut pas y être accordée.', de: '⚠ Auf {flow:g} MHz braucht die Loop {c} pF, mehr als die maximale Kapazität von {cmax:g} pF: Dort ist sie nicht abstimmbar.', it: '⚠ Su {flow:g} MHz la loop richiede {c} pF, più della capacità massima di {cmax:g} pF: non può essere accordata.' },
  tradeTab: { en: 'Design trade-offs', fr: 'Compromis de conception', de: 'Entwurfs-Kompromisse', it: 'Compromessi di progetto' },
  tradeIntro: { en: 'Covering more bands means a smaller loop and lower efficiency. For your lowest band, the app designs the best loop for each possible highest band, so you can see what you gain by giving up the top bands.', fr: 'Couvrir plus de bandes impose une boucle plus petite et un rendement plus faible. Pour votre bande la plus basse, l’application conçoit la meilleure boucle pour chaque bande la plus haute possible : vous voyez ce que vous gagnez en renonçant aux bandes hautes.', de: 'Je mehr Bänder, desto kleiner die Loop und desto geringer der Wirkungsgrad. Für Ihr tiefstes Band entwirft die App die beste Loop für jedes mögliche höchste Band. So sehen Sie, was Sie durch den Verzicht auf die oberen Bänder gewinnen.', it: 'Coprire più bande significa una loop più piccola e un’efficienza più bassa. Per la tua banda più bassa, l’app progetta la loop migliore per ogni possibile banda più alta, così vedi cosa guadagni rinunciando alle bande alte.' },
  tradeUsing: { en: 'Limits used: capacitor minimum {cmin:g} pF, maximum {cmax}, {material}, tube up to {tube:g} mm, other loss {loss:g} mΩ, maximum circumference {frac} λ, {power:g} W.', fr: 'Limites utilisées : condensateur minimum {cmin:g} pF, maximum {cmax}, {material}, tube jusqu’à {tube:g} mm, autres pertes {loss:g} mΩ, circonférence maximale {frac} λ, {power:g} W.', de: 'Verwendete Grenzen: Kondensator minimal {cmin:g} pF, maximal {cmax}, {material}, Rohr bis {tube:g} mm, sonstige Verluste {loss:g} mΩ, maximaler Umfang {frac} λ, {power:g} W.', it: 'Limiti usati: condensatore minimo {cmin:g} pF, massimo {cmax}, {material}, tubo fino a {tube:g} mm, altre perdite {loss:g} mΩ, circonferenza massima {frac} λ, {power:g} W.' },
  tradeEmpty: { en: 'Press “{button}” first: this tab compares alternatives to your design.', fr: 'Appuyez d’abord sur « {button} » : cet onglet compare des variantes de votre conception.', de: 'Drücken Sie zuerst „{button}“: Dieser Reiter vergleicht Alternativen zu Ihrem Entwurf.', it: 'Premi prima «{button}»: questa scheda confronta alternative al tuo progetto.' },
  tradeEffTitle: { en: 'Efficiency by frequency', fr: 'Rendement selon la fréquence', de: 'Wirkungsgrad über der Frequenz', it: 'Efficienza in funzione della frequenza' },
  tradeDiamTitle: { en: 'Efficiency on the lowest band by loop diameter', fr: 'Rendement sur la bande la plus basse selon le diamètre', de: 'Wirkungsgrad auf dem tiefsten Band je Loop-Durchmesser', it: 'Efficienza sulla banda più bassa in base al diametro' },
  tradeMatrixTitle: { en: 'Efficiency by band', fr: 'Rendement par bande', de: 'Wirkungsgrad je Band', it: 'Efficienza per banda' },
  tradeTableTitle: { en: 'The alternatives in detail', fr: 'Les variantes en détail', de: 'Die Varianten im Detail', it: 'Le alternative in dettaglio' },
  tradeCols: { en: ['Coverage', 'Loop Ø (cm)', 'Tube (mm)', 'Conductor length (m)', 'Capacitance (pF)', 'Efficiency, lowest band', 'Peak voltage (kV)', 'Limited by'], fr: ['Couverture', 'Ø boucle (cm)', 'Tube (mm)', 'Longueur du conducteur (m)', 'Capacité (pF)', 'Rendement, bande la plus basse', 'Tension de crête (kV)', 'Limité par'], de: ['Abdeckung', 'Loop-Ø (cm)', 'Rohr (mm)', 'Leiterlänge (m)', 'Kapazität (pF)', 'Wirkungsgrad, tiefstes Band', 'Spitzenspannung (kV)', 'Begrenzt durch'], it: ['Copertura', 'Ø loop (cm)', 'Tubo (mm)', 'Lunghezza conduttore (m)', 'Capacità (pF)', 'Efficienza, banda più bassa', 'Tensione di picco (kV)', 'Limitato da'] },
  tradeLimit: { en: ['capacitor minimum', 'maximum circumference', 'size limit'], fr: ['capacité minimale', 'circonférence maximale', 'limite de taille'], de: ['minimale Kapazität', 'maximaler Umfang', 'Größenlimit'], it: ['capacità minima', 'circonferenza massima', 'limite dimensionale'] },
  tradeOnly: { en: '{band} only', fr: '{band} seule', de: 'nur {band}', it: 'solo {band}' },
  tradeInfeasible: { en: 'No valid loop within your limits', fr: 'Aucune boucle valable avec vos limites', de: 'Keine gültige Loop innerhalb Ihrer Grenzen', it: 'Nessuna loop valida entro i tuoi limiti' },
  tradeInfeasibleCap: { en: 'Needs more than {cmax:g} pF on the lowest band', fr: 'Demande plus de {cmax:g} pF sur la bande la plus basse', de: 'Benötigt mehr als {cmax:g} pF auf dem tiefsten Band', it: 'Richiede più di {cmax:g} pF sulla banda più bassa' },
  tradeScale: { en: 'Colours: red below 15 %, orange 15–35 %, light green 35–50 %, dark green above 50 %, grey = band not covered. They are only a visual aid, not a verdict on whether an antenna is suitable.', fr: 'Couleurs : rouge sous 15 %, orange 15–35 %, vert clair 35–50 %, vert foncé au-dessus de 50 %, gris = bande non couverte. Ce n’est qu’une aide visuelle, pas un verdict sur l’utilité d’une antenne.', de: 'Farben: rot unter 15 %, orange 15–35 %, hellgrün 35–50 %, dunkelgrün über 50 %, grau = Band nicht abgedeckt. Sie sind nur eine optische Hilfe, kein Urteil darüber, ob eine Antenne geeignet ist.', it: 'Colori: rosso sotto il 15 %, arancione 15–35 %, verde chiaro 35–50 %, verde scuro sopra il 50 %, grigio = banda non coperta. Sono solo un aiuto visivo, non un giudizio sull’idoneità di un’antenna.' },
  tradeWarnNote: { en: '⚠ Beyond the 0.1 λ small-loop guideline on the lowest band: the efficiency estimate is less reliable.', fr: '⚠ Au-delà de la règle de petite boucle (0,1 λ) sur la bande la plus basse : le rendement estimé est moins fiable.', de: '⚠ Jenseits der Kleinloop-Faustregel (0,1 λ) auf dem tiefsten Band: Der geschätzte Wirkungsgrad ist weniger zuverlässig.', it: '⚠ Oltre la regola per loop piccole (0,1 λ) sulla banda più bassa: l’efficienza stimata è meno affidabile.' },
  tradePeakNote: { en: 'Peak voltage: the highest value at the edges of the bands covered by that loop.', fr: 'Tension de crête : la valeur la plus élevée aux limites des bandes couvertes par cette boucle.', de: 'Spitzenspannung: der höchste Wert an den Rändern der von dieser Loop abgedeckten Bänder.', it: 'Tensione di picco: il valore più alto ai bordi delle bande coperte da quella loop.' },
  tradeNote: { en: 'Theoretical estimates from the smooth-conductor model. Dashed curve: beyond the 0.1 λ small-loop guideline, so less reliable.', fr: 'Estimations théoriques tirées du modèle de conducteur lisse. Trait pointillé : au-delà de la règle de petite boucle (0,1 λ), donc moins fiable.', de: 'Theoretische Schätzungen aus dem Glattleiter-Modell. Gestrichelt: jenseits der Kleinloop-Faustregel (0,1 λ), daher weniger zuverlässig.', it: 'Stime teoriche dal modello a conduttore liscio. Tratteggio: oltre la regola per loop piccole (0,1 λ), quindi meno affidabile.' },
  tradeNotCovered: { en: 'not covered', fr: 'non couverte', de: 'nicht abgedeckt', it: 'non coperta' },
  analyseThis: { en: 'Fine-tune this loop in Analyse mode →', fr: 'Affiner cette loop en mode Analyse →', de: 'Diese Loop im Analysemodus anpassen →', it: 'Rifinisci questa loop in modalità Analisi →' },
  analyseThisHint: { en: 'Opens “Analyse my loop” with these dimensions, so you can change them (round the diameter, try another tube…).', fr: 'Ouvre « Analyser ma loop » avec ces dimensions pour les modifier (arrondir le diamètre, essayer un autre tube…).', de: 'Öffnet „Meine Loop analysieren“ mit diesen Maßen, um sie zu ändern (Durchmesser runden, anderes Rohr testen …).', it: 'Apre «Analizza la mia loop» con queste dimensioni per modificarle (arrotondare il diametro, provare un altro tubo…).' },
  highestBand: { en: 'Highest band', fr: 'Bande la plus haute', de: 'Höchstes Band', it: 'Banda più alta' },
  capMin: { en: 'Capacitor minimum', fr: 'Capacité minimale', de: 'Minimale Kapazität', it: 'Capacità minima' },
  capMinInfo: {
    en: ['What is the capacitor minimum?', 'A variable capacitor cannot go down to zero: fully open, it still has a minimum capacitance, and leads and the loop gap add a few pF of stray capacitance. On the highest band the loop needs its smallest capacitance. If that is below the capacitor’s minimum, the loop cannot be tuned there. A larger loop needs less capacitance, so this is often what limits the loop size.<br><br>Take the minimum from the capacitor’s data sheet and add a few pF for wiring. Common air and vacuum variables are roughly in the range 5–30 pF. Default 15 pF.'],
    fr: ['Qu’est-ce que la capacité minimale ?', 'Un condensateur variable ne descend pas à zéro : complètement ouvert, il conserve une capacité minimale, et les connexions et la coupure de la loop ajoutent quelques pF de capacité parasite. Sur la bande la plus haute, la loop demande sa plus petite capacité. Si elle est inférieure au minimum du condensateur, la loop ne peut pas y être accordée. Une loop plus grande demande moins de capacité ; c’est donc souvent ce qui limite sa taille.<br><br>Prenez le minimum dans la fiche technique du condensateur et ajoutez quelques pF pour le câblage. Les condensateurs variables à air et sous vide courants se situent environ entre 5 et 30 pF. Valeur par défaut : 15 pF.'],
    de: ['Was ist die minimale Kapazität?', 'Ein Drehkondensator geht nicht bis null: Ganz geöffnet hat er noch eine Minimalkapazität, und Anschlüsse sowie der Loop-Spalt fügen einige pF Streukapazität hinzu. Auf dem höchsten Band braucht die Loop ihre kleinste Kapazität. Liegt diese unter dem Minimum des Kondensators, lässt sich die Loop dort nicht abstimmen. Eine größere Loop braucht weniger Kapazität – daher begrenzt dies oft die Loop-Größe.<br><br>Das Minimum steht im Datenblatt des Kondensators; einige pF für die Verdrahtung dazurechnen. Übliche Luft- und Vakuumdrehkondensatoren liegen etwa im Bereich 5–30 pF. Standardwert 15 pF.'],
    it: ['Che cos’è la capacità minima?', 'Un condensatore variabile non scende a zero: completamente aperto conserva una capacità minima, e collegamenti e interruzione della loop aggiungono alcuni pF di capacità parassita. Sulla banda più alta la loop richiede la capacità più piccola. Se è inferiore al minimo del condensatore, la loop non può essere accordata su quella banda. Una loop più grande richiede meno capacità, perciò questo limita spesso le dimensioni.<br><br>Prendi il minimo dalla scheda tecnica del condensatore e aggiungi alcuni pF per i collegamenti. I comuni variabili ad aria e sottovuoto sono circa tra 5 e 30 pF. Valore predefinito 15 pF.'],
  },
  couplingLoop: { en: 'Coupling loop diameter', fr: 'Diamètre de la loop de couplage', de: 'Durchmesser der Koppelschleife', it: 'Diametro dell’anello di accoppiamento' },
  couplingLength: { en: 'Coupling loop length', fr: 'Longueur de la loop de couplage', de: 'Länge der Koppelschleife', it: 'Lunghezza dell’anello di accoppiamento' },
  couplingHint: { en: 'Rule of thumb: coupling loop diameter about one fifth of the main loop. A starting point: adjust shape and position for the lowest SWR.', fr: 'Règle empirique : diamètre de la loop de couplage environ un cinquième de la loop principale. Point de départ : ajustez forme et position pour le ROS le plus bas.', de: 'Faustregel: Durchmesser der Koppelschleife etwa ein Fünftel der Hauptschleife. Ausgangspunkt: Form und Lage für das niedrigste SWR anpassen.', it: 'Regola empirica: diametro dell’anello di accoppiamento circa un quinto della loop principale. Punto di partenza: regolare forma e posizione per il ROS più basso.' },
  allBands: { en: ['Show all bands', 'Show only my bands'], fr: ['Afficher toutes les bandes', 'Afficher seulement mes bandes'], de: ['Alle Bänder anzeigen', 'Nur meine Bänder anzeigen'], it: ['Mostra tutte le bande', 'Mostra solo le mie bande'] },
  qInfo: {
    en: ['What is Q?', 'Q (quality factor) tells how sharp the loop’s resonance is. The higher the Q, the narrower the bandwidth: with a high Q you have to retune the capacitor every few kHz.<br><br>Bandwidth ≈ frequency / Q. Example: at 7 MHz with Q = 1400, the bandwidth between the −3 dB points is about 5 kHz.<br><br>A high Q does not mean a high efficiency. Losses lower the Q: more loss resistance gives a wider bandwidth but a lower efficiency, so a wide bandwidth is not a good sign by itself.<br><br>Q = 2πfL / R, where R is the sum of the radiation, tube and other loss resistances. Magnetic loops typically have a Q of several hundred to a few thousand.'],
    fr: ['Qu’est-ce que le Q ?', 'Le Q (facteur de qualité) indique à quel point la résonance de la loop est pointue. Plus le Q est élevé, plus la bande passante est étroite : avec un Q élevé, il faut réaccorder le condensateur tous les quelques kHz.<br><br>Bande passante ≈ fréquence / Q. Exemple : à 7 MHz avec Q = 1400, la bande passante entre les points à −3 dB est d’environ 5 kHz.<br><br>Un Q élevé ne signifie pas un bon rendement. Les pertes abaissent le Q : plus de résistance de pertes donne une bande passante plus large, mais un rendement plus faible. Une large bande passante n’est donc pas un bon signe en soi.<br><br>Q = 2πfL / R, où R est la somme des résistances de rayonnement, du tube et des autres pertes. Les loops magnétiques ont typiquement un Q de plusieurs centaines à quelques milliers.'],
    de: ['Was ist Q?', 'Q (Güte) beschreibt, wie scharf die Resonanz der Loop ist. Je höher die Güte, desto schmaler die Bandbreite: Bei hoher Güte muss der Kondensator alle paar kHz nachgestimmt werden.<br><br>Bandbreite ≈ Frequenz / Q. Beispiel: Bei 7 MHz und Q = 1400 beträgt die Bandbreite zwischen den −3-dB-Punkten etwa 5 kHz.<br><br>Hohe Güte bedeutet nicht hohen Wirkungsgrad. Verluste senken die Güte: Mehr Verlustwiderstand ergibt mehr Bandbreite, aber weniger Wirkungsgrad. Eine große Bandbreite ist daher allein kein gutes Zeichen.<br><br>Q = 2πfL / R, wobei R die Summe aus Strahlungs-, Rohr- und sonstigem Verlustwiderstand ist. Magnetloops haben typischerweise eine Güte von einigen Hundert bis einigen Tausend.'],
    it: ['Che cos’è il Q?', 'Il Q (fattore di merito) indica quanto è stretta la risonanza della loop. Più alto è il Q, più stretta è la banda: con un Q alto bisogna riaccordare il condensatore ogni pochi kHz.<br><br>Larghezza di banda ≈ frequenza / Q. Esempio: a 7 MHz con Q = 1400, la banda tra i punti a −3 dB è di circa 5 kHz.<br><br>Un Q alto non significa un’alta efficienza. Le perdite abbassano il Q: più resistenza di perdita dà una banda più larga ma un’efficienza più bassa, quindi una banda larga non è di per sé un buon segno.<br><br>Q = 2πfL / R, dove R è la somma delle resistenze di radiazione, del tubo e delle altre perdite. Le loop magnetiche hanno tipicamente un Q da alcune centinaia a qualche migliaio.'],
  },
  s11Title: { en: 'Theoretical S11 around resonance', fr: 'Courbes S11 théoriques autour de la résonance', de: 'Theoretische S11-Kurven um die Resonanz', it: 'Curve S11 teoriche attorno alla risonanza' },
  s11X: { en: 'Offset from resonance (kHz)', fr: 'Écart à la résonance (kHz)', de: 'Abstand zur Resonanz (kHz)', it: 'Scostamento dalla risonanza (kHz)' },
  s11Note: { en: 'Ideal series resonator, perfectly matched at resonance (S11 → −∞ dB, cut at −40 dB). Real curves are shifted and less deep; their width follows the estimated Q. Dashed: beyond the small-loop limit.', fr: 'Résonateur série idéal, parfaitement adapté à la résonance (S11 → −∞ dB, coupé à −40 dB). Les courbes réelles sont décalées et moins profondes ; leur largeur suit le Q estimé. En tirets : au-delà de la limite de petite loop.', de: 'Idealer Serienresonator, bei Resonanz perfekt angepasst (S11 → −∞ dB, bei −40 dB abgeschnitten). Reale Kurven sind verschoben und weniger tief; ihre Breite folgt der geschätzten Güte. Gestrichelt: jenseits der Kleinloop-Grenze.', it: 'Risonatore serie ideale, perfettamente adattato alla risonanza (S11 → −∞ dB, tagliato a −40 dB). Le curve reali sono spostate e meno profonde; la larghezza segue il Q stimato. Tratteggiate: oltre il limite per loop piccola.' },
  capTypes: { en: ['Vacuum variable capacitor', 'Air variable capacitor'], fr: ['Condensateur variable sous vide', 'Condensateur variable à air'], de: ['Vakuumdrehkondensator', 'Luftdrehkondensator'], it: ['Condensatore variabile sottovuoto', 'Condensatore variabile ad aria'] },
  resultDesign: {
    en: 'Suggested loop diameter: {diameter:.3f} m\nTube outside diameter: {tube:g} mm\nEstimated efficiency at {freq:g} MHz: {eff:pct}% ({eff:db} dB)\nCapacitor range needed: {crange}',
    fr: 'Diamètre de loop suggéré : {diameter:.3f} m\nDiamètre extérieur du tube : {tube:g} mm\nRendement estimé à {freq:g} MHz : {eff:pct} % ({eff:db} dB)\nPlage de capacité nécessaire : {crange}',
    de: 'Vorgeschlagener Loop-Durchmesser: {diameter:.3f} m\nRohr-Außendurchmesser: {tube:g} mm\nGeschätzter Wirkungsgrad bei {freq:g} MHz: {eff:pct} % ({eff:db} dB)\nBenötigter Kapazitätsbereich: {crange}',
    it: 'Diametro loop suggerito: {diameter:.3f} m\nDiametro esterno del tubo: {tube:g} mm\nEfficienza stimata a {freq:g} MHz: {eff:pct}% ({eff:db} dB)\nIntervallo di capacità necessario: {crange}',
  },
  reasonCap: { en: 'Size limited by the capacitor minimum: {cmin:g} pF needed on {fhigh:g} MHz.', fr: 'Taille limitée par la capacité minimale : {cmin:g} pF nécessaires sur {fhigh:g} MHz.', de: 'Größe begrenzt durch die minimale Kapazität: {cmin:g} pF auf {fhigh:g} MHz.', it: 'Dimensioni limitate dalla capacità minima: {cmin:g} pF necessari su {fhigh:g} MHz.' },
  reasonQuarter: { en: 'Size limited by the maximum circumference of {frac} λ at {freq:g} MHz.', fr: 'Taille limitée par la circonférence maximale de {frac} λ à {freq:g} MHz.', de: 'Größe begrenzt durch den maximalen Umfang von {frac} λ bei {freq:g} MHz.', it: 'Dimensioni limitate dalla circonferenza massima di {frac} λ a {freq:g} MHz.' },
  maxCirc: { en: 'Maximum circumference', fr: 'Circonférence maximale', de: 'Maximaler Umfang', it: 'Circonferenza massima' },
  maxCircOptions: { en: ['0.1 λ (conservative)', '0.25 λ (practical)'], fr: ['0,1 λ (prudent)', '0,25 λ (pratique)'], de: ['0,1 λ (vorsichtig)', '0,25 λ (praxisnah)'], it: ['0,1 λ (prudente)', '0,25 λ (pratico)'] },
  warnOptimistic: { en: '⚠ Above the 0.1 λ small-loop guideline at {freq:g} MHz: the efficiency estimate is optimistic.', fr: '⚠ Au-delà de la règle de petite loop (0,1 λ) à {freq:g} MHz : le rendement estimé est optimiste.', de: '⚠ Über der Kleinloop-Faustregel (0,1 λ) bei {freq:g} MHz: Der geschätzte Wirkungsgrad ist optimistisch.', it: '⚠ Oltre la regola per loop piccola (0,1 λ) a {freq:g} MHz: l’efficienza stimata è ottimistica.' },
  warnCapMin: { en: '⚠ On {fhigh:g} MHz the loop needs {c} pF, below your capacitor minimum of {cmin:g} pF: it cannot be tuned there.', fr: '⚠ Sur {fhigh:g} MHz, la loop demande {c} pF, moins que la capacité minimale de {cmin:g} pF : elle ne peut pas y être accordée.', de: '⚠ Auf {fhigh:g} MHz braucht die Loop {c} pF, weniger als die minimale Kapazität von {cmin:g} pF: Dort ist sie nicht abstimmbar.', it: '⚠ Su {fhigh:g} MHz la loop richiede {c} pF, meno della capacità minima di {cmin:g} pF: non può essere accordata.' },
  noValidHint: { en: 'Try a lower highest band, a capacitor with a smaller minimum or a larger size limit.', fr: 'Essayez une bande la plus haute plus basse, un condensateur à capacité minimale plus faible ou une limite de taille plus grande.', de: 'Versuchen Sie ein niedrigeres höchstes Band, einen Kondensator mit kleinerer Minimalkapazität oder ein größeres Größenlimit.', it: 'Prova una banda più alta inferiore, un condensatore con capacità minima più bassa o un limite dimensionale maggiore.' },
  legendCapLow: { en: 'Below the capacitor minimum (at least at the top of the band): this capacitor cannot tune the whole band.', fr: 'Sous la capacité minimale (au moins en haut de bande) : ce condensateur ne peut pas accorder toute la bande.', de: 'Unter der minimalen Kapazität (mindestens am oberen Bandende): dieser Kondensator kann nicht das ganze Band abstimmen.', it: 'Sotto la capacità minima (almeno in cima alla banda): questo condensatore non può accordare tutta la banda.' },
  legendStar: { en: 'Beyond the small-loop limit (circumference > 0.1 λ): estimate less reliable.', fr: 'Au-delà de la limite de petite loop (circonférence > 0,1 λ) : estimation moins fiable.', de: 'Jenseits der Kleinloop-Grenze (Umfang > 0,1 λ): Schätzung weniger zuverlässig.', it: 'Oltre il limite per loop piccola (circonferenza > 0,1 λ): stima meno affidabile.' },
  legendDash: { en: 'No positive tuning capacitance predicted: the loop cannot be tuned to this band.', fr: 'Aucune capacité d’accord positive prévue : la loop ne peut pas être accordée sur cette bande.', de: 'Keine positive Abstimmkapazität vorhergesagt: Die Loop lässt sich auf diesem Band nicht abstimmen.', it: 'Nessuna capacità di accordo positiva prevista: la loop non può essere accordata su questa banda.' },
};

const REPO_URL = 'https://github.com/hb9iiu/hb9iiu-mla-designer';

const LINKS = {
  vk3cpuEq: ['VK3CPU — calculator equations', 'https://miguelvaca.github.io/vk3cpu/magloop_equations.html'],
  vk3cpuCalc: ['VK3CPU — calculator and notes', 'https://miguelvaca.github.io/vk3cpu/magloop.html'],
  ww: ['Wireless World, August 1981 — radiation resistance, Appendix 2', 'https://www.worldradiohistory.com/UK/Wireless-World/80s/Wireless-World-1981-08.pdf#page=40'],
  arrlEsr: ['ARRL product review — capacitor ESR', 'https://www.arrl.org/files/file/ProductReviewsForDeb/2024/pr052024%20.pdf#page=3'],
  balanis: ['Balanis, Antenna Theory, p. 246', 'https://www.daskalakispiros.com/files/Ebooks/_Constantine_A._Balanis_Antenna_Theory_Analysis_and_Design%2C_3rd_Edition__2005.pdf#page=260'],
  qst: ['ARRL / QST', 'https://www.arrl.org/files/file/Courses/EC-009/QST_Sep_1995_p33-36%20%282%29.pdf#page=3'],
  upc: ['Universitat Politècnica de Catalunya', 'https://upcommons.upc.edu/bitstream/handle/2117/182110/qt1314_ca_l3p1_electromagnetic_waves.pdf#page=30'],
};

// ---------- helpers ----------

/** Python-style '{name:.3f}' / '{name:g}' placeholders used in the translation strings. */
function fmt(template, values) {
  return template.replace(/\{(\w+)(?::([^}]*))?\}/g, (_, key, spec) => {
    const v = values[key];
    if (spec && /^\.\d+f$/.test(spec)) return localNumber(v.toFixed(Number(spec.slice(1, -1))));
    if (spec === 'g') return g(v);
    if (spec === 'pct' || spec === 'sig') return pct(v);
    if (spec === 'db') return db(v);
    return String(v);
  });
}
/** Efficiency (%) as dB relative to a lossless antenna, e.g. 32 % → −4.9. */
const localNumber = (text) => lang() === 'en' ? String(text) : String(text).replace('.', ',');
const db = (v) => localNumber((10 * Math.log10(v / 100)).toFixed(1).replace('-', '−').replace(/^−0\.0$/, '0.0'));
/** Capacitance always as whole picofarads. */
const pf = (v) => (v < 0.5 ? '<1' : v.toFixed(0));
const g = (v) => localNumber(String(parseFloat(Number(v).toPrecision(6))));
/** Efficiency with about two significant digits: 98, 32, 3.9, 0.4, 0.04 — the model isn't more precise than that. */
function pct(v) {
  if (v >= 9.95) return String(Math.round(v));
  if (v >= 0.95) return localNumber(v.toFixed(1));
  return localNumber(String(parseFloat(v.toPrecision(2))));
}

/** Value of a number field, kept within its min/max. Out-of-range input is reported by checkInputs() first. */
function readNumber(el) {
  let v = parseFloat(el.value);
  const lo = parseFloat(el.min), hi = parseFloat(el.max);
  if (!Number.isFinite(v)) v = lo;
  return Math.min(hi, Math.max(lo, v));
}

/** Number fields that matter for the current mode and options. */
function activeNumberFields() {
  const ids = ['cap-min', 'cap-max', 'loss', 'power'];
  if (state.mode === 'analyse') ids.push('loop-diameter', 'tube-diameter');
  else {
    if ($('size-limit').checked) ids.push('max-diameter');
    if ($('max-tube').value === '') ids.push('custom-tube');
  }
  return ids.map($);
}

/**
 * Flags empty or out-of-range number fields. If there is one, shows what is allowed instead of a result,
 * dims the charts (they still show the last valid loop) and returns false.
 */
function checkInputs() {
  let message = null;
  for (const el of document.querySelectorAll('.form input[type="number"]')) el.classList.remove('invalid');
  for (const el of activeNumberFields()) {
    if (el.id === 'cap-max' && el.value.trim() === '') continue; // optional: empty means no limit
    const v = Number(el.value);
    let lo = parseFloat(el.min);
    const hi = parseFloat(el.max);
    if (el.id === 'cap-max') lo = Math.max(lo, readNumber($('cap-min'))); // the maximum can't be below the minimum
    if (el.value.trim() !== '' && Number.isFinite(v) && v >= lo && v <= hi) continue;
    el.classList.add('invalid');
    if (message === null) {
      const label = document.querySelector(`label[for="${el.id}"]`).textContent;
      const unit = el.parentElement.querySelector('span').textContent;
      message = fmt(ui('inputRange'), { label, min: g(lo), max: g(hi), unit });
    }
  }
  if (message === null) return true;
  $('result').textContent = message;
  $('analyse-this').hidden = true;
  $('chart-page').classList.add('stale');
  $('trade-content').classList.add('stale');
  return false;
}

const lang = () => $('language').value;
const t = (key) => D[lang()][key];
const ui = (key) => UI[key][lang()];

// mode: 'design' | 'analyse'
// design: best loop found by the last search (Design mode), [diameter, tube]
// shown: loop currently drawn in the charts (either mode), [diameter, tube]
// allBands: band table shows all bands, not only the user's range
const state = { mode: 'design', design: null, comparison: null, shown: null, allBands: false };

const PLOT_CONFIG = { responsive: true, displaylogo: false, modeBarButtonsToRemove: ['select2d', 'lasso2d'] };
const baseLayout = () => ({
  paper_bgcolor: '#142735',
  plot_bgcolor: '#142735',
  font: { family: 'Segoe UI, system-ui, sans-serif', color: '#b8cdd6', size: 13 },
  margin: { l: 60, r: 20, t: 16, b: 50 },
  hoverlabel: { bgcolor: '#1c3644', bordercolor: '#57bfb9', font: { color: '#f0fafb' } },
  xaxis: { gridcolor: 'rgba(184,205,214,0.15)', zeroline: false },
  yaxis: { gridcolor: 'rgba(184,205,214,0.15)', zeroline: false },
});

// ---------- setup ----------

function init() {
  for (const [band, f, top] of BANDS) {
    $('frequency').add(new Option(`${band} (${g(f)}–${g(top)} MHz)`, f));
    $('highest').add(new Option(`${band} (${g(f)}–${g(top)} MHz)`, f));
  }
  $('frequency').selectedIndex = 3;
  $('highest').selectedIndex = 9; // 10 m
  syncHighest();

  const saved = localStorage.getItem('mla-lang');
  const browser = (navigator.language || 'en').slice(0, 2);
  $('language').value = saved || (D[browser] ? browser : 'en');

  populateTubes();

  $('language').addEventListener('change', () => { localStorage.setItem('mla-lang', lang()); updateLanguage(); });
  // After a first design, every input change updates the result immediately (no button needed).
  // Number fields also update while typing, after a short pause.
  $('material').addEventListener('change', () => { populateTubes(); inputChanged(); });
  for (const id of ['frequency', 'highest', 'max-circ', 'size-limit', 'max-tube']) {
    $(id).addEventListener('change', inputChanged);
  }
  for (const id of ['cap-min', 'cap-max', 'max-diameter', 'custom-tube', 'loss', 'loop-diameter', 'tube-diameter']) onNumberEdit($(id), inputChanged);
  // Power only affects the capacitor voltage, never the best design: redraw without searching.
  onNumberEdit($('power'), () => { if (checkInputs()) redraw(); });
  $('find').addEventListener('click', () => {
    findDesign();
    // On a narrow screen the results are below the form: bring the summary into view.
    if (window.matchMedia('(max-width: 850px)').matches) $('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  for (const btn of document.querySelectorAll('[data-mode]')) btn.addEventListener('click', () => setMode(btn.dataset.mode));
  $('analyse-this').addEventListener('click', () => {
    const [diameter, tube] = state.design;
    $('loop-diameter').value = diameter.toFixed(3);
    $('tube-diameter').value = tube;
    setMode('analyse');
  });
  $('swr').addEventListener('change', refreshBandwidth);
  $('pdf-report').addEventListener('click', printReport);
  $('all-bands').addEventListener('click', () => {
    state.allBands = !state.allBands;
    $('all-bands').textContent = ui('allBands')[state.allBands ? 1 : 0];
    redraw();
  });

  for (const tab of document.querySelectorAll('.tab')) tab.addEventListener('click', () => showTab(tab.dataset.tab));

  $('loss-info').addEventListener('click', () => { const [title, text] = LOSS_INFO[lang()]; showInfo(title, text, [LINKS.arrlEsr, LINKS.vk3cpuCalc]); });
  $('max-circ-info').addEventListener('click', showLimitInfo);
  $('q-info').addEventListener('click', () => { const [title, text] = ui('qInfo'); showInfo(title, text, []); });
  $('cap-min-info').addEventListener('click', () => {
    const [title, text] = ui('capMinInfo');
    const [vacuum, air] = ui('capTypes');
    const photos = `<div class="photos">
      <figure><img src="assets/vacuum-capacitor.png" alt="${vacuum}"><figcaption>${vacuum}</figcaption></figure>
      <figure><img src="assets/air-capacitor.png" alt="${air}"><figcaption>${air}</figcaption></figure>
    </div>`;
    showInfo(title, photos + text, []);
  });
  $('bw-info').addEventListener('click', () => { const b = BW_TEXT[lang()]; showInfo(b[4], b[5], []); });

  syncOptionalFields();
  $('empty-lang').appendChild(document.querySelector('.lang-select'));
  updateLanguage();
  $('result').textContent = ui('initial');
}

/** Runs handler after a short pause while typing, and at once on Enter, spinner arrows or leaving the field. */
function onNumberEdit(el, handler) {
  let timer = null;
  el.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(handler, 500); });
  el.addEventListener('change', () => { clearTimeout(timer); handler(); });
}

/** Show "Maximum available diameter" and "Custom tube diameter" only when they apply. */
function syncOptionalFields() {
  const show = (id, visible) => {
    $(id).disabled = !visible;
    $(id).parentElement.hidden = !visible;
    document.querySelector(`label[for="${id}"]`).hidden = !visible;
  };
  show('max-diameter', $('size-limit').checked);
  show('custom-tube', $('max-tube').value === '');
}

function populateTubes() {
  const material = Number($('material').value);
  const sizes = TUBES[material];
  const select = $('max-tube');
  select.innerHTML = '';
  for (const s of sizes) select.add(new Option(`${s} mm`, s));
  select.add(new Option(t('custom'), ''));
  select.value = material === 0 ? 22 : 20;
}

function updateLanguage() {
  document.documentElement.lang = lang();
  $('subtitle').textContent = ui('subtitle');
  const analysing = state.mode === 'analyse';
  $('heading').textContent = analysing ? ui('headingAnalyse') : t('heading');
  $('intro').textContent = analysing ? ui('introAnalyse') : '';
  $('intro').hidden = !analysing; // in Design mode the welcome page explains the idea
  $('step1').textContent = ui('step1');
  renderTheory(lang());
  $('pdf-report').textContent = ui('report').button;
  $('pdf-report').title = ui('report').hint;
  $('th-amps').title = ui('currentHint');
  $('step2').textContent = ui('step2')[analysing ? 1 : 0];
  $('step3').textContent = ui('step3')[analysing ? 1 : 0];
  $('step4').textContent = ui('step4');
  $('mode-design').textContent = ui('modeDesign');
  $('mode-analyse').textContent = ui('modeAnalyse');
  $('lbl-loop-diameter').textContent = SCHEMATIC[lang()][2];
  $('lbl-tube-diameter').textContent = SCHEMATIC[lang()][3];
  $('analyse-this').textContent = ui('analyseThis');
  $('analyse-this').title = ui('analyseThisHint');
  const [l0, l1, l2] = ui('labels');
  $('lbl-frequency').textContent = l0;
  $('lbl-highest').textContent = ui('highestBand');
  $('lbl-max-circ').textContent = ui('maxCirc');
  ui('maxCircOptions').forEach((text, i) => { $('max-circ').options[i].text = text; });
  $('max-circ-info').title = t('why');
  $('lbl-cap-min').textContent = ui('capMin');
  $('lbl-cap-max').textContent = ui('capMax');
  $('cap-max').placeholder = ui('noLimit');
  $('cap-min-info').title = ui('capMinInfo')[0];
  $('cap-min-info').setAttribute('aria-label', ui('capMinInfo')[0]);
  $('legend-cap-low').textContent = ui('legendCapLow');
  $('s11-title').textContent = ui('s11Title');
  $('s11-note').textContent = ui('s11Note');
  $('q-info').textContent = ui('qInfo')[0];
  $('all-bands').textContent = ui('allBands')[state.allBands ? 1 : 0];
  $('lbl-size-limit').textContent = l1;
  $('lbl-max-diameter').textContent = l2;
  $('lbl-material').textContent = t('material');
  $('lbl-max-tube').textContent = t('max_tube');
  $('lbl-custom-tube').textContent = t('custom_tube');
  $('material').options[0].text = t('copper');
  $('material').options[1].text = t('aluminium');
  const tubes = $('max-tube');
  tubes.options[tubes.options.length - 1].text = t('custom');
  $('lbl-loss').textContent = LOSS_LABEL[lang()];
  $('loss-info').title = LOSS_INFO[lang()][0];
  $('loss-info').setAttribute('aria-label', LOSS_INFO[lang()][0]);
  const vt = VOLTAGE_TEXT[lang()];
  $('lbl-power').textContent = vt[0];
  $('voltage-title').textContent = vt[1];
  $('voltage-note').textContent = vt[2];
  $('loss-note').textContent = t('loss_note');
  $('find').textContent = t('button');
  $('chart-title').textContent = t('title');
  $('description').textContent = t('description');
  $('tabbtn-chart').textContent = ui('chartTab');
  $('tabbtn-trade').textContent = ui('tradeTab');
  const bw = BW_TEXT[lang()];
  $('tabbtn-bw').textContent = bw[0];
  $('lbl-swr').textContent = bw[1];
  $('bw-intro').textContent = ui('bwIntro');
  $('bw-note').textContent = bw[3];
  $('bw-info').textContent = bw[4];
  $('empty-title').textContent = ui('emptyTitle');
  $('empty-description').textContent = ui('emptyDesc');
  const w = ui('welcome');
  $('welcome-lead').textContent = w.lead;
  $('welcome-points').innerHTML = w.points.map(([icon, title, text]) =>
    `<div class="welcome-card"><div class="welcome-icon" aria-hidden="true">${icon}</div><h3>${title}</h3><p>${text}</p></div>`).join('');
  $('welcome-note').textContent = w.note;
  $('th-band').textContent = t('table_band');
  $('th-eff').textContent = t('efficiency');
  $('legend-star').textContent = ui('legendStar');
  $('legend-dash').textContent = ui('legendDash');
  $('explanation').textContent = ui('explanation');
  $('app-footer').innerHTML = `<a href="${REPO_URL}/issues" target="_blank" rel="noopener">${ui('feedback')}</a><br>`
    + `© 2026 HB9IIU · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a> · <a href="${REPO_URL}" target="_blank" rel="noopener">GitHub</a>`;

  // Keep the current result and redraw it in the new language.
  redraw();
}

/** Redraw whatever is current (after a language or power change, or a mode switch). */
function redraw() {
  if (!checkInputs()) return;
  if (state.mode === 'analyse') { analyse(); return; }
  if (state.design) showDesignResult();
  else if (state.comparison) { const info = noValidInfo(); clearResults(`${info.title}\n${info.lines.join('\n')}`, info); } // searched before but nothing fitted
  else clearResults(ui('initial'));
  drawTradeoffs();
}

/** Any design input changed: re-run the search if a design is already shown. */
/** The highest band can't be below the lowest band. */
function syncHighest() {
  const low = parseFloat($('frequency').value);
  for (const opt of $('highest').options) opt.disabled = parseFloat(opt.value) < low;
  if (parseFloat($('highest').value) < low) $('highest').value = $('frequency').value;
}

/** The band range and capacitor minimum, read from the form. */
function tuningInputs() {
  return { freq: parseFloat($('frequency').value), fHigh: bandTop(parseFloat($('highest').value)), cMin: readNumber($('cap-min')) };
}

/** e.g. "18 pF (21 MHz) – 132 pF (7 MHz)", or a single value for a single band. */
function capRange(capLow, capHigh, freq, fHigh) {
  const one = (c, f) => (c > 0 ? `${pf(c)} pF` : ui('notTunable')) + (fHigh !== freq ? ` (${g(f)} MHz)` : '');
  return fHigh === freq ? one(capLow, freq) : `${one(capHigh, fHigh)} – ${one(capLow, freq)}`;
}

function inputChanged() {
  syncHighest();
  syncOptionalFields();
  if (!checkInputs()) return;
  if (state.mode === 'analyse') analyse();
  else if (state.comparison) findDesign(); // only after a first search
  else redraw(); // clears an earlier input message
}

function clearResults(message, noValid) {
  state.shown = null;
  $('result').textContent = message;
  $('analyse-this').hidden = true;
  $('chart-page').hidden = true;
  $('empty').hidden = false;
  $('description').hidden = !$('empty').hidden;
  $('empty-title').textContent = noValid ? noValid.title : ui('emptyTitle');
  $('empty-description').textContent = noValid ? noValid.lines.join('\n') : ui('emptyDesc');
  $('empty-description').classList.toggle('no-valid', Boolean(noValid));
  $('empty-lang').appendChild(document.querySelector('.lang-select'));
  $('step4').parentElement.classList.toggle('pending', true);
  drawSchematic(null);
  Plotly.purge('plot-bw');
  Plotly.purge('plot-s11');
}

function setMode(mode) {
  state.mode = mode;
  document.body.classList.toggle('mode-analyse', mode === 'analyse');
  if (mode === 'analyse' && !$('tab-trade').hidden) showTab('tab-chart'); // the trade-offs tab belongs to Design mode
  document.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  updateLanguage(); // sets heading/intro for the mode and redraws
  // Band, material or loss may have changed while analysing: search again with the current inputs.
  if (mode === 'design' && state.comparison) findDesign();
}

// ---------- analyse an existing loop ----------

function analyse() {
  if (!checkInputs()) return;
  const diameter = readNumber($('loop-diameter'));
  const tube = readNumber($('tube-diameter'));
  let info;
  try { info = displayDesign(diameter, tube); } catch { clearResults(ui('analyseInvalid')); return; }
  const { freq, design, upperFreq, capHigh, fHigh, cMin } = info;
  const warnings = [];
  if (freq > upperFreq) warnings.push(ui('warnBeyond'));
  if (!(capHigh > 0)) warnings.push(`⚠ ${g(fHigh)} MHz: ${ui('legendDash')}`);
  else if (capHigh < cMin) warnings.push(fmt(ui('warnCapMin'), { fhigh: fHigh, c: pf(capHigh), cmin: cMin }));
  const needLow = design.capacitance[0];
  if (needLow > capMaxValue()) warnings.push(fmt(ui('warnCapMax'), { flow: freq, c: pf(needLow), cmax: capMaxValue() }));
  if (diameter < 10 * tube / 1000) warnings.push(ui('warnThick'));
  $('result').textContent = fmt(ui('analyseResult'), {
    diameter, tube, freq, eff: design.efficiency[0], limit: upperFreq,
    crange: capRange(design.capacitance[0], capHigh, freq, fHigh),
  }) + lengthAndWavelength(info) + (warnings.length ? '\n\n' + warnings.join('\n') : '');
}

function lengthAndWavelength({ freq, perimeter }) {
  const ratio = perimeter * freq * 1e6 / C0;
  return fmt(PIPE_LENGTH[lang()], { length: perimeter }) + fmt(CIRC_WAVELENGTH[lang()], { freq, ratio, percent: 100 * ratio });
}

function showTab(id) {
  document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
  document.querySelectorAll('.pane').forEach((p) => { p.hidden = p.id !== id; });
  // Plots drawn while hidden need a resize once visible.
  for (const plot of document.querySelectorAll(`#${id} .js-plotly-plot`)) Plotly.Plots.resize(plot);
}

// ---------- design search ----------

/**
 * Finds the loop with the highest efficiency on the lowest band that
 *  - still needs at least the capacitor minimum on the highest band,
 *  - has a circumference of at most 0.25 λ on the lowest band (practical maximum),
 *  - fits the size limit (if set) and is at least 10× the tube diameter.
 * Efficiency grows and the required capacitance shrinks as the loop gets bigger, so for each
 * tube the best loop is the largest one that still meets the capacitor minimum (found by bisection).
 */
function findDesign() {
  if (!checkInputs()) return;
  const { freq, fHigh, cMin } = tuningInputs();
  const result = searchDesign(freq, fHigh, cMin);
  state.comparison = { unrestricted: result.unrestricted };
  if (result.best === null) {
    state.design = null;
    const info = noValidInfo();
    clearResults(`${info.title}\n${info.lines.join('\n')}`, info); // don't leave a stale design on screen
    drawTradeoffs();
    return;
  }
  state.design = [result.best.diameter, result.best.tube];
  state.reason = result.best.reason;
  // Limited by the capacitor minimum: show what the next lower highest band would give.
  state.suggestion = null;
  if (result.best.reason === 'cap') {
    const i = BANDS.findIndex((b) => b[1] === parseFloat($('highest').value));
    const lower = BANDS[i - 1];
    if (i > 0 && lower[1] >= freq) {
      const alt = searchDesign(freq, bandTop(lower[1]), cMin).best;
      if (alt && alt.eff > result.best.eff) state.suggestion = { band: lower[0], diam: alt.diameter, eff: alt.eff };
    }
  }
  showDesignResult();
  drawTradeoffs();
}

/** The best loop (and the best without a size limit) for a band range, with the other inputs from the form. */
function searchDesign(freq, fHigh, cMin, cMaxOverride) {
  const material = Number($('material').value);
  const conductivity = CONDUCTIVITY[material];
  const loss = readNumber($('loss'));
  const custom = $('max-tube').value === '';
  const limit = custom ? readNumber($('custom-tube')) : Number($('max-tube').value);
  const tubes = TUBES[material].filter((s) => s <= limit);
  if (custom && !tubes.includes(limit)) tubes.push(limit);
  const circFraction = parseFloat($('max-circ').value); // 0.1 λ (conservative) or 0.25 λ (practical)
  const quarterLimit = circFraction * C0 / (Math.PI * freq * 1e6); // diameter at that circumference

  const tunes = (diameter, tube) => {
    try {
      const r = calculate(diameter, tube, conductivity, loss, [freq, fHigh]);
      return r.capacitance[0] > 0 && r.capacitance[1] >= cMin;
    } catch { return false; }
  };

  // Optional capacitor maximum: the loop needs its largest capacitance at the bottom of the lowest band.
  const cMax = cMaxOverride === undefined ? capMaxValue() : cMaxOverride;
  let capMaxHit = false;

  const bestFor = (maximum, sizeLimited) => {
    let best = null;
    const upper = Math.min(maximum, quarterLimit);
    for (const tube of tubes) {
      const lower = Math.max(0.04, tube / 1000 * 10);
      if (upper < lower || !tunes(lower, tube)) continue;
      let diameter, reason;
      if (tunes(upper, tube)) {
        diameter = upper;
        reason = sizeLimited && maximum < quarterLimit ? 'size' : 'quarter';
      } else {
        let lo = lower, hi = upper;
        for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (tunes(mid, tube)) lo = mid; else hi = mid; }
        diameter = lo;
        reason = 'cap';
      }
      const atLowest = calculate(diameter, tube, conductivity, loss, [freq]);
      // A bigger loop needs less capacitance, so if the best loop still needs more than the maximum, no smaller one can work.
      if (atLowest.capacitance[0] > cMax) { capMaxHit = true; continue; }
      const eff = atLowest.efficiency[0];
      if (best === null || eff > best.eff) best = { eff, diameter, tube, reason };
    }
    return best;
  };

  const limited = $('size-limit').checked;
  const best = limited ? bestFor(readNumber($('max-diameter')), true) : bestFor(Infinity, false);
  const unrestricted = limited ? bestFor(Infinity, false) : best;
  return { best, unrestricted, capMaxHit, tubes, limit, quarterLimit };
}

/** Why no loop fits and what to change: { title, lines }. Used in the summary and in the main panel. */
function noValidInfo() {
  const { freq, fHigh, cMin } = tuningInputs();
  const material = Number($('material').value);
  const conductivity = CONDUCTIVITY[material];
  const loss = readNumber($('loss'));
  const cMax = capMaxValue();
  const advice = [];
  const intro = [];

  const free = searchDesign(freq, fHigh, cMin, Infinity); // the same search without the capacitor maximum
  if (free.best) {
    // It would work with a bigger capacitor: say how big.
    const need = Math.ceil(calculate(free.best.diameter, free.best.tube, conductivity, loss, [freq]).capacitance[0]);
    intro.push(fmt(ui('noValidNeed'), { flow: freq, c: need, cmax: cMax }));
    advice.push(fmt(ui('tryCapMax'), { c: need }));
  } else {
    // Even the smallest loop can't be tuned on the highest band: the capacitor minimum must be lower.
    let most = 0;
    for (const tube of free.tubes) {
      try { most = Math.max(most, calculate(Math.max(0.04, tube / 100), tube, conductivity, loss, [fHigh]).capacitance[0]); } catch { /* skip */ }
    }
    if (most > 0 && most < cMin) advice.push(fmt(ui('tryCapMin'), { c: Math.floor(most) }));
  }

  // The largest highest band that does work with the current limits (skipping absurd results: under 0.1 % is not a real suggestion).
  const i = BANDS.findIndex((b) => b[1] === parseFloat($('highest').value));
  for (let k = i - 1; k >= 0 && BANDS[k][1] >= freq; k--) {
    const alt = searchDesign(freq, BANDS[k][2], cMin).best;
    if (alt && alt.eff >= 0.1) { advice.push(fmt(ui('tryHighest'), { band: BANDS[k][0], diam: alt.diameter, eff: alt.eff, freq })); break; }
  }

  const lines = [...intro];
  if (advice.length) lines.push(ui('tryIntro'), ...advice);
  else lines.push(ui('noValidHint'));
  return { title: t('no_valid'), lines };
}

/** Optional capacitor maximum (pF): empty means no limit. */
function capMaxValue() {
  const v = parseFloat($('cap-max').value);
  return Number.isFinite(v) ? v : Infinity;
}

function showDesignResult() {
  const info = displayDesign(...state.design);
  const { diameter, tube, freq, design, upperFreq, capHigh, fHigh, cMin } = info;
  const { unrestricted } = state.comparison;
  const notes = [];
  if (state.reason === 'size') {
    if (unrestricted) notes.push(fmt(ui('sizeApplied'), { diam: unrestricted.diameter, eff: unrestricted.eff }));
  } else if (state.reason === 'cap') {
    notes.push(fmt(ui('reasonCap'), { cmin: cMin, fhigh: fHigh }));
    if (state.suggestion) notes.push(fmt(ui('capSuggest'), { ...state.suggestion, freq }));
  } else {
    const frac = $('max-circ').value.replace('.', lang() === 'en' ? '.' : ',');
    notes.push(fmt(ui('reasonQuarter'), { freq, frac }));
  }
  if (freq > upperFreq * 1.0001) notes.push(fmt(ui('warnOptimistic'), { freq }));
  $('result').textContent = BEST_LABELS[lang()][1]
    + fmt(ui('resultDesign'), { diameter, tube, freq, eff: design.efficiency[0], crange: capRange(design.capacitance[0], capHigh, freq, fHigh) })
    + lengthAndWavelength(info)
    + '\n\n' + notes.join('\n');
  $('analyse-this').hidden = false;
}

// ---------- results ----------

/** Draws charts, table and loop drawing for a given loop. Throws if the dimensions are invalid. */
function displayDesign(diameter, tube) {
  const L = lang();
  const freq = parseFloat($('frequency').value);
  const material = Number($('material').value);
  const conductivity = CONDUCTIVITY[material];
  const loss = readNumber($('loss'));
  const power = readNumber($('power'));

  const { fHigh, cMin } = tuningInputs();
  const design = calculate(diameter, tube, conductivity, loss, [freq]); // throws before anything is drawn
  const capHigh = calculate(diameter, tube, conductivity, loss, [fHigh]).capacitance[0];
  state.shown = [diameter, tube];
  $('empty').hidden = true;
  $('description').hidden = !$('empty').hidden;
  document.querySelector('.main-header').appendChild(document.querySelector('.lang-select'));
  $('step4').parentElement.classList.toggle('pending', false);
  $('chart-page').hidden = false;
  $('chart-page').classList.remove('stale');
  drawSchematic([diameter, tube, $('material').selectedOptions[0].text]);

  const { perimeter, inductance } = design;
  const upperFreq = 0.1 * C0 / (perimeter * 1e6);
  const chartMax = Math.max(30.0, freq * 2);
  const chartMin = Math.min(1.8, freq * 0.5);
  const freqs = linspace(chartMin, chartMax, 600);
  const sweep = calculate(diameter, tube, conductivity, loss, freqs);

  // Usable only where the loop can be tuned: required capacitance positive and at least the capacitor minimum.
  const canTune = (c) => c > 0 && c >= cMin;
  const tunable = Array.from(sweep.capacitance, canTune);

  // Capacitor voltage: Vrms = sqrt(P/R) * XL.
  const rms = freqs.map((f, i) => {
    if (!tunable[i]) return null;
    const resistance = sweep.radiation[i] * 100 / sweep.efficiency[i];
    return Math.sqrt(power / resistance) * (2 * Math.PI * f * 1e6 * inductance) / 1000;
  });
  const peak = rms.map((v) => (v === null ? null : v * Math.SQRT2));
  const cap = Array.from(sweep.capacitance, (c) => (canTune(c) ? c : null));
  // Efficiency: solid where tunable, faint dotted where not (sharing the boundary point so the line is continuous).
  const effOk = Array.from(sweep.efficiency, (e, i) => (tunable[i] ? e : null));
  const effOut = Array.from(sweep.efficiency, (e, i) => (!tunable[i] || (i + 1 < freqs.length && !tunable[i + 1]) ? e : null));

  // Highest peak voltage over the user's bands, checking both edges of every band (voltage often rises across a band,
  // so the worst case can sit at an upper edge), where the loop can be tuned. Computed directly so it is exact even if
  // the highest band lies outside the plotted range.
  const rangeFreqs = [...new Set([freq, fHigh, ...BANDS.filter((b) => b[1] >= freq && b[1] <= fHigh).flatMap((b) => [b[1], b[2]])])];
  const inRange = calculate(diameter, tube, conductivity, loss, rangeFreqs);
  let maxF = null, maxKv = -1;
  rangeFreqs.forEach((f, i) => {
    if (!canTune(inRange.capacitance[i])) return;
    const resistance = inRange.radiation[i] * 100 / inRange.efficiency[i];
    const kv = Math.sqrt(power / resistance) * (2 * Math.PI * f * 1e6 * inductance) * Math.SQRT2 / 1000;
    if (kv > maxKv) { maxKv = kv; maxF = f; }
  });

  // Band markers and table.
  const labels = MARKER_INFO[L];
  const effMarkers = { x: [], y: [], text: [], color: [] };
  const capMarkers = { x: [], y: [], text: [] };
  const tbody = $('band-table').tBodies[0];
  tbody.innerHTML = '';
  for (const [bandName, bandFreq, bandEnd] of BANDS) {
    const onChart = bandFreq >= chartMin && bandFreq <= chartMax;
    const inRange = bandFreq >= freq && bandFreq <= fHigh; // the user's bands
    const inTable = inRange || (state.allBands && onChart);
    if (!onChart && !inTable) continue;
    const r = calculate(diameter, tube, conductivity, loss, [bandFreq]);
    const value = r.efficiency[0], bandCap = r.capacitance[0];
    const beyond = bandFreq > upperFreq;
    const bandTunable = canTune(bandCap);
    const note = (beyond ? `<br>${labels[3]}` : '') + (bandTunable ? '' : `<br>${bandCap > 0 ? ui('legendCapLow') : ui('legendDash')}`);
    if (onChart) {
      effMarkers.x.push(bandFreq); effMarkers.y.push(value);
      effMarkers.color.push(bandTunable ? '#5fe3da' : '#5b6f7a');
      effMarkers.text.push(`${labels[0]}: ${bandName}<br>${labels[1]}: ${g(bandFreq)} MHz<br>${labels[2]}: ${pct(value)}% (${db(value)} dB)${note}`);
    }
    if (onChart && bandTunable) {
      capMarkers.x.push(bandFreq); capMarkers.y.push(bandCap);
      capMarkers.text.push(`${labels[0]}: ${bandName}<br>${labels[1]}: ${g(bandFreq)} MHz<br>${VOLTAGE_TEXT[L][3]}: ${pf(bandCap)} pF${note}`);
    }
    if (!inTable) continue;
    // Tuning range across the band: from its lower edge (most capacitance) to its upper edge (least).
    const capTop = calculate(diameter, tube, conductivity, loss, [bandEnd]).capacitance[0];
    const capText = bandCap > 0 ? (capTop > 0 && pf(capTop) !== pf(bandCap) ? `${pf(bandCap)}–${pf(capTop)}` : pf(bandCap)) : '—';
    const bandResistance = r.radiation[0] * 100 / value;
    const peakKv = Math.sqrt(power / bandResistance) * 2 * Math.PI * bandFreq * 1e6 * inductance * Math.SQRT2 / 1000;
    const voltText = bandTunable ? pct(peakKv) : '—';
    // Loop current at resonance (RMS): P = I² R. Same as √(P·Q / XL).
    const ampsText = bandTunable ? pct(Math.sqrt(power / bandResistance)) : '—';
    const mhz = `${g(bandFreq)}–${g(bandEnd)}`;
    const row = tbody.insertRow();
    row.className = [beyond ? 'beyond' : '', bandTunable ? '' : 'untunable', inRange ? '' : 'outside'].join(' ').trim();
    for (const text of [bandName, mhz, pct(value) + '%', db(value), capText, voltText, ampsText]) row.insertCell().textContent = text;
    if (bandCap > 0 && !canTune(capTop)) row.cells[4].className = 'cap-low';
  }

  const pad = (chartMax - chartMin) * 0.02;
  const xRange = [chartMin - pad, chartMax + pad];
  const goodEnd = Math.min(upperFreq, chartMax);
  const shapes = [
    { type: 'rect', xref: 'x', yref: 'paper', x0: chartMin, x1: goodEnd, y0: 0, y1: 1, fillcolor: 'rgba(34,197,94,0.14)', line: { width: 0 }, layer: 'below' },
    { type: 'line', xref: 'x', yref: 'paper', x0: freq, x1: freq, y0: 0, y1: 1, line: { color: '#2563eb', width: 1.5, dash: 'dash' } },
  ];
  const annotations = [
    { x: freq, y: 0.65, xref: 'x', yref: 'paper', text: ui('labels')[0], showarrow: false, font: { color: '#6b9bff' }, xanchor: 'left', xshift: 4 },
  ];
  if (fHigh !== freq && fHigh <= chartMax) {
    shapes.push({ type: 'line', xref: 'x', yref: 'paper', x0: fHigh, x1: fHigh, y0: 0, y1: 1, line: { color: '#c084fc', width: 1.5, dash: 'dash' } });
    annotations.push({ x: fHigh, y: 0.45, xref: 'x', yref: 'paper', text: `${ui('highestBand')} (${g(fHigh)} MHz)`, showarrow: false, font: { color: '#d8b4fe' },
      // Near the right edge, put the label on the left of the line so it doesn't hit the capacitance axis.
      ...(fHigh > chartMin + 0.7 * (chartMax - chartMin) ? { xanchor: 'right', xshift: -4 } : { xanchor: 'left', xshift: 4 }) });
  }
  // Capacitor minimum as a horizontal line on the (logarithmic) capacitance axis.
  if (cMin > 0) {
    shapes.push({ type: 'line', xref: 'paper', yref: 'y2', x0: 0, x1: 1, y0: cMin, y1: cMin, line: { color: '#f87171', width: 1.5, dash: 'dot' } });
    annotations.push({ x: 1, y: Math.log10(cMin), xref: 'paper', yref: 'y2', text: `${ui('capMin')} ${g(cMin)} pF`, showarrow: false, font: { color: '#f87171', size: 12 }, xanchor: 'right', yanchor: 'bottom' });
  }
  if (upperFreq < chartMax) {
    shapes.push({ type: 'rect', xref: 'x', yref: 'paper', x0: goodEnd, x1: chartMax, y0: 0, y1: 1, fillcolor: 'rgba(239,68,68,0.14)', line: { width: 0 }, layer: 'below' });
  }
  if (upperFreq <= chartMax) {
    shapes.push({ type: 'line', xref: 'x', yref: 'paper', x0: upperFreq, x1: upperFreq, y0: 0, y1: 1, line: { color: '#d97706', width: 2, dash: 'dash' } });
    annotations.push({ x: upperFreq, y: 0.85, xref: 'x', yref: 'paper', text: t('limit'), showarrow: false, font: { color: '#f59e0b' }, xanchor: 'left', xshift: 4 });
  }

  const effLayout = baseLayout();
  Object.assign(effLayout, {
    showlegend: false,
    hovermode: 'closest',
    margin: { l: 60, r: 70, t: 16, b: 50 },
    shapes,
    annotations,
  });
  Object.assign(effLayout.xaxis, { title: { text: `${t('frequency')} (MHz)` }, range: xRange });
  Object.assign(effLayout.yaxis, { title: { text: `${t('efficiency')} (%)` }, range: [0, 100] });
  effLayout.yaxis2 = { title: { text: `${CAP_INFO[L][0]} (pF)`, font: { color: '#ffc36d' } }, type: 'log', dtick: 1, overlaying: 'y', side: 'right', showgrid: false, zeroline: false, tickfont: { color: '#ffc36d' } };

  const markerStyle = (color) => ({ size: 9, color, line: { color: '#ffffff', width: 1 } });
  Plotly.react('plot-eff', [
    { x: freqs, y: effOk, customdata: Array.from(sweep.efficiency, (v) => `${pct(v)}% (${db(v)} dB)`), mode: 'lines', line: { color: '#5fe3da', width: 3 }, hovertemplate: '%{x:.1f} MHz<br>%{customdata}<extra></extra>' },
    { x: freqs, y: effOut, mode: 'lines', line: { color: '#5b6f7a', width: 2, dash: 'dot' }, hoverinfo: 'skip' },
    { x: freqs, y: cap, yaxis: 'y2', mode: 'lines', line: { color: '#ffc36d', width: 2 }, connectgaps: false, hovertemplate: '%{x:.1f} MHz<br>%{y:.0f} pF<extra></extra>' },
    { x: effMarkers.x, y: effMarkers.y, text: effMarkers.text, mode: 'markers', marker: markerStyle(effMarkers.color), hovertemplate: '%{text}<extra></extra>' },
    { ...capMarkers, yaxis: 'y2', mode: 'markers', marker: markerStyle('#ffc36d'), hovertemplate: '%{text}<extra></extra>' },
  ], effLayout, PLOT_CONFIG);

  const vLayout = baseLayout();
  Object.assign(vLayout, {
    hovermode: 'x unified',
    legend: { orientation: 'h', x: 1, xanchor: 'right', y: 1.02, yanchor: 'bottom', bgcolor: 'rgba(0,0,0,0)' },
    margin: { l: 60, r: 70, t: 24, b: 40 },
  });
  Object.assign(vLayout.xaxis, { title: { text: 'MHz' }, range: xRange });
  Object.assign(vLayout.yaxis, { title: { text: 'kV' }, rangemode: 'tozero' });
  const vTraces = [
    { x: freqs, y: rms, name: 'RMS', mode: 'lines', line: { color: '#b79aff', width: 2 }, customdata: rms.map((v) => (v === null ? null : pct(v))), hovertemplate: '%{customdata} kV' },
    { x: freqs, y: peak, name: 'Peak', mode: 'lines', line: { color: '#ff80ae', width: 2, dash: 'dash' }, customdata: peak.map((v) => (v === null ? null : pct(v))), hovertemplate: '%{customdata} kV' },
  ];
  // Shade the band range the user operates in.
  if (fHigh > freq) {
    vLayout.shapes = [{ type: 'rect', xref: 'x', yref: 'paper', x0: freq, x1: fHigh, y0: 0, y1: 1, fillcolor: 'rgba(255,128,174,0.08)', line: { width: 0 }, layer: 'below' }];
  }
  if (maxF !== null) {
    vTraces.push({ x: [maxF], y: [maxKv], mode: 'markers', showlegend: false, marker: { size: 11, color: '#ff80ae', line: { color: '#fff', width: 1 } }, hoverinfo: 'skip' });
    $('voltage-max').textContent = fHigh > freq
      ? fmt(ui('voltageMax'), { v: maxKv, f: maxF, low: freq, high: fHigh })
      : fmt(ui('voltageSingle'), { v: maxKv, f: freq });
  } else {
    $('voltage-max').textContent = '';
  }
  Plotly.react('plot-voltage', vTraces, vLayout, PLOT_CONFIG);
  linkXAxes();

  refreshBandwidth();
  return { diameter, tube, freq, design, perimeter, upperFreq, capHigh, fHigh, cMin };
}

// Zooming one chart zooms the other (like pyqtgraph's setXLink).
let syncing = false;
function linkXAxes() {
  const a = $('plot-eff'), b = $('plot-voltage');
  if (a.dataset.linked) return;
  a.dataset.linked = '1';
  const sync = (from, to) => from.on('plotly_relayout', (ev) => {
    if (syncing) return;
    const update = {};
    if ('xaxis.range[0]' in ev) { update['xaxis.range'] = [ev['xaxis.range[0]'], ev['xaxis.range[1]']]; }
    else if (ev['xaxis.autorange']) { update['xaxis.range'] = from.layout.xaxis.range.slice(); }
    else return;
    syncing = true;
    Promise.resolve(Plotly.relayout(to, update)).finally(() => { syncing = false; });
  });
  sync(a, b);
  sync(b, a);
}

function refreshBandwidth() {
  if (!state.shown) return;
  const [diameter, tube] = state.shown;
  const freq = parseFloat($('frequency').value);
  const conductivity = CONDUCTIVITY[Number($('material').value)];
  const freqs = linspace(Math.min(1.8, freq * 0.5), Math.max(30.0, freq * 2), 600);
  const r = calculate(diameter, tube, conductivity, readNumber($('loss')), freqs);
  // An SWR threshold (1.5, 2, 3) or '3db': the half-power width f/Q, as shown by VK3CPU.
  const swr = $('swr').value === '3db' ? '3db' : parseFloat($('swr').value);
  const { fHigh, cMin } = tuningInputs();
  const loss = readNumber($('loss'));

  // Q and ideal bandwidth (kHz) at SWR s for a high-Q series resonator matched at resonance,
  // or the −3 dB (half-power) width f/Q when s is '3db'.
  // Returns null where the loop can't be tuned with this capacitor or Q is too low for the approximation.
  const bwAt = (res, i, f, s) => {
    const hz = f * 1e6;
    const q = 2 * Math.PI * hz * res.inductance / (res.radiation[i] * 100 / res.efficiency[i]);
    const ok = res.capacitance[i] > 0 && res.capacitance[i] >= cMin && q >= 10;
    return ok ? { q, kHz: f * 1000 / q * (s === '3db' ? 1 : (s - 1) / Math.sqrt(s)), beyond: res.perimeter * hz / C0 > 0.1 } : null;
  };

  // Chart: solid within the small-loop limit, dotted beyond it (less reliable).
  const points = freqs.map((f, i) => bwAt(r, i, f, swr));
  const inside = points.map((p) => (p && !p.beyond ? p.kHz : null));
  const outside = points.map((p, i) => (p && (p.beyond || (points[i + 1] && points[i + 1].beyond)) ? p.kHz : null));
  const layout = baseLayout();
  layout.showlegend = false;
  Object.assign(layout.xaxis, { title: { text: 'MHz' } });
  Object.assign(layout.yaxis, { title: { text: `${BW_TEXT[lang()][2]} (kHz)` }, rangemode: 'tozero' });
  if (fHigh > freq) {
    layout.shapes = [{ type: 'rect', xref: 'x', yref: 'paper', x0: freq, x1: fHigh, y0: 0, y1: 1, fillcolor: 'rgba(43,179,166,0.08)', line: { width: 0 }, layer: 'below' }];
  }
  const hover = '%{x:.1f} MHz<br>%{customdata} kHz<extra></extra>';
  Plotly.react('plot-bw', [
    { x: freqs, y: inside, customdata: inside.map((v) => (v === null ? null : pct(v))), mode: 'lines', line: { color: '#2bb3a6', width: 3 }, hovertemplate: hover },
    { x: freqs, y: outside, customdata: outside.map((v) => (v === null ? null : pct(v))), mode: 'lines', line: { color: '#ffbd73', width: 2, dash: 'dot' }, hovertemplate: hover },
  ], layout, PLOT_CONFIG);

  // Table: one row per band (the user's range, or all bands on request), all three SWR thresholds.
  const tbody = $('bw-table').tBodies[0];
  tbody.innerHTML = '';
  $('th-bw-band').textContent = t('table_band');
  $('bw-unit').textContent = `${BW_TEXT[lang()][2]} (kHz) · ${BW_TEXT[lang()][1]}: 1.5:1 · 2:1 · 3:1 · −3 dB = f/Q (VK3CPU)`;
  const chartMax = Math.max(30.0, freq * 2);
  for (const [bandName, bandFreq] of BANDS) {
    const inRange = bandFreq >= freq && bandFreq <= fHigh;
    if (!inRange && !(state.allBands && bandFreq <= chartMax)) continue;
    const res = calculate(diameter, tube, conductivity, loss, [bandFreq]);
    const cells = [1.5, 2, 3, '3db'].map((s) => bwAt(res, 0, bandFreq, s));
    const p = cells[0];
    const row = tbody.insertRow();
    row.className = [p && p.beyond ? 'beyond' : '', p ? '' : 'untunable', inRange ? '' : 'outside'].join(' ').trim();
    const texts = [bandName, localNumber(bandFreq.toFixed(1).replace(/\.?0+$/, '')), p ? pct(p.q) : '—', ...cells.map((c) => (c ? pct(c.kHz) : '—'))];
    for (const text of texts) row.insertCell().textContent = text;
  }
  drawS11(diameter, tube, conductivity, loss, freq, fHigh, chartMax, swr, bwAt);

  // Highlight the column of the SWR threshold selected for the chart.
  const selected = { 1.5: 3, 2: 4, 3: 5, '3db': 6 }[swr];
  for (const tr of $('bw-table').rows) {
    [...tr.cells].forEach((cell, i) => cell.classList.toggle('sel', i === selected));
  }
}

/**
 * Theoretical S11 around resonance for each band (ideal series resonator, perfectly matched at resonance):
 * Γ = jQx / (2 + jQx), x = f/f0 − f0/f. Consistent with the bandwidth formula BW ≈ (f0/Q)(s − 1)/√s.
 */
function drawS11(diameter, tube, conductivity, loss, freq, fHigh, chartMax, swr, bwAt) {
  const colors = ['#5fe3da', '#ffc36d', '#b79aff', '#ff80ae', '#7dd3fc', '#86efac', '#fca5a5', '#fde047', '#c4b5fd', '#f9a8d4', '#93c5fd', '#fdba74', '#a7f3d0'];
  const bands = [];
  BANDS.forEach(([name, f], i) => {
    const inRange = f >= freq && f <= fHigh;
    if (!inRange && !(state.allBands && f <= chartMax)) return;
    const p = bwAt(calculate(diameter, tube, conductivity, loss, [f]), 0, f, 3);
    if (p) bands.push({ name, f, q: p.q, beyond: p.beyond, width: p.kHz, color: colors[i % colors.length], inRange });
  });
  const span = bands.length ? Math.max(...bands.map((b) => b.width)) : 10; // kHz: widest 3:1 bandwidth
  const offsets = linspace(-span, span, 2401);
  const floor = -40;
  const traces = bands.map((b) => ({
    x: offsets,
    y: offsets.map((d) => {
      const f = b.f * 1000 + d; // kHz
      const qx = b.q * (f / (b.f * 1000) - (b.f * 1000) / f);
      const gamma = Math.abs(qx) / Math.sqrt(4 + qx * qx);
      return Math.max(floor, 20 * Math.log10(gamma || 1e-9));
    }),
    name: b.name,
    mode: 'lines',
    opacity: b.inRange ? 1 : 0.45,
    line: { color: b.color, width: 2, dash: b.beyond ? 'dash' : 'solid' },
    hovertemplate: `${b.name}: %{x:.1f} kHz · %{y:.1f} dB<extra></extra>`,
  }));
  const word = { en: 'SWR', fr: 'ROS', de: 'SWR', it: 'ROS' }[lang()];
  const shapes = [], annotations = [];
  for (const s of [1.5, 2, 3]) {
    const y = 20 * Math.log10((s - 1) / (s + 1));
    const on = s === swr;
    shapes.push({ type: 'line', xref: 'paper', yref: 'y', x0: 0, x1: 1, y0: y, y1: y, line: { color: on ? '#eafffb' : '#5b6f7a', width: on ? 1.5 : 1, dash: 'dot' } });
    annotations.push({ x: 1, xref: 'paper', y, yref: 'y', text: `${word} ${g(s)}:1`, showarrow: false, xanchor: 'right', yanchor: 'bottom', font: { size: 12, color: on ? '#eafffb' : '#8aa1ad' } });
  }
  const layout = baseLayout();
  Object.assign(layout, {
    shapes, annotations, hovermode: 'closest',
    legend: { orientation: 'h', x: 0, y: 1.02, yanchor: 'bottom', bgcolor: 'rgba(0,0,0,0)' },
    margin: { l: 60, r: 20, t: 40, b: 50 },
  });
  Object.assign(layout.xaxis, { title: { text: ui('s11X') }, range: [-span, span] });
  Object.assign(layout.yaxis, { title: { text: 'S11 (dB)' }, range: [floor, 0] });
  Plotly.react('plot-s11', traces, layout, PLOT_CONFIG);
}

// ---------- schematic (SVG) ----------

// Loop drawing above the band table: main loop, coupling loop at the top,
// tuning capacitor at the bottom, diameter dimension line, and a dimension list.
function drawSchematic(design) {
  const svg = $('schematic');
  const dims = $('loop-dims');
  if (!design) { svg.innerHTML = ''; dims.innerHTML = ''; return; }
  const text = SCHEMATIC[lang()];
  const [diameter, tube, material] = design;
  const loop = '#47c4ba', dim = '#a5b8c5'; // app accent colour; dimension lines in muted grey
  const coupling = diameter / 5; // rule of thumb: coupling loop ⌀ ≈ main loop ⌀ / 5
  svg.setAttribute('aria-label', `${text[0]}: ${text[2]} ${diameter.toFixed(3)} m`);
  // Capacitor at the top, coupling loop at the bottom, as the loop is usually mounted.
  svg.innerHTML = `
    <defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="${dim}"/></marker></defs>
    <path d="M 93 10.27 A 90 90 0 1 0 107 10.27" fill="none" stroke="${loop}" stroke-width="4"/>
    <circle cx="100" cy="170" r="18" fill="none" stroke="${loop}" stroke-width="4"/>
    <line x1="93" y1="-16" x2="93" y2="32" stroke="${loop}" stroke-width="5"/>
    <line x1="107" y1="-16" x2="107" y2="32" stroke="${loop}" stroke-width="5"/>
    <line x1="13" y1="100" x2="187" y2="100" stroke="${dim}" stroke-width="1.4" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
    <text x="100" y="93" fill="#e1edf1" font-size="13" text-anchor="middle">⌀ ${diameter.toFixed(3)} m</text>
    <line x1="84" y1="170" x2="116" y2="170" stroke="${dim}" stroke-width="1.2" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
    <text x="100" y="143" fill="#e1edf1" font-size="11" text-anchor="middle">⌀ ≈ ${coupling.toFixed(3)} m</text>`;
  const row = (label, value, hint = '') => `<div${hint ? ` title="${hint}"` : ''}><span>${label}</span><b>${value}</b></div>`;
  dims.innerHTML = row(text[3], `${g(tube)} mm`)
    + row(text[4], `${(Math.PI * diameter).toFixed(3)} m`)
    + row(ui('couplingLoop'), `≈ ${coupling.toFixed(3)} m`, ui('couplingHint'))
    + row(ui('couplingLength'), `≈ ${(Math.PI * coupling).toFixed(3)} m`, ui('couplingHint'))
    + `<div class="note">${text[1]}</div>`;
}

// ---------- info dialogs ----------

function showInfo(title, html, links) {
  $('dialog-title').textContent = title;
  $('dialog-text').innerHTML = html; // trusted, from translations.js
  const box = $('dialog-links');
  box.innerHTML = '';
  for (const [label, url] of links) {
    const a = document.createElement('a');
    a.href = url; a.textContent = label; a.target = '_blank'; a.rel = 'noopener';
    box.append(a, document.createElement('br'));
  }
  $('dialog').showModal();
}
const showLimitInfo = () => showInfo(t('why'), t('popup'), [LINKS.balanis, LINKS.qst, LINKS.upc]);

// ---------- PDF report (browser print → "Save as PDF") ----------

/** The visible form fields as [label, value] pairs, as the user sees them. */
function reportInputs() {
  const r = ui('report');
  const rows = [[r.mode, ui(state.mode === 'analyse' ? 'modeAnalyse' : 'modeDesign')]];
  for (const label of document.querySelectorAll('#form label[for]')) {
    const input = $(label.htmlFor);
    if (!input || input.disabled || input.offsetParent === null) continue; // unused, or hidden in this mode
    let value;
    if (input.tagName === 'SELECT') value = input.selectedOptions[0].text;
    else if (input.type === 'checkbox') value = input.checked ? r.yes : r.no;
    else if (input.id === 'cap-max' && input.value.trim() === '') value = ui('noLimit');
    else value = `${input.value} ${input.nextElementSibling ? input.nextElementSibling.textContent : ''}`.trim();
    rows.push([label.textContent, value]);
  }
  return rows;
}

const PRINT_LAYOUT = {
  paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff', 'font.color': '#222222',
  'xaxis.gridcolor': '#dddddd', 'yaxis.gridcolor': '#dddddd', 'yaxis2.gridcolor': 'rgba(0,0,0,0)',
};

async function printReport() {
  if (!state.shown) return;
  const r = ui('report');
  $('report-title').textContent = `${r.title} — ⌀ ${state.shown[0].toFixed(3)} m, ${g(state.shown[1])} mm`;
  $('report-date').textContent = new Date().toLocaleDateString(lang(), { year: 'numeric', month: 'long', day: 'numeric' });
  $('report-inputs-title').textContent = r.inputs;
  $('report-result-title').textContent = r.result;
  $('report-inputs').innerHTML = reportInputs().map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('');
  $('report-result').textContent = $('result').textContent;
  $('report-footer').textContent = r.footer;

  // Both tabs go into the report; charts get a white background and a page-wide size.
  const activeTab = document.querySelector('.tab.active').dataset.tab;
  for (const id of ['tab-chart', 'tab-bw']) $(id).hidden = false;
  $('tab-theory').hidden = true;
  const includeTrade = state.mode === 'design' && Boolean(state.comparison); // the trade-offs page belongs to Design mode
  $('tab-trade').hidden = !includeTrade;
  document.body.classList.add('printing');
  const sizes = { 'plot-eff': 360, 'plot-voltage': 190, 'plot-bw': 240, 'plot-s11': 300 };
  if (includeTrade) Object.assign(sizes, { 'plot-trade-eff': 430, 'plot-trade-diam': 260 });
  await Promise.all(Object.entries(sizes).map(([id, height]) =>
    Plotly.relayout(id, { ...PRINT_LAYOUT, width: 700, height })));
  // The S11 SWR lines and labels are light grey / white on screen: darken them for paper.
  const s11 = $('plot-s11');
  const dark = {};
  (s11.layout.shapes || []).forEach((_, i) => { dark[`shapes[${i}].line.color`] = '#555555'; });
  (s11.layout.annotations || []).forEach((_, i) => { dark[`annotations[${i}].font.color`] = '#333333'; });
  await Plotly.relayout(s11, dark);
  if (includeTrade) {
    // Band shading and labels, and the diameter-plot labels, are light on screen: darken them for paper.
    const trade = $('plot-trade-eff');
    const paper = {};
    (trade.layout.shapes || []).forEach((_, i) => { paper[`shapes[${i}].fillcolor`] = 'rgba(80,80,80,0.08)'; });
    (trade.layout.annotations || []).forEach((_, i) => { paper[`annotations[${i}].font.color`] = '#444444'; });
    paper['legend.y'] = -0.32; // keep the legend clear of the axis title on the shorter paper plot
    await Plotly.relayout(trade, paper);
    await Plotly.restyle('plot-trade-diam', { 'textfont.color': '#333333' });
  }

  const title = document.title;
  document.title = `MLA report ${state.shown[0].toFixed(3)} m ${g(state.shown[1])} mm`; // suggested PDF file name
  window.print();
  document.title = title;

  // Back to the screen version.
  document.body.classList.remove('printing');
  showTab(activeTab);
  redraw();
}


// ---------- design trade-offs ----------
// For the lowest band, designs the best loop for every possible highest band (reusing searchDesign),
// so the user can see what is gained in efficiency by giving up the top bands.

const TRADE_COLORS = ['#5fe3da', '#ffc36d', '#b79aff', '#ff80ae', '#8fd16f', '#6ba8ff', '#f59e0b', '#e879f9', '#a3e635', '#fb7185', '#38bdf8', '#fbbf24', '#c084fc'];
const TRADE_REASONS = { cap: 0, quarter: 1, size: 2 };

/** Cell colours for an efficiency in %: [background, text]. A visual aid only. */
function tradeCellStyle(eff) {
  if (eff < 15) return ['#b91c1c', '#ffffff'];
  if (eff < 35) return ['#d97706', '#1a1204'];
  if (eff < 50) return ['#a3e635', '#14200a'];
  return ['#15803d', '#ffffff'];
}

/** "20–10 m", or "20 m only" when a single band is covered. */
function tradeLabel(low, high) {
  return low === high ? fmt(ui('tradeOnly'), { band: low[0] }) : `${low[0].replace(/ m$/, '')}–${high[0]}`;
}

/** One optimised loop per possible highest band, widest coverage first. Infeasible ones are kept and marked. */
function computeTradeoffs() {
  const { freq, cMin } = tuningInputs();
  const highStart = parseFloat($('highest').value);
  const material = Number($('material').value);
  const conductivity = CONDUCTIVITY[material];
  const loss = readNumber($('loss'));
  const power = readNumber($('power'));
  const low = BANDS.find((b) => b[1] === freq);
  const bandsAll = BANDS.filter((b) => b[1] >= freq && b[1] <= highStart);
  const configs = [];
  let limit = null;
  for (const high of [...bandsAll].reverse()) {
    const covered = bandsAll.filter((b) => b[1] <= high[1]);
    const fTop = high[2];
    const search = searchDesign(freq, fTop, cMin);
    limit = search.limit;
    const cfg = { low, high, covered, fTop, label: tradeLabel(low, high), color: TRADE_COLORS[configs.length % TRADE_COLORS.length] };
    configs.push(cfg);
    if (!search.best) { cfg.infeasible = search.capMaxHit ? 'cap' : 'generic'; continue; }
    const { diameter, tube, reason } = search.best;
    Object.assign(cfg, { diameter, tube, reason, length: Math.PI * diameter });

    // Efficiency at the start of every covered band, and the largest peak capacitor voltage at the band edges.
    const starts = calculate(diameter, tube, conductivity, loss, covered.map((b) => b[1]));
    cfg.effByBand = Array.from(starts.efficiency);
    cfg.effLow = cfg.effByBand[0];
    const edges = covered.flatMap((b) => [b[1], b[2]]);
    const atEdges = calculate(diameter, tube, conductivity, loss, edges);
    cfg.peakKv = Math.max(...edges.map((f, i) => {
      const resistance = atEdges.radiation[i] * 100 / atEdges.efficiency[i];
      return Math.sqrt(power / resistance) * (2 * Math.PI * f * 1e6 * atEdges.inductance) * Math.SQRT2 / 1000;
    }));
    cfg.capMax = starts.capacitance[0]; // largest capacitance: bottom of the lowest band
    cfg.capMin = calculate(diameter, tube, conductivity, loss, [fTop]).capacitance[0];
    cfg.upper = 0.1 * C0 / (starts.perimeter * 1e6); // small-loop guideline (0.1 λ), MHz
    cfg.beyond = freq > cfg.upper * 1.0001;

    // Continuous curve across the covered range.
    const fs = linspace(freq, fTop, 160);
    const curve = calculate(diameter, tube, conductivity, loss, fs);
    cfg.curve = { f: fs, eff: Array.from(curve.efficiency), cap: Array.from(curve.capacitance) };
  }
  return { configs, bandsAll, limit, freq, cMin, power, material, loss, low };
}

function drawTradeoffs() {
  if (state.mode !== 'design') return;
  $('trade-intro').textContent = ui('tradeIntro');
  const empty = !state.comparison; // no search yet
  $('trade-empty').hidden = !empty;
  $('trade-content').hidden = empty;
  $('trade-using').hidden = empty;
  if (empty) {
    $('trade-empty').textContent = fmt(ui('tradeEmpty'), { button: t('button') });
    Plotly.purge('plot-trade-eff');
    Plotly.purge('plot-trade-diam');
    return;
  }
  $('trade-content').classList.remove('stale');

  const { configs, bandsAll, limit, freq, cMin, power, material, loss, low } = computeTradeoffs();
  const ok = configs.filter((c) => !c.infeasible);
  const cMax = capMaxValue();
  $('trade-using').textContent = fmt(ui('tradeUsing'), {
    cmin: cMin, cmax: cMax === Infinity ? ui('unlimited') : `${g(cMax)} pF`, material: (name => (lang() === 'de' ? name : name.toLowerCase()))(t(material === 0 ? 'copper' : 'aluminium')),
    tube: limit, loss, frac: $('max-circ').value.replace('.', lang() === 'en' ? '.' : ','), power,
  });
  $('trade-print-title').textContent = ui('tradeTab');
  $('trade-eff-title').textContent = ui('tradeEffTitle');
  $('trade-diam-title').textContent = ui('tradeDiamTitle');
  $('trade-matrix-title').textContent = ui('tradeMatrixTitle');
  $('trade-table-title').textContent = ui('tradeTableTitle');
  $('trade-scale').textContent = ui('tradeScale');
  $('trade-note').textContent = `${ui('tradePeakNote')} ${ui('tradeNote')}`;
  $('trade-warn-note').textContent = ui('tradeWarnNote');
  $('trade-warn-note').hidden = !ok.some((c) => c.beyond);
  const cols = ui('tradeCols');
  const swatch = (c) => `<span class="swatch" style="background:${c.color} !important"></span>`;

  // Plot 1: efficiency curves, one per configuration, dashed beyond the 0.1 λ guideline.
  const hover = (c, i) => {
    const f = c.curve.f[i], band = BANDS.find((b) => f >= b[1] && f <= b[2]);
    return `<b>${c.label}</b>${band ? `<br>${band[0]}` : ''}<br>${g(parseFloat(f.toFixed(2)))} MHz<br>Ø ${localNumber((c.diameter * 100).toFixed(1))} cm<br>${pct(c.curve.eff[i])}% (${db(c.curve.eff[i])} dB)<br>${pf(c.curve.cap[i])} pF`;
  };
  const traces = [];
  for (const c of ok) {
    const n = c.curve.f.length;
    const solid = c.curve.eff.map((e, i) => (c.curve.f[i] <= c.upper || (i > 0 && c.curve.f[i - 1] <= c.upper) ? e : null));
    const dashed = c.curve.eff.map((e, i) => (c.curve.f[i] >= c.upper || (i < n - 1 && c.curve.f[i + 1] >= c.upper) ? e : null));
    const hasSolid = solid.some((v) => v !== null);
    const name = `Ø ${localNumber((c.diameter * 100).toFixed(1))} cm — ${c.label}`;
    const text = c.curve.f.map((_, i) => hover(c, i));
    const common = { x: c.curve.f, text, hovertemplate: '%{text}<extra></extra>', legendgroup: c.label, name, connectgaps: false };
    traces.push({ ...common, y: solid, mode: 'lines', line: { color: c.color, width: 3 }, showlegend: hasSolid });
    traces.push({ ...common, y: dashed, mode: 'lines', line: { color: c.color, width: 3, dash: 'dot' }, showlegend: !hasSolid });
    traces.push({
      x: c.covered.map((b) => b[1]), y: c.effByBand, mode: 'markers', legendgroup: c.label, showlegend: false,
      marker: { size: 9, color: c.color, line: { color: '#ffffff', width: 1 } },
      text: c.covered.map((b, i) => `<b>${c.label}</b><br>${b[0]}: ${pct(c.effByBand[i])}% (${db(c.effByBand[i])} dB)`),
      hovertemplate: '%{text}<extra></extra>',
    });
  }
  const topUser = bandsAll[bandsAll.length - 1][2];
  const layout = baseLayout();
  Object.assign(layout, {
    hovermode: 'closest',
    margin: { l: 60, r: 20, t: 34, b: 120 },
    legend: { orientation: 'h', x: 0, y: -0.2, yanchor: 'top', bgcolor: 'rgba(0,0,0,0)' },
    shapes: bandsAll.map((b) => ({ type: 'rect', xref: 'x', yref: 'paper', x0: b[1], x1: b[2], y0: 0, y1: 1, fillcolor: 'rgba(184,205,214,0.10)', line: { width: 0 }, layer: 'below' })),
    annotations: bandsAll.map((b) => ({ x: (b[1] + b[2]) / 2, y: 1, xref: 'x', yref: 'paper', text: b[0], showarrow: false, yanchor: 'bottom', font: { size: 11, color: '#a5b8c5' } })),
  });
  Object.assign(layout.xaxis, { title: { text: `${t('frequency')} (MHz)` }, range: [freq * 0.8, topUser * 1.08] });
  Object.assign(layout.yaxis, { title: { text: `${t('efficiency')} (%)` }, range: [0, 100] });
  Plotly.react('plot-trade-eff', traces, layout, PLOT_CONFIG);

  // Plot 2: efficiency on the lowest band against loop diameter, one marker per configuration.
  const dLayout = baseLayout();
  Object.assign(dLayout, { showlegend: false, hovermode: 'closest', margin: { l: 60, r: 20, t: 24, b: 50 } });
  Object.assign(dLayout.xaxis, { title: { text: cols[1] } });
  Object.assign(dLayout.yaxis, { title: { text: `${t('efficiency')} (%) — ${low[0]}` }, range: [0, 112] });
  Plotly.react('plot-trade-diam', ok.length ? [{
    x: ok.map((c) => c.diameter * 100), y: ok.map((c) => c.effLow),
    mode: 'lines+markers+text', line: { color: '#5b6f7a', width: 1.5, dash: 'dot' },
    marker: { size: 12, color: ok.map((c) => c.color), line: { color: '#ffffff', width: 1 } },
    text: ok.map((c) => c.label), textposition: 'top center', textfont: { color: '#d3e3e8', size: 12 },
    hovertext: ok.map((c) => `<b>${c.label}</b><br>Ø ${localNumber((c.diameter * 100).toFixed(1))} cm<br>${low[0]}: ${pct(c.effLow)}% (${db(c.effLow)} dB)`),
    hovertemplate: '%{hovertext}<extra></extra>',
  }] : [], dLayout, PLOT_CONFIG);

  // Colour-coded matrix: configurations × bands.
  let html = `<thead><tr><th>${cols[0]}</th><th>${cols[1]}</th>${bandsAll.map((b) => `<th>${b[0]}</th>`).join('')}</tr></thead><tbody>`;
  for (const c of configs) {
    html += `<tr><td class="cfg">${swatch(c)}${c.label}</td><td>${c.infeasible ? '—' : localNumber((c.diameter * 100).toFixed(1))}</td>`;
    bandsAll.forEach((b, i) => {
      if (c.infeasible || i >= c.covered.length) { html += `<td class="na" title="${ui('tradeNotCovered')}">—</td>`; return; }
      const [bg, fg] = tradeCellStyle(c.effByBand[i]);
      html += `<td class="eff" style="background:${bg} !important;color:${fg} !important">${pct(c.effByBand[i])}%</td>`;
    });
    html += '</tr>';
  }
  $('trade-matrix').innerHTML = html + '</tbody>';

  // Detail table.
  html = `<thead><tr>${cols.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>`;
  for (const c of configs) {
    html += `<tr><td class="cfg">${swatch(c)}${c.label}</td>`;
    if (c.infeasible) {
      const why = c.infeasible === 'cap' ? fmt(ui('tradeInfeasibleCap'), { cmax: cMax }) : ui('tradeInfeasible');
      html += `<td class="infeasible" colspan="${cols.length - 1}">${why}</td></tr>`;
      continue;
    }
    const warn = c.beyond ? ` <span title="${fmt(ui('warnOptimistic'), { freq })}">⚠</span>` : '';
    html += [localNumber((c.diameter * 100).toFixed(1)), g(c.tube), localNumber(c.length.toFixed(2)), `${pf(c.capMin)}–${pf(c.capMax)}`,
      `${pct(c.effLow)}% (${db(c.effLow)} dB)${warn}`, pct(c.peakKv), ui('tradeLimit')[TRADE_REASONS[c.reason]]]
      .map((v) => `<td>${v}</td>`).join('') + '</tr>';
  }
  $('trade-table').innerHTML = html + '</tbody>';
}

applyTextCorrections();
init();
