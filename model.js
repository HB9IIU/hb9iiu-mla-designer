// Single-turn circular magnetic loop model (VK3CPU equations).
const MU0 = 4 * Math.PI * 1e-7;
const C0 = 299792458.0;

/**
 * @param {number} loopM loop diameter between conductor centres (m)
 * @param {number} conductorMm tube outside diameter (mm)
 * @param {number} conductivity S/m
 * @param {number} externalMilliohms additional loss resistance (mΩ)
 * @param {number[]} frequenciesMhz
 */
function calculate(loopM, conductorMm, conductivity, externalMilliohms, frequenciesMhz) {
  const diameter = loopM;
  const conductor = conductorMm * 0.001;
  if (diameter <= 0 || conductor <= 0 || conductor >= diameter || conductivity <= 0 || externalMilliohms < 0) {
    throw new Error('Enter positive dimensions, with conductor diameter smaller than loop diameter.');
  }
  const radius = diameter / 2, wireRadius = conductor / 2;
  const inductance = MU0 * radius * (Math.log(8 * radius / wireRadius) - 2);
  if (inductance <= 0) throw new Error('The conductor is too large relative to the loop for this model.');
  const perimeter = Math.PI * diameter;
  const n = frequenciesMhz.length;
  const efficiency = new Float64Array(n), capacitance = new Float64Array(n), radiation = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const f = frequenciesMhz[i] * 1e6;
    if (f <= 0) throw new Error('Frequency must be positive.');
    const rr = 20 * Math.PI ** 2 * (perimeter * f / C0) ** 4;
    const loss = radius / wireRadius * Math.sqrt(Math.PI * f * MU0 / conductivity);
    radiation[i] = rr;
    efficiency[i] = 100 * rr / (rr + loss + externalMilliohms * 0.001);
    capacitance[i] = (1 / ((2 * Math.PI * f) ** 2 * inductance) - 2.69e-12 * perimeter) * 1e12;
  }
  return { efficiency, capacitance, perimeter, inductance, radiation };
}

function linspace(a, b, n) {
  const out = new Array(n);
  for (let i = 0; i < n; i++) out[i] = a + (b - a) * i / (n - 1);
  return out;
}
