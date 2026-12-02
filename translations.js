// Texts in English, French, German and Italian.
const D = {
 "fr": {
  "window": "Concepteur de loop magnétique",
  "heading": "Concevoir votre première loop",
  "intro": "Choisissez la bande la plus basse, l’espace disponible et la performance souhaitée. La fréquence affichée sert au calcul.",
  "band": "Bande la plus basse",
  "max_loop": "Diamètre maximal de la loop",
  "material": "Matériau du tube",
  "max_tube": "Plus grand tube envisagé",
  "custom_tube": "Diamètre personnalisé du tube",
  "goal": "Objectif de performance",
  "custom_goal": "Rendement minimal personnalisé",
  "loss": "Pertes supplémentaires estimées",
  "copper": "Cuivre",
  "aluminium": "Aluminium",
  "compact": "Compact · 10 %",
  "balanced": "Équilibré · 25 %",
  "high": "Performance supérieure · 50 %",
  "custom": "Personnalisé",
  "loss_note": "Les pertes supplémentaires incluent les connexions et l’environnement. Zéro donne une estimation optimiste.",
  "button": "Trouver une loop",
  "title": "Rendement estimé",
  "description": "Zone verte du graphique : loop assez petite (circonférence sous 0,1 λ), les formules sont fiables. Zone rouge : loop trop grande pour ces formules, les valeurs sont optimistes ; dans les tableaux, ces valeurs sont en orange.",
  "table_band": "Bande",
  "efficiency": "Rendement",
  "frequency": "Fréquence",
  "limit": "Limite de petite loop",
  "design_freq": "Fréquence de conception",
  "why": "Pourquoi cette limite ?",
  "changed": "Les paramètres ont changé. Relancez la recherche.",
  "explanation": "Le rendement indique la puissance rayonnée. À {value:g} %, environ {value:g} W sur 100 W fournis à la loop sont rayonnés ; le reste est perdu. Objectif minimal à la fréquence choisie.",
  "result": "Diamètre de loop suggéré : {diameter:.3f} m\nDiamètre extérieur du tube : {tube:g} mm\nRendement estimé à {freq:g} MHz : {eff:pct} % ({eff:db} dB)\n\nLimite du modèle : environ {limit:.1f} MHz. La possibilité de réglage dépend notamment de la construction.",
  "no_match": "Aucune solution ne satisfait cet objectif. Meilleur rendement estimé : {eff:pct} % ({eff:db} dB) avec une loop de {diameter:.3f} m et un tube de {tube:g} mm. Essayez un objectif inférieur ou des dimensions maximales plus grandes.",
  "no_valid": "Aucune loop valide ne correspond aux limites choisies.",
  "popup": "La circonférence de la loop est limitée à environ un dixième de la longueur d’onde. Cette règle facilite l’approximation d’un courant presque uniforme. Ce n’est pas une frontière physique stricte : la loop peut fonctionner au-delà, mais cette estimation devient moins fiable. Le vert ne garantit pas la performance réelle."
 },
 "de": {
  "window": "Magnetloop-Designer",
  "heading": "Ihre erste Loop entwerfen",
  "intro": "Wählen Sie das niedrigste Band, den verfügbaren Platz und das gewünschte Leistungsziel. Die angezeigte Frequenz ist der Auslegungspunkt.",
  "band": "Niedrigstes Betriebsband",
  "max_loop": "Maximaler Loop-Durchmesser",
  "material": "Rohrmaterial",
  "max_tube": "Größtes berücksichtigtes Rohr",
  "custom_tube": "Eigener Rohrdurchmesser",
  "goal": "Leistungsziel",
  "custom_goal": "Eigener Mindestwirkungsgrad",
  "loss": "Geschätzter zusätzlicher Verlust",
  "copper": "Kupfer",
  "aluminium": "Aluminium",
  "compact": "Kompakt · 10 %",
  "balanced": "Ausgewogen · 25 %",
  "high": "Höhere Leistung · 50 %",
  "custom": "Benutzerdefiniert",
  "loss_note": "Zusätzliche Verluste umfassen Verbindungen und Umgebung. Null ergibt eine optimistische Schätzung.",
  "button": "Loop berechnen",
  "title": "Geschätzter Wirkungsgrad",
  "description": "Grüner Bereich im Diagramm: Loop klein genug (Umfang unter 0,1 λ), die Formeln sind zuverlässig. Roter Bereich: Loop zu groß für diese Formeln, die Werte sind optimistisch; in den Tabellen erscheinen diese Werte orange.",
  "table_band": "Band",
  "efficiency": "Wirkungsgrad",
  "frequency": "Frequenz",
  "limit": "Grenze für kleine Loops",
  "design_freq": "Auslegungsfrequenz",
  "why": "Warum diese Grenze?",
  "changed": "Eingaben geändert. Bitte die Berechnung erneut starten.",
  "explanation": "Der Wirkungsgrad beschreibt die abgestrahlte Leistung. Bei {value:g} % werden etwa {value:g} W von 100 W an der Loop abgestrahlt; der Rest geht verloren. Dies ist das Mindestziel bei der gewählten Frequenz.",
  "result": "Vorgeschlagener Loop-Durchmesser: {diameter:.3f} m\nRohr-Außendurchmesser: {tube:g} mm\nGeschätzter Wirkungsgrad bei {freq:g} MHz: {eff:pct} % ({eff:db} dB)\n\nModellgrenze: etwa {limit:.1f} MHz. Die Abstimmbarkeit hängt unter anderem vom Aufbau ab.",
  "no_match": "Kein Entwurf erfüllt das Ziel. Bester geschätzter Wirkungsgrad: {eff:pct} % ({eff:db} dB) bei {diameter:.3f} m Loop- und {tube:g} mm Rohrdurchmesser. Wählen Sie ein niedrigeres Ziel oder größere Abmessungen.",
  "no_valid": "Keine gültige Loop passt zu diesen Grenzen.",
  "popup": "Der Loop-Umfang wird auf etwa ein Zehntel der Wellenlänge begrenzt. Diese Faustregel unterstützt die Annahme eines annähernd gleichmäßigen Stroms. Sie ist keine scharfe physikalische Grenze: Die Loop kann darüber hinaus funktionieren, aber diese Schätzung wird unzuverlässiger. Grün garantiert keine tatsächliche Leistung."
 },
 "it": {
  "window": "Progettista di loop magnetiche",
  "heading": "Progetta la tua prima loop",
  "intro": "Scegli la banda più bassa, lo spazio disponibile e le prestazioni desiderate. La frequenza indicata è il punto di progetto.",
  "band": "Banda operativa più bassa",
  "max_loop": "Diametro massimo della loop",
  "material": "Materiale del tubo",
  "max_tube": "Tubo più grande da considerare",
  "custom_tube": "Diametro tubo personalizzato",
  "goal": "Obiettivo di prestazione",
  "custom_goal": "Efficienza minima personalizzata",
  "loss": "Perdite aggiuntive stimate",
  "copper": "Rame",
  "aluminium": "Alluminio",
  "compact": "Compatta · 10%",
  "balanced": "Bilanciata · 25%",
  "high": "Prestazioni superiori · 50%",
  "custom": "Personalizzato",
  "loss_note": "Le perdite aggiuntive includono connessioni e ambiente. Zero produce una stima ottimistica.",
  "button": "Trova una loop",
  "title": "Efficienza stimata",
  "description": "Zona verde del grafico: loop abbastanza piccola (circonferenza sotto 0,1 λ), le formule sono affidabili. Zona rossa: loop troppo grande per queste formule, i valori sono ottimistici; nelle tabelle questi valori sono in arancione.",
  "table_band": "Banda",
  "efficiency": "Efficienza",
  "frequency": "Frequenza",
  "limit": "Limite per loop piccola",
  "design_freq": "Frequenza di progetto",
  "why": "Perché questo limite?",
  "changed": "Parametri modificati. Esegui di nuovo la ricerca.",
  "explanation": "L’efficienza indica la potenza irradiata. Al {value:g}%, circa {value:g} W ogni 100 W forniti alla loop vengono irradiati; il resto è perso. Questo è l’obiettivo minimo alla frequenza scelta.",
  "result": "Diametro loop suggerito: {diameter:.3f} m\nDiametro esterno del tubo: {tube:g} mm\nEfficienza stimata a {freq:g} MHz: {eff:pct}% ({eff:db} dB)\n\nLimite del modello: circa {limit:.1f} MHz. La possibilità di accordo dipende anche dalla costruzione.",
  "no_match": "Nessun progetto raggiunge l’obiettivo. Migliore efficienza stimata: {eff:pct}% ({eff:db} dB) con loop da {diameter:.3f} m e tubo da {tube:g} mm. Riduci l’obiettivo o aumenta le dimensioni massime.",
  "no_valid": "Nessuna loop valida rientra nei limiti scelti.",
  "popup": "La circonferenza della loop è limitata a circa un decimo della lunghezza d’onda. Questa regola sostiene l’approssimazione di corrente quasi uniforme. Non è un confine fisico netto: la loop può funzionare oltre, ma questa stima diventa meno affidabile. Il verde non garantisce le prestazioni effettive."
 },
 "en": {
  "window": "Magnetic Loop Designer",
  "heading": "Design your first loop",
  "intro": "Choose the lowest band, available space and performance goal. The frequency shown is the design point.",
  "band": "Lowest operating band",
  "max_loop": "Maximum loop diameter",
  "material": "Tube material",
  "max_tube": "Largest tube to consider",
  "custom_tube": "Custom tube diameter",
  "goal": "Performance goal",
  "custom_goal": "Custom minimum efficiency",
  "loss": "Estimated additional loss",
  "copper": "Copper",
  "aluminium": "Aluminium",
  "compact": "Compact · 10%",
  "balanced": "Balanced · 25%",
  "high": "Higher performance · 50%",
  "custom": "Custom",
  "loss_note": "Additional loss includes connections and surroundings. Zero gives an optimistic estimate.",
  "button": "Find a loop design",
  "title": "Estimated efficiency",
  "description": "Green area in the chart: the loop is small enough (circumference below 0.1 λ) and the formulas are reliable. Red area: the loop is too large for these formulas and the values are optimistic; in the tables, these values are shown in orange.",
  "table_band": "Band",
  "efficiency": "Efficiency",
  "frequency": "Frequency",
  "limit": "Small-loop limit",
  "design_freq": "Design frequency",
  "why": "Why this limit?",
  "changed": "Inputs changed. Find a design to update the result.",
  "explanation": "Efficiency describes radiated power. At {value:g}%, approximately {value:g} W of every 100 W supplied to the loop is radiated; the rest is lost. This is the minimum goal at the selected frequency.",
  "result": "Suggested loop diameter: {diameter:.3f} m\nTube outside diameter: {tube:g} mm\nEstimated efficiency at {freq:g} MHz: {eff:pct}% ({eff:db} dB)\n\nModel limit: approximately {limit:.1f} MHz. Tuning and construction must be considered separately.",
  "no_match": "No design meets this goal. Best estimated efficiency: {eff:pct}% ({eff:db} dB) with a {diameter:.3f} m loop and {tube:g} mm tube. Try a lower goal or larger size limits.",
  "no_valid": "No valid loop fits these limits.",
  "popup": "The loop circumference is limited to about one tenth of the wavelength. This guideline supports the assumption of nearly uniform current. It is not a sharp physical boundary: the loop may work beyond it, but this estimate becomes less reliable. Green does not guarantee actual performance."
 }
};
const BEST_LABELS = {
 "en": [
  "Show highest efficiency",
  "Highest estimated efficiency within your limits:\n"
 ],
 "fr": [
  "Afficher le rendement maximal",
  "Rendement estimé maximal selon vos limites :\n"
 ],
 "de": [
  "Höchsten Wirkungsgrad anzeigen",
  "Höchster geschätzter Wirkungsgrad innerhalb Ihrer Grenzen:\n"
 ],
 "it": [
  "Mostra la massima efficienza",
  "Massima efficienza stimata entro i limiti scelti:\n"
 ]
};
const PIPE_LENGTH = {
 "en": "\nApproximate tube length: {length:.3f} m (centreline circumference; allow for gap and connections).",
 "fr": "\nLongueur approximative du tube : {length:.3f} m (circonférence à l’axe ; prévoir la coupure et les raccords).",
 "de": "\nUngefähre Rohrlänge: {length:.3f} m (Umfang auf der Mittellinie; Spalt und Anschlüsse berücksichtigen).",
 "it": "\nLunghezza approssimativa del tubo: {length:.3f} m (circonferenza sulla linea centrale; considerare interruzione e collegamenti)."
};
const LOSS_INFO = {
 "en": [
  "What are other losses?",
  "The tube’s resistance is calculated separately. Other loss resistance represents estimated losses from capacitor contacts, joints, connections and surroundings. Enter zero for an idealised estimate. Values such as 10, 25, 50 and 100 mΩ are examples for exploring sensitivity, not predictions for a particular build.<br><br>An ARRL product review reports a 12.5 mΩ equivalent series resistance for the vacuum capacitor of one specific commercial loop; this is not the total antenna loss. VK3CPU describes a published 7 MHz example with approximately 190 mΩ capacitor contact resistance and 30 mΩ ground loss for a particular installation. Actual losses vary with frequency, construction and surroundings.<br><br>Default 25 mΩ: a good capacitor and solid joints. Use 0 for the theoretical best case."
 ],
 "fr": [
  "Que sont les autres pertes ?",
  "La résistance du tube est calculée séparément. Cette résistance supplémentaire représente les pertes estimées des contacts du condensateur, des joints, des connexions et de l’environnement. Zéro donne une estimation idéalisée. Les valeurs 10, 25, 50 et 100 mΩ sont des exemples pour étudier la sensibilité, pas des prévisions pour une construction donnée.<br><br>Un essai ARRL indique une résistance série équivalente de 12,5 mΩ pour le condensateur sous vide d’une loop commerciale précise ; ce n’est pas la perte totale. VK3CPU décrit un exemple publié à 7 MHz avec environ 190 mΩ de contacts et 30 mΩ de pertes au sol pour une installation précise. Les pertes réelles varient avec la fréquence, la construction et l’environnement.<br><br>Valeur par défaut 25 mΩ : un bon condensateur et des raccords solides. Utilisez 0 pour le meilleur cas théorique."
 ],
 "de": [
  "Was sind andere Verluste?",
  "Der Rohrwiderstand wird separat berechnet. Der zusätzliche Widerstand steht für geschätzte Verluste an Kondensatorkontakten, Verbindungen und in der Umgebung. Null ergibt eine idealisierte Schätzung. 10, 25, 50 und 100 mΩ sind Beispiele für eine Empfindlichkeitsanalyse, keine Vorhersagen für einen bestimmten Aufbau.<br><br>Ein ARRL-Test nennt 12,5 mΩ äquivalenten Serienwiderstand für den Vakuumkondensator einer bestimmten kommerziellen Loop; das ist nicht der Gesamtverlust. VK3CPU beschreibt ein veröffentlichtes Beispiel bei 7 MHz mit etwa 190 mΩ Kontakt- und 30 mΩ Bodenverlust für eine bestimmte Installation. Tatsächliche Verluste hängen von Frequenz, Aufbau und Umgebung ab.<br><br>Standardwert 25 mΩ: guter Kondensator und solide Verbindungen. 0 ergibt den theoretischen Bestfall."
 ],
 "it": [
  "Che cosa sono le altre perdite?",
  "La resistenza del tubo è calcolata separatamente. La resistenza aggiuntiva rappresenta le perdite stimate di contatti del condensatore, giunzioni, collegamenti e ambiente. Zero fornisce una stima idealizzata. Valori come 10, 25, 50 e 100 mΩ sono esempi per valutare la sensibilità, non previsioni per una costruzione specifica.<br><br>Una recensione ARRL riporta una resistenza serie equivalente di 12,5 mΩ per il condensatore sottovuoto di una specifica loop commerciale; non è la perdita totale. VK3CPU descrive un esempio pubblicato a 7 MHz con circa 190 mΩ di resistenza dei contatti e 30 mΩ di perdite nel terreno per una specifica installazione. Le perdite reali variano con frequenza, costruzione e ambiente.<br><br>Valore predefinito 25 mΩ: un buon condensatore e giunzioni solide. Usa 0 per il caso teorico migliore."
 ]
};
const LOSS_LABEL = {
 "en": "Other loss resistance",
 "fr": "Résistance des autres pertes",
 "de": "Sonstiger Verlustwiderstand",
 "it": "Resistenza delle altre perdite"
};
const MARKER_INFO = {
 "en": [
  "Band",
  "Frequency",
  "Estimated efficiency",
  "Beyond small-loop limit; less reliable"
 ],
 "fr": [
  "Bande",
  "Fréquence",
  "Rendement estimé",
  "Au-delà de la limite ; moins fiable"
 ],
 "de": [
  "Band",
  "Frequenz",
  "Geschätzter Wirkungsgrad",
  "Jenseits der Modellgrenze; weniger zuverlässig"
 ],
 "it": [
  "Banda",
  "Frequenza",
  "Efficienza stimata",
  "Oltre il limite del modello; meno affidabile"
 ]
};
const CAP_INFO = {
 "en": [
  "Tuning capacitance",
  "How is capacitance calculated?",
  "The required external capacitance is C = 1 / ((2πf)²L) − C_loop. The loop inductance is L = μ₀r [ln(8r/a) − 2], and the estimated distributed capacitance is C_loop = 2.69 pF per metre of loop circumference. Here r is loop radius, a is tube radius and f is frequency. The chart omits zero or negative values; the model does not predict a positive tuning capacitor there. These are approximations and actual tuning also depends on the capacitor, connections and surroundings."
 ],
 "fr": [
  "Capacité d’accord",
  "Comment calculer la capacité ?",
  "La capacité externe requise est C = 1 / ((2πf)²L) − C_loop. L’inductance est L = μ₀r [ln(8r/a) − 2], et la capacité répartie estimée est C_loop = 2,69 pF par mètre de circonférence. r est le rayon de la loop, a celui du tube et f la fréquence. Les valeurs nulles ou négatives ne sont pas tracées. Ces résultats sont approximatifs et dépendent aussi du condensateur, des raccords et de l’environnement."
 ],
 "de": [
  "Abstimmkapazität",
  "Wie wird die Kapazität berechnet?",
  "Die benötigte externe Kapazität ist C = 1 / ((2πf)²L) − C_loop. Die Induktivität ist L = μ₀r [ln(8r/a) − 2], die geschätzte verteilte Kapazität C_loop = 2,69 pF pro Meter Umfang. r ist der Loop-Radius, a der Rohrradius und f die Frequenz. Nullwerte und negative Werte werden nicht gezeichnet. Die Werte sind Näherungen; Kondensator, Anschlüsse und Umgebung beeinflussen die Abstimmung."
 ],
 "it": [
  "Capacità di accordo",
  "Come si calcola la capacità?",
  "La capacità esterna richiesta è C = 1 / ((2πf)²L) − C_loop. L’induttanza è L = μ₀r [ln(8r/a) − 2], e la capacità distribuita stimata è C_loop = 2,69 pF per metro di circonferenza. r è il raggio della loop, a quello del tubo e f la frequenza. I valori nulli o negativi non sono tracciati. Sono approssimazioni; anche condensatore, collegamenti e ambiente influenzano l’accordo."
 ]
};
const VOLTAGE_TEXT = {
 "en": [
  "Transmit power",
  "Estimated capacitor voltage",
  "Worst case: loop tuned exactly to the frequency and all transmit power reaching it (SWR 1:1). Use this to choose the capacitor’s voltage rating, with a safety margin. These are estimates.",
  "Capacitance",
  "Voltage"
 ],
 "fr": [
  "Puissance émise",
  "Tension estimée du condensateur",
  "Pire cas : loop accordée exactement sur la fréquence et toute la puissance d’émission y parvient (ROS 1:1). Utilisez cette valeur pour choisir la tension nominale du condensateur, avec une marge de sécurité. Ce sont des estimations.",
  "Capacité",
  "Tension"
 ],
 "de": [
  "Sendeleistung",
  "Geschätzte Kondensatorspannung",
  "Ungünstigster Fall: Loop exakt auf die Frequenz abgestimmt und die gesamte Sendeleistung kommt an (SWR 1:1). Danach die Spannungsfestigkeit des Kondensators wählen, mit Sicherheitsreserve. Dies sind Schätzungen.",
  "Kapazität",
  "Spannung"
 ],
 "it": [
  "Potenza trasmessa",
  "Tensione stimata del condensatore",
  "Caso peggiore: loop accordata esattamente sulla frequenza e tutta la potenza di trasmissione arriva alla loop (ROS 1:1). Usa questo valore per scegliere la tensione nominale del condensatore, con un margine di sicurezza. Sono stime.",
  "Capacità",
  "Tensione"
 ]
};
const SCHEMATIC = {
 "en": [
  "Loop dimensions",
  "Schematic — not to scale",
  "Loop diameter",
  "Tube diameter",
  "Tube length",
  "Material",
  "Find a design to see its dimensions."
 ],
 "fr": [
  "Dimensions de la loop",
  "Schéma — non à l’échelle",
  "Diamètre de la loop",
  "Diamètre du tube",
  "Longueur du tube",
  "Matériau",
  "Calculez une loop pour voir ses dimensions."
 ],
 "de": [
  "Loop-Abmessungen",
  "Schema — nicht maßstabsgetreu",
  "Loop-Durchmesser",
  "Rohrdurchmesser",
  "Rohrlänge",
  "Material",
  "Berechnen Sie eine Loop, um ihre Abmessungen zu sehen."
 ],
 "it": [
  "Dimensioni della loop",
  "Schema — non in scala",
  "Diametro della loop",
  "Diametro del tubo",
  "Lunghezza del tubo",
  "Materiale",
  "Calcola una loop per vedere le dimensioni."
 ]
};
const BW_TEXT = {
 "en": [
  "Ideal SWR bandwidth",
  "SWR threshold",
  "Bandwidth",
  "Ideal estimate: matched at resonance, fixed tuning and simple resonator. Coupling, tuner, feedline and equipment affect actual SWR. Check the radio or amplifier manual.",
  "How is SWR bandwidth estimated?",
  "For a high-Q series resonator perfectly matched at resonance, the estimated bandwidth at SWR S is BW ≈ (f / Q) × (S − 1) / √S. Q = 2πfL / R, with radiation, tube and entered other resistance included. This assumes the matching network gives a frequency-independent impedance transformation and stays fixed. It is not a measured SWR curve, nor a tuner matching-range guarantee. The approximation becomes less reliable outside the small-loop range and when Q is low."
 ],
 "fr": [
  "Bande passante ROS idéale",
  "Seuil ROS",
  "Bande passante",
  "Estimation idéale : adaptation à la résonance et réglage fixe. Le couplage, le coupleur, la ligne et le matériel influencent le ROS réel. Consultez le manuel.",
  "Comment estimer la bande passante ROS ?",
  "Pour un résonateur série à Q élevé parfaitement adapté à la résonance, BP ≈ (f / Q) × (S − 1) / √S, où S est le seuil ROS et Q = 2πfL / R. R inclut le rayonnement, le tube et les autres pertes saisies. La transformation d’impédance est supposée constante et le réglage fixe. Ce n’est ni une mesure ni une garantie de la plage du coupleur. L’approximation est moins fiable hors du domaine petite loop et pour un Q faible."
 ],
 "de": [
  "Ideale SWR-Bandbreite",
  "SWR-Grenze",
  "Bandbreite",
  "Ideale Schätzung: bei Resonanz angepasst, feste Abstimmung. Kopplung, Tuner, Leitung und Gerät beeinflussen das tatsächliche SWR. Handbuch beachten.",
  "Wie wird die SWR-Bandbreite geschätzt?",
  "Für einen Serienresonator mit hoher Güte und perfekter Anpassung bei Resonanz gilt näherungsweise BW ≈ (f / Q) × (S − 1) / √S, mit SWR-Grenze S und Q = 2πfL / R. R enthält Strahlungs-, Rohr- und eingegebene Zusatzverluste. Die Impedanztransformation wird als frequenzunabhängig und die Abstimmung als fest angenommen. Dies ist weder eine Messung noch eine Garantie für den Anpassbereich eines Tuners. Bei niedriger Güte und außerhalb des Kleinloop-Bereichs ist die Näherung weniger zuverlässig."
 ],
 "it": [
  "Larghezza di banda ROS ideale",
  "Soglia ROS",
  "Larghezza di banda",
  "Stima ideale: adattamento alla risonanza e accordo fisso. Accoppiamento, accordatore, linea e apparecchiatura influenzano il ROS reale. Consultare il manuale.",
  "Come si stima la banda ROS?",
  "Per un risonatore serie ad alto Q perfettamente adattato alla risonanza, BW ≈ (f / Q) × (S − 1) / √S, con soglia ROS S e Q = 2πfL / R. R comprende radiazione, tubo e altre perdite inserite. La trasformazione di impedenza è assunta costante e l’accordo fisso. Non è una misura né una garanzia dell’intervallo dell’accordatore. L’approssimazione è meno affidabile fuori dal campo delle loop piccole e con Q basso."
 ]
};
const CIRC_WAVELENGTH = {
 "en": "\nAt {freq:g} MHz: circumference = {ratio:.3f} λ ({percent:.1f}% of wavelength).",
 "fr": "\nÀ {freq:g} MHz : circonférence = {ratio:.3f} λ ({percent:.1f} % de la longueur d’onde).",
 "de": "\nBei {freq:g} MHz: Umfang = {ratio:.3f} λ ({percent:.1f} % der Wellenlänge).",
 "it": "\nA {freq:g} MHz: circonferenza = {ratio:.3f} λ ({percent:.1f}% della lunghezza d’onda)."
};
