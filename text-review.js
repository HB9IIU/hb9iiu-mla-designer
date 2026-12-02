// Reviewed interface language and model explanations. Applied after the text objects are loaded.
function applyTextCorrections() {
  const langs = ['en', 'fr', 'de', 'it'];
  const descriptions = {
    en: 'Green: within the small-loop approximation (circumference up to 0.1 λ), not a guarantee of accuracy. Red: estimates are less reliable. Orange table values are beyond that guideline.',
    fr: 'Zone verte : dans le domaine de l’approximation de petite boucle (circonférence jusqu’à 0,1 λ), sans garantie de précision. Zone rouge : estimations moins fiables. Les valeurs orange dépassent cette règle.',
    de: 'Grün: innerhalb der Kleinloop-Näherung (Umfang bis 0,1 λ), ohne Genauigkeitsgarantie. Rot: Schätzungen weniger zuverlässig. Orange Tabellenwerte liegen jenseits dieser Faustregel.',
    it: 'Verde: entro l’approssimazione per loop piccole (circonferenza fino a 0,1 λ), senza garanzia di precisione. Rosso: stime meno affidabili. I valori arancioni superano questa regola.'
  };
  const limitNotes = {
    en: 'The 0.1 λ circumference guideline supports the uniform-current approximation. It is not a physical cutoff: a loop may operate beyond it, but these estimates become less reliable. Other losses and the surroundings also affect accuracy.',
    fr: 'La règle de 0,1 λ pour la circonférence facilite l’approximation d’un courant uniforme. Ce n’est pas une limite physique : une boucle peut fonctionner au-delà, mais les estimations deviennent moins fiables. Les autres pertes et l’environnement influencent aussi la précision.',
    de: 'Die Faustregel von 0,1 λ Umfang unterstützt die Näherung eines gleichmäßigen Stroms. Sie ist keine physikalische Grenze: Eine Loop kann darüber hinaus funktionieren, aber die Schätzungen werden weniger zuverlässig. Auch zusätzliche Verluste und die Umgebung beeinflussen die Genauigkeit.',
    it: 'La regola di 0,1 λ per la circonferenza sostiene l’approssimazione di corrente uniforme. Non è un limite fisico: una loop può funzionare oltre, ma le stime diventano meno affidabili. Anche le altre perdite e l’ambiente influenzano la precisione.'
  };
  const voltageNotes = {
    en: 'Estimated voltage at resonance, assuming the entered power is accepted by the loop. Compare the peak value (not RMS) with the capacitor’s rated voltage, and keep a safety margin. Also check its current rating and operating conditions. Some calculators, such as VK3CPU, show RMS: peak = RMS × 1.41.',
    fr: 'Tension estimée à la résonance, en supposant que la boucle accepte la puissance indiquée. Comparez la valeur de crête (pas la valeur efficace) à la tension nominale du condensateur, avec une marge de sécurité. Vérifiez aussi le courant admissible et les conditions d’utilisation. Certains calculateurs, comme VK3CPU, affichent la valeur efficace : crête = efficace × 1,41.',
    de: 'Geschätzte Spannung bei Resonanz, wenn die Loop die eingegebene Leistung aufnimmt. Den Spitzenwert (nicht den Effektivwert) mit der Nennspannung des Kondensators vergleichen und eine Sicherheitsreserve einplanen. Auch Strombelastbarkeit und Betriebsbedingungen prüfen. Manche Rechner wie VK3CPU zeigen den Effektivwert: Spitze = Effektivwert × 1,41.',
    it: 'Tensione stimata alla risonanza, assumendo che la loop assorba la potenza indicata. Confronta il valore di picco (non quello efficace) con la tensione nominale del condensatore, con un margine di sicurezza. Verifica anche la corrente nominale e le condizioni d’uso. Alcuni calcolatori, come VK3CPU, mostrano il valore efficace: picco = efficace × 1,41.'
  };
  const warning = {
    en: '⚠ Beyond the 0.1 λ small-loop guideline at {freq:g} MHz: the efficiency estimate is less reliable.',
    fr: '⚠ Au-delà de la règle de petite boucle (0,1 λ) à {freq:g} MHz : le rendement estimé est moins fiable.',
    de: '⚠ Jenseits der Kleinloop-Näherung (0,1 λ) bei {freq:g} MHz: Der geschätzte Wirkungsgrad ist weniger zuverlässig.',
    it: '⚠ Oltre la regola per loop piccole (0,1 λ) a {freq:g} MHz: il rendimento stimato è meno affidabile.'
  };
  const sizeGuideline = {
    en: 'As loop circumference increases, the simple small-loop approximation becomes less reliable. Choose a design limit of 0.1 λ or 0.25 λ; neither is a physical cutoff.',
    fr: 'Lorsque la circonférence augmente, l’approximation simple de petite boucle devient moins fiable. Choisissez une limite de 0,1 λ ou 0,25 λ ; aucune ne constitue une coupure physique.',
    de: 'Mit zunehmendem Umfang wird die einfache Kleinloop-Näherung weniger zuverlässig. Wählen Sie 0,1 λ oder 0,25 λ als Entwurfsgrenze; keine davon ist eine physikalische Grenze.',
    it: 'All’aumentare della circonferenza, l’approssimazione per loop piccole diventa meno affidabile. Scegli 0,1 λ o 0,25 λ come limite di progetto; nessuno dei due è un confine fisico.'
  };
  const lossDefaults = {
    en: 'Default 25 mΩ is an illustrative starting value, not a prediction for a particular build. Try several values; use 0 for an idealised comparison.',
    fr: 'La valeur par défaut de 25 mΩ est un point de départ illustratif, pas une prévision pour une construction donnée. Essayez plusieurs valeurs ; utilisez 0 pour une comparaison idéalisée.',
    de: 'Der Standardwert 25 mΩ ist ein illustrativer Ausgangswert und keine Vorhersage für einen bestimmten Aufbau. Vergleichen Sie mehrere Werte; 0 steht für einen idealisierten Vergleich.',
    it: 'Il valore predefinito di 25 mΩ è un punto di partenza illustrativo, non una previsione per una costruzione specifica. Confronta più valori; usa 0 per un confronto idealizzato.'
  };
  const capMinimum = {
    en: 'Use the capacitor data sheet to find its minimum capacitance. Add an estimate for additional wiring and component stray capacitance; the model already includes an estimate of distributed loop capacitance, so avoid counting the same contribution twice. At the upper edge of the highest selected band, the required external capacitance must be at least the entered minimum. Otherwise this model does not predict tuning with that capacitor. The default 15 pF is illustrative; actual values vary by component and installation.',
    fr: 'Relevez la capacité minimale dans la fiche technique du condensateur. Ajoutez une estimation des capacités parasites supplémentaires du câblage et des composants ; le modèle inclut déjà une estimation de la capacité répartie de la boucle, à ne pas compter deux fois. À l’extrémité supérieure de la bande la plus haute, la capacité externe nécessaire doit atteindre au moins la valeur saisie. Sinon, le modèle ne prévoit pas l’accord avec ce condensateur. Les 15 pF par défaut sont indicatifs ; les valeurs réelles dépendent du composant et de l’installation.',
    de: 'Die minimale Kapazität steht im Datenblatt des Kondensators. Zusätzliche Streukapazität von Verdrahtung und Bauteilen abschätzen und hinzufügen; die verteilte Loop-Kapazität ist im Modell bereits geschätzt und darf nicht doppelt gezählt werden. Am oberen Ende des höchsten gewählten Bandes muss die benötigte externe Kapazität mindestens dem eingegebenen Minimum entsprechen. Andernfalls sagt das Modell mit diesem Kondensator keine Abstimmung voraus. Die voreingestellten 15 pF sind ein Beispiel; tatsächliche Werte hängen von Bauteil und Aufbau ab.',
    it: 'Ricava la capacità minima dalla scheda tecnica del condensatore. Aggiungi una stima delle capacità parassite aggiuntive di cablaggio e componenti; il modello include già una stima della capacità distribuita della loop, quindi non conteggiarla due volte. All’estremo superiore della banda più alta, la capacità esterna richiesta deve essere almeno pari al minimo inserito. Altrimenti il modello non prevede l’accordo con quel condensatore. I 15 pF predefiniti sono indicativi; i valori reali dipendono dal componente e dall’installazione.'
  };
  for (const l of langs) {
    D[l].description = descriptions[l];
    D[l].popup = limitNotes[l];
    VOLTAGE_TEXT[l][2] = voltageNotes[l];
    UI.warnOptimistic[l] = warning[l];
    UI.welcome[l].points[2][2] = sizeGuideline[l];
    UI.capMinInfo[l][1] = capMinimum[l];
    LOSS_INFO[l][1] = LOSS_INFO[l][1].replace(/<br><br>(Default 25 mΩ|Valeur par défaut 25 mΩ|Standardwert 25 mΩ|Valore predefinito 25 mΩ)[\s\S]*$/, '<br><br>' + lossDefaults[l]);
  }
  UI.welcome.en.points[0] = ['📏', 'A larger loop can radiate more', 'Within this model, a larger loop generally has higher estimated efficiency. The app searches within the selected size, tuning and model limits.'];
  UI.welcome.fr.points[0] = ['📏', 'Une boucle plus grande rayonne davantage', 'Dans ce modèle, une boucle plus grande présente généralement un meilleur rendement estimé. La recherche respecte les limites de taille, d’accord et du modèle.'];
  UI.welcome.de.points[0] = ['📏', 'Eine größere Loop strahlt mehr ab', 'In diesem Modell ergibt eine größere Loop meist einen höheren geschätzten Wirkungsgrad. Die Suche beachtet die gewählten Größen-, Abstimm- und Modellgrenzen.'];
  UI.welcome.it.points[0] = ['📏', 'Una loop più grande irradia di più', 'In questo modello, una loop più grande ha generalmente un rendimento stimato maggiore. La ricerca rispetta i limiti scelti di dimensione, accordo e modello.'];
  UI.welcome.en.points[1][2] = 'At the top of the highest band, the required capacitance must be at least the entered minimum. In this model the capacitor minimum can limit loop size; 15 pF is an illustrative default.';
  UI.welcome.fr.points[1][2] = 'En haut de la bande la plus haute, la capacité nécessaire doit atteindre au moins le minimum saisi. Dans ce modèle, le minimum du condensateur peut limiter la taille ; 15 pF est une valeur indicative.';
  UI.welcome.de.points[1][2] = 'Am oberen Ende des höchsten Bandes muss die benötigte Kapazität mindestens dem eingegebenen Minimum entsprechen. Im Modell kann die minimale Kapazität die Größe begrenzen; 15 pF ist ein Beispielwert.';
  UI.welcome.it.points[1][2] = 'All’estremo superiore della banda più alta, la capacità richiesta deve essere almeno pari al minimo inserito. Nel modello il minimo del condensatore può limitare la dimensione; 15 pF è indicativo.';
  UI.welcome.en.points[3][1] = 'The highest estimated efficiency';
  UI.welcome.fr.points[3][1] = 'Le meilleur rendement estimé';
  UI.welcome.de.points[3][1] = 'Der höchste geschätzte Wirkungsgrad';
  UI.welcome.it.points[3][1] = 'Il miglior rendimento stimato';
  UI.subtitle.fr = 'Conception et analyse d’antennes à boucle magnétique';
  UI.currentHint.de = 'Effektivstrom in der Loop bei Resonanz und angenommener Leistung. Dient zur Beurteilung von Verbindungen, Kupferbändern und Strombelastbarkeit des Kondensators.';
  UI.noValidHint.fr = 'Essayez une bande supérieure moins élevée, un condensateur à capacité minimale plus faible ou une limite de taille plus grande.';
  UI.legendCapLow.it = 'Sotto la capacità minima (almeno all’estremo superiore della banda): questo condensatore non può accordare tutta la banda secondo il modello.';
  // Short labels so the dropdown isn't cut off; the "less reliable" caveat is in the ⓘ info.
  UI.maxCircOptions.en = ['0.1 λ (conservative)', '0.25 λ (extended)'];
  UI.maxCircOptions.fr = ['0,1 λ (prudent)', '0,25 λ (étendu)'];
  UI.maxCircOptions.de = ['0,1 λ (vorsichtig)', '0,25 λ (erweitert)'];
  UI.maxCircOptions.it = ['0,1 λ (prudente)', '0,25 λ (esteso)'];
  const theoretical = {
    en: ['<b>Loop size.</b> Within this model, radiation resistance grows with (size × frequency)<sup>4</sup>; doubling diameter multiplies it by 16.', '<b>The capacitor can limit size.</b> Its minimum capacitance can restrict the highest tunable frequency and loop diameter; space and model limits also matter.', '<b>Small-loop guideline.</b> The model assumes uniform current. A circumference below 0.1 λ supports this approximation but does not guarantee accuracy; beyond it estimates are less reliable.', '<b>Coupling loop.</b> A loop around D/5 is a starting point for inductive coupling; adjust its size and position to obtain a suitable match.'],
    fr: ['<b>Taille de la boucle.</b> Dans ce modèle, la résistance de rayonnement croît comme (taille × fréquence)<sup>4</sup> ; doubler le diamètre la multiplie par 16.', '<b>Le condensateur peut limiter la taille.</b> Sa capacité minimale peut limiter la fréquence accordable et le diamètre ; l’espace et les limites du modèle comptent aussi.', '<b>Règle de petite boucle.</b> Le modèle suppose un courant uniforme. Sous 0,1 λ de circonférence, cette approximation est applicable sans garantie de précision ; au-delà, les estimations sont moins fiables.', '<b>Boucle de couplage.</b> Un diamètre d’environ D/5 est un point de départ ; ajustez la taille et la position pour obtenir une adaptation convenable.'],
    de: ['<b>Loop-Größe.</b> In diesem Modell wächst der Strahlungswiderstand mit (Größe × Frequenz)<sup>4</sup>; doppelter Durchmesser ergibt das 16-Fache.', '<b>Der Kondensator kann die Größe begrenzen.</b> Seine Minimalkapazität kann die abstimmbare Frequenz und den Durchmesser einschränken; Platz und Modellgrenzen zählen ebenfalls.', '<b>Kleinloop-Näherung.</b> Das Modell setzt gleichmäßigen Strom voraus. Unter 0,1 λ Umfang ist die Näherung anwendbar, ohne Genauigkeitsgarantie; darüber sind Schätzungen weniger zuverlässig.', '<b>Koppelschleife.</b> Etwa D/5 ist ein Ausgangspunkt für induktive Kopplung; Größe und Position für eine geeignete Anpassung einstellen.'],
    it: ['<b>Dimensione della loop.</b> In questo modello la resistenza di radiazione cresce con (dimensione × frequenza)<sup>4</sup>; raddoppiando il diametro aumenta di 16 volte.', '<b>Il condensatore può limitare la dimensione.</b> La capacità minima può limitare frequenza accordabile e diametro; contano anche spazio e limiti del modello.', '<b>Approssimazione per loop piccole.</b> Il modello assume corrente uniforme. Sotto 0,1 λ di circonferenza l’approssimazione è applicabile senza garantire precisione; oltre, le stime sono meno affidabili.', '<b>Loop di accoppiamento.</b> Circa D/5 è un punto di partenza per l’accoppiamento induttivo; regola dimensione e posizione per ottenere un adattamento adeguato.']
  };
  for (const l of langs) {
    const p = THEORY[l].points;
    p[0] = theoretical[l][0]; p[2] = theoretical[l][1]; p[4] = theoretical[l][2]; p[5] = theoretical[l][3];
  }
  THEORY.en.points[3] = '<b>High Q.</b> Bandwidth can be narrow, sometimes requiring retuning after only a few kHz. Voltage and current can be high.';
  THEORY.fr.points[3] = '<b>Q élevé.</b> La bande passante peut être étroite et nécessiter un réaccord après quelques kHz. Tension et courant peuvent être élevés.';
  THEORY.de.points[3] = '<b>Hohe Güte.</b> Die Bandbreite kann schmal sein; manchmal ist schon nach wenigen kHz Nachstimmen nötig. Spannung und Strom können hoch sein.';
  THEORY.it.points[3] = '<b>Q alto.</b> La banda può essere stretta e richiedere il riaccordo dopo pochi kHz. Tensione e corrente possono essere elevate.';
  THEORY.de.points[1] = THEORY.de.points[1].replace('breite Bänder', 'breite Kupferbänder');
  UI.qInfo.en[1] = UI.qInfo.en[1].replace('with a high Q you have to retune the capacitor every few kHz', 'a high Q can require frequent retuning, sometimes after only a few kHz');
  UI.qInfo.fr[1] = UI.qInfo.fr[1].replace('avec un Q élevé, il faut réaccorder le condensateur tous les quelques kHz', 'un Q élevé peut nécessiter un réaccord fréquent, parfois après quelques kHz');
  UI.qInfo.de[1] = UI.qInfo.de[1].replace('Bei hoher Güte muss der Kondensator alle paar kHz nachgestimmt werden', 'Bei hoher Güte kann häufiges Nachstimmen nötig sein, manchmal nach wenigen kHz');
  UI.qInfo.it[1] = UI.qInfo.it[1].replace('con un Q alto bisogna riaccordare il condensatore ogni pochi kHz', 'un Q alto può richiedere riaccordi frequenti, talvolta dopo pochi kHz');
  UI.legendDash.en = 'No positive tuning capacitance predicted by this model at this frequency.';
  UI.legendDash.fr = 'Le modèle ne prévoit pas de capacité d’accord positive à cette fréquence.';
  UI.legendDash.de = 'Das Modell sagt bei dieser Frequenz keine positive Abstimmkapazität voraus.';
  UI.legendDash.it = 'Il modello non prevede una capacità di accordo positiva a questa frequenza.';
  UI.legendCapLow.en = 'Below the entered capacitor minimum at least at the upper band edge: this model does not predict tuning across the whole band with this capacitor.';
  UI.legendCapLow.fr = 'Sous le minimum saisi au moins en haut de bande : ce modèle ne prévoit pas l’accord de toute la bande avec ce condensateur.';
  UI.legendCapLow.de = 'Mindestens am oberen Bandende unter dem eingegebenen Minimum: Das Modell sagt mit diesem Kondensator keine Abstimmung des gesamten Bandes voraus.';
  UI.legendCapLow.it = 'Sotto il minimo inserito almeno all’estremo superiore della banda: il modello non prevede l’accordo dell’intera banda con questo condensatore.';
  UI.analyseResult.en = UI.analyseResult.en.replace('Capacitor range needed', 'Estimated required tuning-capacitance range');
  UI.resultDesign.en = UI.resultDesign.en.replace('Capacitor range needed', 'Estimated required tuning-capacitance range');
  const dbNotes = {en: 'Efficiency in dB is relative to a lossless antenna accepting the same power; it is not gain in dBi or dBd.', fr: 'Le rendement en dB est exprimé par rapport à une antenne sans pertes acceptant la même puissance ; ce n’est pas un gain en dBi ou dBd.', de: 'Der Wirkungsgrad in dB bezieht sich auf eine verlustlose Antenne mit gleicher aufgenommener Leistung; er ist kein Gewinn in dBi oder dBd.', it: 'Il rendimento in dB è riferito a un’antenna senza perdite che assorbe la stessa potenza; non è un guadagno in dBi o dBd.'};
  for (const l of langs) D[l].description += ' ' + dbNotes[l];
  const fixFrench = (value) => {
    if (typeof value === 'string') return value.replace(/loops\b/g, 'boucles').replace(/loop\b/g, 'boucle').replace(/Loop\b/g, 'Boucle').replace(/possibilité de réglage/g, 'possibilité d’accord');
    if (Array.isArray(value)) { for (let i = 0; i < value.length; i++) value[i] = fixFrench(value[i]); }
    else if (value && typeof value === 'object') for (const k of Object.keys(value)) value[k] = fixFrench(value[k]);
    return value;
  };
  [D, LOSS_INFO, LOSS_LABEL, MARKER_INFO, CAP_INFO, VOLTAGE_TEXT, SCHEMATIC, BW_TEXT, CIRC_WAVELENGTH, BEST_LABELS].forEach((object) => { if (object.fr) object.fr = fixFrench(object.fr); });
  for (const entry of Object.values(UI)) if (entry && entry.fr) entry.fr = fixFrench(entry.fr);
  THEORY.fr = fixFrench(THEORY.fr);
  THEORY.fr.lead = THEORY.fr.lead.replace('La boucle est l’inductance L', 'La boucle constitue l’inductance L');
  THEORY.it.labels[4] = 'Rendimento';
  D.it.title = 'Rendimento stimato'; D.it.efficiency = 'Rendimento';
}
