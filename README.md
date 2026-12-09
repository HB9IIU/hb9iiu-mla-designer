# HB9IIU MLA Designer

A browser-based designer for single-turn circular magnetic loop antennas, using the same formulae as described by [VK3CPU](https://miguelvaca.github.io/vk3cpu/magloop_equations.html). English, French, German and Italian.

**Use it online: https://hb9iiu.github.io/hb9iiu-mla-designer/**

![HB9IIU MLA Designer: a 40–20 m loop design](assets/screenshot.png)

**PDF report** for the same design ([download the sample PDF](assets/sample-report.pdf)):

<table>
  <tr>
    <td width="33%"><a href="assets/report-page-1.png"><img src="assets/report-page-1.png" alt="Report page 1: inputs, result and efficiency chart"></a></td>
    <td width="33%"><a href="assets/report-page-2.png"><img src="assets/report-page-2.png" alt="Report page 2: capacitor voltage, loop drawing and band table"></a></td>
    <td width="33%"><a href="assets/report-page-3.png"><img src="assets/report-page-3.png" alt="Report page 3: SWR bandwidth, S11 curves and bandwidth table"></a></td>
  </tr>
  <tr>
    <td width="33%"><a href="assets/report-page-4.png"><img src="assets/report-page-4.png" alt="Report page 4: design trade-offs: efficiency by frequency and by loop diameter, colour-coded matrix"></a></td>
    <td width="33%"><a href="assets/report-page-5.png"><img src="assets/report-page-5.png" alt="Report page 5: the alternatives in detail"></a></td>
    <td></td>
  </tr>
</table>

## Run

Use the link above, or download the files and open `index.html` in a browser. No installation or internet connection is needed: Plotly is bundled in the folder.

## Two modes

- **Design a loop**: finds the loop with the highest estimated efficiency on the lowest band that still tunes on the highest band. When the capacitor minimum limits the size, it shows what a lower highest band would give.
- **Analyse my loop**: enter the diameter and tube of an existing loop to see its efficiency, tuning range, capacitor voltage and SWR bandwidth. Results update as you type.

## What you get

- Efficiency and required capacitance across the bands, with a per-band table (efficiency, capacitance, peak capacitor voltage, loop current)
- Estimated capacitor voltage (peak and RMS) for the entered transmit power. Compare the **peak** value with the capacitor's rated voltage, with a safety margin
- Ideal SWR bandwidth and Q per band
- Tube length and coupling-loop size
- A PDF report (through the browser's print window; untick "Headers and footers" for a cleaner report)
- **Design trade-offs**: the best loop for every possible highest band, so you can see what you gain in efficiency by giving up the top bands (curves, loop-diameter plot, colour-coded matrix and detail table)
- An optional capacitor maximum, so you can check hardware you already own
- A clear explanation of what to change when no loop fits your limits
- A one-page Theory tab with the formulas used

## How the design search works

The search looks for the largest loop that meets all of these constraints, because efficiency increases with loop size:

- **Capacitor minimum** (default 15 pF): at the upper edge of the highest band (for example 29.7 MHz on 10 m) the loop must still need at least this capacitance, otherwise the top of the band cannot be tuned. This is often the limiting factor for multi-band loops. Band edges follow IARU Region 1.
- **Maximum circumference**: 0.25 λ (extended, default) or 0.1 λ (conservative) on the lowest band.
- **Size limit**: optional maximum loop diameter.
- Loop diameter at least ten times the tube outside diameter (thin-conductor approximation). This does not guarantee that a tube can be bent to that radius.

The search considers material-specific lists of representative retail tube outside diameters up to the selected maximum, or a custom diameter. Copper: 8, 10, 12, 15, 18, 22, 28, 35, 42, 54 mm (default 22). Aluminium: 10, 12, 15, 20, 25, 30, 40, 50 mm (default 20). Availability varies by supplier and country. Loop diameter is measured between conductor centres.

## Model and limits

Copper and aluminium conductivities follow VK3CPU (58 and 35 MS/m). The model assumes the tube wall is thick compared with skin depth, uniform current and free space. Other loss resistance (default 25 mΩ is an illustrative starting value) approximates capacitor, joint and environmental losses; zero is optimistic. These are estimates, not measurements.

Above a circumference of 0.1 λ the uniform-current assumption weakens and the efficiency estimate becomes less reliable; the chart shades this region and the table shows those values in orange. The 0.1-wavelength guideline is discussed in C. A. Balanis, [Antenna Theory: Analysis and Design, 3rd edition, p. 246](https://www.daskalakispiros.com/files/Ebooks/_Constantine_A._Balanis_Antenna_Theory_Analysis_and_Design%2C_3rd_Edition__2005.pdf#page=260). It is a guideline, not a sharp boundary.

Capacitor voltage is an estimate at resonance: loop tuned exactly to the frequency and all transmit power reaching it (SWR 1:1).

Efficiency model: [VK3CPU calculator equations](https://miguelvaca.github.io/vk3cpu/magloop_equations.html). The matching circular-loop radiation-resistance equation is also given in [Wireless World, August 1981, Appendix 2](https://www.worldradiohistory.com/UK/Wireless-World/80s/Wireless-World-1981-08.pdf#page=40). The Wireless World citation supports the radiation-resistance formula, not necessarily the full efficiency model.

## Planned

The current version covers single-turn **circular** loops. Planned for later versions:

- Other loop shapes: square, hexagon, octagon, etc.
- Multi-turn loops

## Feedback

Comments, remarks, bug reports and ideas are welcome: please [open an issue](https://github.com/hb9iiu/hb9iiu-mla-designer/issues) on GitHub.

## Credits

- Efficiency model and equations: Miguel Vaca, VK3CPU ([calculator](https://miguelvaca.github.io/vk3cpu/magloop.html), [equations](https://miguelvaca.github.io/vk3cpu/magloop_equations.html))
- Radiation resistance: Wireless World, August 1981, Appendix 2
- Small-loop guideline: C. A. Balanis, *Antenna Theory: Analysis and Design*, 3rd edition
- Charts: [Plotly.js](https://plotly.com/javascript/) (MIT licence)
- Capacitor photos: HB9IIU

## Files

- `index.html`, `style.css`: page and layout
- `assets/`: logo, capacitor photos, README screenshot and sample PDF report
- `app.js`: user interface, design search, charts
- `model.js`: loop equations
- `translations.js`, `text-review.js`: texts and reviewed wording in four languages
- `theory.js`: the one-page Theory tab (formulas cheat sheet)
- `plotly-2.35.2.min.js`: charting library (MIT licence)

## Licence

© 2026 HB9IIU. Licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): you may use, share and adapt this work for **non-commercial** purposes, giving credit to HB9IIU and sharing adaptations under the same licence. Commercial use requires permission. See [LICENSE](LICENSE).

Plotly.js (`plotly-2.35.2.min.js`) is included under its own MIT licence.
