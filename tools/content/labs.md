## Overview: four tools, four jobs

You will use LabVIEW 2021, AutoCAD 2027, Inventor 2025 and Designcenter Student Edition (2606) in every year of this program. Semester 1 has nine software labs, each tied to the course topic it supports and graded inside that course.

**The rule for every lab:** do the calculation by hand first, then make the software agree with you. Software that disagrees with a careful hand calculation means one of you is wrong, and finding out which is the real lesson.

[[w:fig_workflow]]

### What each tool does in industry

| Tool | What engineers use it for | Where it shows up on a race team or OEM | In this program |
| --- | --- | --- | --- |
| **LabVIEW** | Building measurement and control programs (called VIs) that read sensors, run test rigs and analyze data | Dynamometer and test-rig control, data-logging stations, end-of-line test equipment, custom analysis tools | Calculators, data analysis, then sensor work in VDE 215 and control in VDE 404 |
| **AutoCAD** | 2D drafting: layouts, shop drawings, schematics, floor plans | Vehicle package layouts, fabrication drawings, laser-cut flat patterns, garage and plant layouts | Templates and package drawings in Year 1, drafting standards in VDE 205 |
| **Inventor** | 3D parts and assemblies, mass properties, stress analysis, motion, production drawings | Suspension and chassis parts, weld fixtures, CG estimates before a car exists, checking parts before they are built | Mass models, stress checks, frame and kinematic models in Years 2 to 4 |
| **Designcenter** (Siemens, NX-based) | Advanced 3D modeling and surfacing, plus NX CAM for machining toolpaths | Complex surfaces (bodywork, aero parts, molds) and CNC programming of machined parts | Machined brackets in Year 1, surfaces and CAM in VDE 303, 315 and 403 |

**Why learn more than one CAD package?** Employers use different systems, and the ideas carry over: sketch, constrain, extrude, assemble, draw. Learning two makes the third easy, and you can put both on your résumé.

### How the labs are graded

Each Semester 1 course counts software labs as **10% of the course grade**. Each lab is graded out of 100:

| Part | Points | What earns them |
| --- | --- | --- |
| Works correctly | 40 | Matches the expected results within the stated tolerance |
| Hand-calculation check | 20 | A logbook page showing the hand calculation the software agrees with |
| Clean and documented | 20 | Named layers, labeled controls, comments, a proper file name |
| Short write-up | 20 | Half a page: what you built, what it showed, one thing that surprised you |

### Example: a write-up that earns full marks

> I built a two-tab VI that converts speed and force units and splits a tire side force into x and y parts. At 60 mph it shows 88.00 ft/s, 26.82 m/s and 96.56 km/h, which matches my logbook to two decimals. For 800 lb at 10° it gave Fx = −138.9 lb and Fy = 787.8 lb, and the check magnitude came back to exactly 800.0 lb, so the two parts are consistent. What surprised me: my first run showed Fx = +435.2 lb and Fy = −671.3 lb. LabVIEW's sin and cos work in radians, so 10 was read as 10 radians, not 10°. Adding the conversion line fixed it.

It says what was built, gives the numbers and the check, and turns a mistake into the lesson. That last part is what the "surprised you" sentence is for.

### When your answer and the software disagree

| Symptom | Usual cause | Fix |
| --- | --- | --- |
| Off by about 1.47, 0.447 or 1.61 | Mixed mph, ft/s, m/s or km/h | Write the unit next to every number; convert once, at the input |
| Trig answers are nonsense (wrong sign, too big) | Degrees fed into a function that expects radians | Multiply by π/180 first |
| Off by 1,000 or 25.4 | psi vs ksi, or in vs mm | Check the units setting of the file or study |
| Right size, wrong sign | Axis direction (SAE x forward, y right, z down) | Draw the axes in your logbook before you start |
| Small difference, under 2% | Rounding in the hand calculation | Fine. Note it in the write-up |

### Before Lab SW-1

- Install all four programs and open each one once, so licenses and first-run setup are done before you need them.
- Make a folder `VDE_Software_Labs` with one subfolder per lab (`SW-01`, `SW-02`...). Save everything there.
- Designcenter Student Edition opens through the Siemens Software Center, and you must stay signed in to it while you work. Prints from it carry a student watermark, which is fine for school work.

### Software across the program

| Year | Course | Tool | What you build |
| --- | --- | --- | --- |
| 1 | VDE 101 | AutoCAD, Designcenter | Package layout of your project car; a machined bracket with a CNC toolpath |
| 1 | VDE 102 | LabVIEW | Unit and vector calculator; speed-trace analysis tool |
| 1 | VDE 103 | Inventor | Pushrod stress check; a full-car mass model that finds the CG |
| 1 | VDE 104L | LabVIEW | Corner-weight calculator used live on the scales |
| 1 | VDE 105 | AutoCAD, Inventor | Drawing template and a drawing package for your final report |
| 1 | VDE 115L | LabVIEW | Importing GPS-logger runs and computing 0-60 and braking distance |
| 2 | VDE 201 | Inventor | Tube-frame chassis with Frame Generator; torsional stiffness by stress analysis |
| 2 | VDE 202 | Inventor | Double-wishbone corner assembly; sweep wheel travel and plot camber gain |
| 2 | VDE 205 | AutoCAD, Inventor, Designcenter | Orthographic drawings, tolerances, 3D parts and assemblies in two CAD systems |
| 2 | VDE 212 | LabVIEW | Damper dyno program: force vs velocity curves |
| 2 | VDE 215 | LabVIEW | Real sensor channels: sampling, filtering, math channels |
| 3 | VDE 303, 315 | Designcenter | Surfaced wing and diffuser models, prepared for CFD |
| 3 | VDE 312 | Inventor | Anti-dive and anti-squat geometry; compliance study |
| 3 | VDE 314 | LabVIEW | Lap-comparison tool with driver-input channels |
| 4 | VDE 403 | Designcenter, AutoCAD | CAM toolpaths for machined parts; flat patterns for sheet-metal and composite plies |
| 4 | VDE 404 | LabVIEW | Traction-control loop on a test rig |
| 4 | VDE 410, 411 | All four | Capstone: design, drawings, analysis, manufacture and test data |
| 4 | VDE 414 | AutoCAD | Garage and pit layout for team operations |

### Semester 1 lab schedule

| Lab | Due | Tool | Course | Topic it supports | Time |
| --- | --- | --- | --- | --- | --- |
| SW-1 | Week 2 | AutoCAD | VDE 105 | Drawing standards | 2-3 h |
| SW-2 | Week 4 | AutoCAD | VDE 101 | Key dimensions (Unit 2) | 3 h |
| SW-3 | Week 6 | LabVIEW | VDE 102 | Units, trig, vectors (Units 1-2) | 3 h |
| SW-4 | Week 9 | LabVIEW | VDE 104L | Corner weights (used in Labs 5 and 6) | 3 h |
| SW-5 | Week 10 | Inventor | VDE 103 | Two-force members (Unit 2) | 3-4 h |
| SW-6 | Week 12 | Inventor | VDE 103 | CG location and moving weight (Unit 3) | 3 h |
| SW-7 | Week 13 | LabVIEW | VDE 102 | Rates and areas on a speed trace (Unit 4) | 3 h |
| SW-8 | Week 14 | Designcenter | VDE 101 | How chassis parts are made | 4 h |
| SW-9 | Week 15 | Inventor + AutoCAD | VDE 105 | Drawings for the final report | 2-3 h |

Each course's software grade is the average of its labs: VDE 101 (SW-2, SW-8), VDE 102 (SW-3, SW-7), VDE 103 (SW-5, SW-6), VDE 104L (SW-4), VDE 105 (SW-1, SW-9).

## SW-1 AutoCAD: company drawing template

**VDE 105, due Week 2.** **Goal:** make one AutoCAD template that every drawing you make this year starts from: layers, text and dimension styles, a sheet, and a title block.

**Real-world application:** engineering companies never start a drawing from a blank file. A standard template means every drawing uses the same line weights, fonts, dimension style and title block. A machinist can then read any drawing the same way, and the revision box shows which version is current.

**Steps**

1. Start a new drawing from `acad.dwt`. Type `UNITS`: Type = Decimal, Precision = 0.000, Insertion scale = Inches.
2. Type `LA` to open the Layer Properties Manager and create these layers. Load the HIDDEN and CENTER linetypes with **Linetype → Load**.

| Layer | Color | Linetype | Lineweight | Use |
| --- | --- | --- | --- | --- |
| OUTLINE | White | Continuous | 0.50 mm | Visible edges |
| HIDDEN | Yellow | HIDDEN | 0.25 mm | Hidden edges |
| CENTER | Red | CENTER | 0.18 mm | Center lines, axle lines |
| DIMENSIONS | Cyan | Continuous | 0.18 mm | All dimensions |
| TEXT | Green | Continuous | 0.25 mm | Notes and labels |
| TITLEBLOCK | White | Continuous | 0.35 mm | Border and title block |
| CONSTRUCTION | Gray (8) | Continuous | Default | Layout lines; set it to **not plot** |

3. Type `STYLE` and create a text style **VDE-Text** using Arial.
4. Type `DIMSTYLE`, make a new style **VDE-ANSI** from Standard, and tick **Annotative**. Set text height 0.125 in, arrow size 0.125 in, precision 0.00, units Decimal. Set it current.
5. Click the **Layout1** tab. In the **Page Setup Manager**, choose **DWG To PDF.pc3**, paper **ANSI B (17 x 11)**, landscape, scale 1:1.
6. On layer TITLEBLOCK, draw the border with `RECTANG` 0.5 in inside the paper edge. In the lower-right corner draw a title block about 6.5 in wide and 2 in tall, divided into boxes.
7. Type `ATTDEF` and create attributes **TITLE, PART_NO, DRAWN_BY, DATE, SCALE, MATERIAL, REV**, one in each box.
8. Type `BLOCK`, select the title block lines and attributes, and name it **VDE_TITLEBLOCK**. Insert it back at the same corner.
9. **Save As → AutoCAD Drawing Template (*.dwt)** with the name **VDE_ANSI_B.dwt**.
10. **Test it:** start a new drawing from your template, double-click the title block, fill in the attributes, and **Plot** to PDF.

[[w:fig_sw1]]

**Self-check:** all seven layers are listed and CONSTRUCTION shows the no-plot icon; in **Plot Preview** the border sits inside the printable area; changing the TITLE attribute changes only the title.

### Worked example: will a car drawing fit this sheet?

1. **Drawing area.** 17 × 11 in paper, border 0.5 in inside the edge: 16 × 10 in inside the border.
2. **Room left of the title block.** The block is 6.5 in wide, so from the left border to the block is 16 − 6.5 = **9.5 in**.
3. **Car at 1:20.** A car 176 in long (36 + 100 + 40 in, the SW-2 sample) draws 176 / 20 = **8.8 in** long. 8.8 < 9.5, so the side view fits beside the title block with 0.7 in to spare.
4. **Why the dimension style is annotative.** Text 0.125 in tall on paper must be 0.125 × 20 = 2.5 in tall in model space at 1:20. Annotative styles do that scaling for you, so the same drawing plots correctly at 1:10 or 1:20.

**Hand in:** `VDE_ANSI_B.dwt` and one PDF sheet with your filled-in title block.

**Going further:** add a revision table (REV, DESCRIPTION, DATE) above the title block.

## SW-2 AutoCAD: vehicle package layout

**VDE 101, due Week 4.** **Goal:** draw your project car's side and front views at full scale, with every key dimension from VDE 101 Unit 2 and the CG marked.

**Real-world application:** a new car starts as a package layout. Before any part is designed, engineers fix the wheelbase, track, tire size, driver position, ride height and a CG target on one drawing, and every later design has to fit inside it. Rulebooks also set limits on these dimensions, and the package drawing is where you check you are legal.

**Data to use:** your VDE 104L Lab 3 measurements. Until you have them: wheelbase 100 in, track 60 in, tire diameter 25 in, tire width 9.6 in, front overhang 40 in, rear overhang 36 in, front ride height 4.0 in, rear 4.75 in, CG 45 in behind the front axle and 18 in high.

**Steps**

1. Start a new drawing from **VDE_ANSI_B.dwt**. Work in **Model** space at full size: 1 unit = 1 inch.
2. **Side view.** On CONSTRUCTION, draw a ground line. On CENTER, put the rear axle at (0, 12.5) and the front axle at (100, 12.5), so the car faces right.
3. On OUTLINE, draw both tires with `CIRCLE`, radius 12.5. Draw a simple body profile with `PLINE`: underbody at the ride heights, overhangs to the given lengths.
4. **CG marker.** Draw a 2 in circle at (55, 18) with two quarters filled using `HATCH` (SOLID). Make it a block named **CG**.
5. **Front view.** To the right, draw two tires as 9.6 x 25 in rectangles, centers 30 in either side of a vertical centerline, a body outline, and the CG at 18 in high on the centerline.
6. On DIMENSIONS, add `DIMLINEAR` dimensions for wheelbase, both overhangs, both ride heights, CG height, CG distance from the front axle, and track.
7. On TEXT, add a `TABLE` or `MTEXT` note: total weight, front %, CG location, rake.
8. **Layout.** Make one viewport per view, set each to scale **1:20**, and lock them.
9. Fill in the title block and **Plot** to PDF.

[[w:fig_sw2]]

**Self-check:** `DIST` between the axle centers reads exactly 100.000; the rake for the sample data is 0.75 in, an angle of tan⁻¹(0.75/100) = 0.43°; turning off DIMENSIONS leaves a clean drawing.

### Worked example: what the layout tells you before anything is built

**1. Weight split from the CG position.** The CG is 45 in behind the front axle on a 100 in wheelbase, so it is 55 in ahead of the rear axle. The front axle carries the share of weight equal to the CG's distance from the *other* axle:

<div class="formula">front % = b / L = 55 / 100 = 55%</div>

That is the same 55% front the SW-4 scale readings give. The layout and the scales agree, which is the point of a package drawing.

**2. What lowering the car buys.** Load moved to the outside tires at 1 g of cornering, for a 3000 lb car on a 60 in track:

| CG height | ΔW = W · a<sub>y</sub> · h / t |
| --- | --- |
| 18 in | 3000 × 1 × 18 / 60 = **900 lb** |
| 17 in | 3000 × 1 × 17 / 60 = **850 lb** |

Lowering the CG 1 in takes 50 lb of load transfer away, and because tires lose grip when load is piled onto them unevenly (VDE 101 Unit 4), the car can corner a little faster.

**3. Rake.** Rear 4.75 in, front 4.00 in: rake 0.75 in over 100 in is 0.43° nose-down.

**Hand in:** the DWG and a PDF.

**Going further:** copy the side view to a new layer, lower the car 1 in and the CG to match, then use the Load transfer tool in Lab Tools to show how much grip the change buys.

## SW-3 LabVIEW: unit converter and vector resolver

**VDE 102, due Week 6.** **Goal:** build your first LabVIEW program (a VI) with two pages: a unit converter and a tire-force vector resolver from VDE 102 Unit 2.

**Real-world application:** a LabVIEW front panel is exactly what a test engineer sees on a dynamometer or test rig: controls for inputs, indicators for results, a stop button. Learning the layout on simple math now means that in VDE 215 you only have to add real sensors.

**Key ideas:** the **front panel** is the user screen; the **block diagram** is the code. **Controls** are inputs; **indicators** are outputs. Data flows along **wires**. **Ctrl+E** switches between the two windows.

**Steps**

1. **File → New VI.** Save it as `SW03_Calculator.vi`.
2. On the front panel, place a **Tab Control** (Controls → Containers) with tabs **Units** and **Vector**.
3. **Units tab:** a Numeric Control **Speed (mph)** and indicators **Speed (ft/s)**, **Speed (m/s)**, **Speed (km/h)**; a control **Force (lb)** and indicator **Force (N)**.
4. On the block diagram, wire each control into a **Multiply** with a constant: 1.46667 (ft/s), 0.44704 (m/s), 1.609344 (km/h), 4.44822 (N).
5. **Vector tab:** controls **Side force F (lb)** and **Steer angle (deg)**; indicators **Fx (lb)**, **Fy (lb)**, **Check |F| (lb)**.
6. Place a **Formula Node** (Structures). Add inputs `F`, `d` and outputs `Fx`, `Fy`, `M`, and type the lines below. `float64` declares `rad` as a working variable; any name that is not an input or output must be declared this way.

<pre>float64 rad = d * 3.14159265 / 180;
Fx = -F * sin(rad);
Fy = F * cos(rad);
M = sqrt(Fx**2 + Fy**2);</pre>

7. Wire the controls to the inputs and the outputs to the indicators.
8. Surround everything with a **While Loop**; right-click its stop terminal → **Create Control**. Add **Wait (ms)** = 100 inside the loop.
9. **Run** it and change the inputs.

[[w:fig_sw3]]

**Expected results**

| Input | Expected output |
| --- | --- |
| 60 mph | 88.00 ft/s, 26.82 m/s, 96.56 km/h |
| 1000 lb | 4448.2 N |
| F = 800 lb, steer 10° | Fx = -138.9 lb, Fy = 787.8 lb, check 800.0 lb |

### Worked example: the hand calculations for the logbook

**Units**

| Conversion | Work | Result |
| --- | --- | --- |
| 60 mph to ft/s | 60 × 1.46667 | 88.00 ft/s |
| 60 mph to m/s | 60 × 0.44704 | 26.82 m/s |
| 60 mph to km/h | 60 × 1.609344 | 96.56 km/h |
| 1000 lb to N | 1000 × 4.44822 | 4448.2 N |

**Vector, F = 800 lb at 10°**

1. Radians: 10 × π / 180 = 0.17453 rad.
2. sin 10° = 0.17365, cos 10° = 0.98481.
3. Fx = −800 × 0.17365 = **−138.9 lb** (negative: it pushes rearward).
4. Fy = 800 × 0.98481 = **787.8 lb**.
5. Check: √(138.9² + 787.8²) = √(19,293 + 620,629) = √639,922 = **800.0 lb**. The parts rebuild the original force, so neither one is wrong.

**Hand in:** the VI, a screenshot of each tab with the test values, and your hand calculation of the vector case.

**Going further:** add a **Case Structure** wired to an enum (Right turn / Left turn) that flips the sign of Fy.

## SW-4 LabVIEW: corner-weight calculator

**VDE 104L, due Week 9.** **Goal:** build the corner-weight program you will use live on the scales in Labs 5 and 6. It computes every number in VDE 103 Unit 4 and logs each reading to a file.

**Real-world application:** commercial corner-weight scale systems do exactly this: four load cells feed one screen showing the corner weights, percentages and cross weight, and each setup is saved. You are building the software half of that system; in VDE 215 you connect real load cells to it.

**Front panel:** four Numeric Controls arranged like the corners of a car (**LF, RF** on top, **LR, RR** below); controls **Track (in)**, **Wheelbase (in)**, **Target cross (%)**; a **Log reading** button set to Latch When Released. Indicators **Total, Front %, Left %, Cross %, CG behind front axle (in), Lateral CG (in), Weight to move (lb)**, a string **Instruction**, and an LED **On target**.

**Steps**

1. Save a new VI as `SW04_CornerWeights.vi` and build the front panel.
2. On the block diagram, use a **Formula Node** with inputs LF, RF, LR, RR, t, L, tg:

<pre>T = LF + RF + LR + RR;
front = (LF + RF) / T * 100;
left = (LF + LR) / T * 100;
cross = (RF + LR) / T * 100;
a = L * (LR + RR) / T;
y = ((RF + RR) - (LF + LR)) / T * t / 2;
move = (RF + LR) - tg / 100 * T;</pre>

3. Wire `move` through **Absolute Value** to the Weight to move indicator.
4. **On target LED:** compare |cross - target| with 0.3 using **Less?**.
5. **Instruction:** **Greater Than 0?** on `move` and a **Select** choose between "Lower the RF or LR perch" (true) and "Raise the RF or LR perch". A second Select shows "On target" when the LED is on.
6. **Logging:** a **Case Structure** on the Log button. In the True case: **Format Date/Time String**, **Build Array** of the timestamp, weights and percentages as strings, and **Write Delimited Spreadsheet.vi** with **append to file?** = True.
7. Put everything in a **While Loop** with a Stop button and a 100 ms **Wait**.
8. Test with the values below; press Log reading three times and open the CSV.

[[w:fig_sw4]]

**Expected results** with LF 820, RF 830, LR 690, RR 660, track 60, wheelbase 100, target 50:

| Indicator | Expected |
| --- | --- |
| Total | 3000 lb |
| Front % / Left % / Cross % | 55.00 / 50.33 / 50.67 |
| CG behind front axle | 45.00 in |
| Lateral CG | -0.20 in (left of center) |
| Weight to move | 20 lb, "Lower the RF or LR perch" |
| On target | Off |

### Worked example: every indicator by hand, then one adjustment

**Sample readings:** LF 820, RF 830, LR 690, RR 660 lb; track 60 in; wheelbase 100 in.

1. Total: 820 + 830 + 690 + 660 = **3000 lb**.
2. Front %: (820 + 830) / 3000 = 1650 / 3000 = **55.00%**.
3. Left %: (820 + 690) / 3000 = 1510 / 3000 = **50.33%**.
4. Cross %: (RF + LR) / total = (830 + 690) / 3000 = 1520 / 3000 = **50.67%**.
5. CG behind front axle: 100 × (690 + 660) / 3000 = **45.00 in**.
6. Lateral CG: [(830 + 660) − (820 + 690)] / 3000 × 60 / 2 = (−20 / 3000) × 30 = **−0.20 in**, slightly left.
7. Weight to move: 1520 − 0.50 × 3000 = **20 lb** too much on the RF–LR diagonal.

**After lowering the RF perch** the scales read LF 830, RF 820, LR 680, RR 670:

| Result | Before | After |
| --- | --- | --- |
| Total | 3000 | 3000 |
| Front % | 55.00 | 55.00 |
| Left % | 50.33 | 50.33 |
| Cross % | 50.67 | **50.00**, LED on |

Notice what did *not* change. Jacking one corner can't add weight or move the CG; it only shifts load between the two diagonals. Each corner changed by 10 lb, and the diagonals changed by 20 lb, exactly the amount the VI asked for.

**Hand in:** the VI, the CSV with three logged readings, and a screenshot.

**Going further:** add a **Perch sensitivity (lb per turn)** control and have the instruction say how many turns to make.

## SW-5 Inventor: pushrod model and stress check

**VDE 103, due Week 10.** **Goal:** model the pushrod from VDE 103 Unit 2, run a stress analysis with its 924 lb load, and prove the software agrees with your hand calculation. Then find the failure mode the software did not check.

**Real-world application:** suspension links are designed in three steps: a hand calculation to size the tube, a finite-element (FEA) check in CAD, and a physical test. Engineers trust FEA only after it matches a hand calculation on a simple case like this. A static stress study also does not check whether a slender rod buckles.

**The part:** 4130 steel tube, 0.625 in outside diameter, 0.058 in wall, 15 in long.

**Hand calculation first**

1. Inside diameter = 0.625 - 2 × 0.058 = 0.509 in.
2. Area A = π/4 × (0.625² - 0.509²) = **0.1033 in²**.
3. Axial stress σ = 924 / 0.1033 = **8,940 psi**.
4. Shortening = P L / (A E) = 924 × 15 / (0.1033 × 29,700,000) = **0.0045 in**.
5. Yield safety factor = 63,100 / 8,940 = **7.1** (63,100 psi is a typical published yield for normalized 4130; use your supplier's certified value).

**Steps in Inventor**

1. **New → Standard (in).ipt.** Sketch on XY: two circles at the origin, Ø0.625 and Ø0.509. **Finish Sketch.**
2. **Extrude** the ring 15 in. Save as `SW05_Pushrod.ipt`.
3. In the **Material Browser**, copy a steel, rename it **4130 Normalized**, and set E = 29,700 ksi, Poisson's ratio 0.29, yield 63.1 ksi, density 0.284 lb/in³. Assign it.
4. **iProperties → Physical → Update.** Mass should read about **0.44 lb**.
5. **Environments → Stress Analysis → Create Study** (Static Analysis).
6. **Fixed** constraint on one end face; **Force** of 924 lbf on the other end face, along the tube toward the fixed end.
7. **Simulate.** Review **Von Mises Stress**, **Displacement**, **Safety Factor**.

**Expected results:** about 8,900 psi along the middle of the tube, maximum displacement about 0.0045 in, minimum safety factor about 7. Stress may read higher right at the fixed face, because a perfectly rigid support is not realistic; engineers ignore values right at the constraint.

[[w:fig_sw5]]

**The failure mode the software missed: buckling.** Euler's formula for a rod pinned at both ends:

<div class="formula">P<sub>cr</sub> = π² E I / L²</div>

1. I = π/64 × (0.625⁴ - 0.509⁴) = 0.00420 in⁴.
2. P<sub>cr</sub> = π² × 29,700,000 × 0.00420 / 15² = **5,470 lb**.
3. Buckling safety factor = 5,470 / 924 = **5.9**, lower than the yield factor of 7.1. **Buckling decides this part, not strength.**

### Worked example: the thinner-wall version, start to finish

Same tube, wall changed from 0.058 to 0.035 in.

1. ID = 0.625 − 2 × 0.035 = 0.555 in.
2. A = π/4 × (0.625² − 0.555²) = π/4 × (0.39063 − 0.30803) = **0.06487 in²**.
3. σ = 924 / 0.06487 = **14,240 psi**. Yield factor = 63,100 / 14,240 = **4.4**.
4. I = π/64 × (0.625⁴ − 0.555⁴) = π/64 × (0.15259 − 0.09488) = **0.002833 in⁴**.
5. P<sub>cr</sub> = π² × 29,700,000 × 0.002833 / 15² = **3,690 lb**. Buckling factor = 3,690 / 924 = **4.0**.

Weight saved: about 0.44 × (0.06487 / 0.1033) = 0.28 lb, so 0.16 lb lighter. Buckling still decides the part, and its factor dropped from 5.9 to 4.0. Whether 0.16 lb is worth that is the kind of trade-off engineers make every day.

**Comparing with the FEA.** If Inventor reports, say, 8,925 psi in the middle of the tube, the difference from the hand value is (8,940 − 8,925) / 8,940 = **0.17%**. Anything under about 2% on a simple part like this counts as agreement.

**Hand in:** the part file, screenshots of the three results, and your logbook page with both hand calculations and a comparison paragraph.

**Going further:** change the wall to 0.035 in and predict first (about 14,200 psi and a buckling factor near 4.0).

## SW-6 Inventor: mass model and CAD center of gravity

**VDE 103, due Week 12.** **Goal:** build a "mass model" of a car from blocks, let Inventor find its center of gravity, check it against the hand method from VDE 103 Unit 3, then move the battery and watch the CG shift.

**Real-world application:** car makers and race teams know the weight distribution and CG height of a new car long before it exists. They build a CAD mass model with every major part at its real weight and position. When the car is built they weigh it and correct the model. Comparing CAD to the scales is standard practice.

**The parts.** Positions from the front axle line at ground level on the centerline: x rearward, y to the right, z up. Negative x is ahead of the front axle.

| Part | Weight (lb) | x (in) | y (in) | z (in) |
| --- | --- | --- | --- | --- |
| Chassis and body | 1100 | 48 | 0 | 17 |
| Engine | 420 | -8 | 0 | 19 |
| Transmission | 110 | 22 | 0 | 15 |
| Rear axle and differential | 160 | 100 | 0 | 12 |
| Fuel (full) | 95 | 92 | 0 | 14 |
| Battery | 45 | -14 | 14 | 20 |
| Seats and interior | 120 | 62 | 0 | 16 |
| Driver | 180 | 64 | -15 | 20 |
| Front unsprung (pair) | 190 | 0 | 0 | 12 |
| Rear unsprung (pair) | 180 | 100 | 0 | 12 |

**Hand calculation first:** a spreadsheet with W, x, y, z, W·x, W·y, W·z. Each CG coordinate = sum of its W·coordinate column / total weight.

**Steps in Inventor**

1. Make one part per row: a box sketched **centered on the part's own origin**, so its CG sits at the part origin.
2. In each part's **iProperties → Physical**, type the table weight into **Mass** to override the calculated mass.
3. **New → Standard (in).iam** and place all ten parts.
4. Position each with **Constrain → Flush** between the part's origin planes and the assembly's origin planes, with **offsets** equal to x, y, z. Check which assembly axis is up in your template.
5. Assembly **iProperties → Physical → Update**: read total mass and Center of Gravity.
6. Move the battery to **x = 110, y = 14, z = 16** (the trunk) and update again.

[[w:fig_sw6]]

**Expected results**

| Result | Original | Battery in trunk |
| --- | --- | --- |
| Total weight | 2600 lb | 2600 lb |
| CG behind front axle | 43.43 in | 45.58 in |
| CG lateral | 0.80 in left | 0.80 in left |
| CG height | 16.32 in | 16.25 in |
| Front % (100 in wheelbase) | 56.57% | 54.42% |
| Left % (60 in track) | 51.33% | 51.33% |

**Check:** the CG moved 2.15 in; the VDE 103 shortcut gives Δx = w d / W = 45 × 124 / 2600 = 2.15 in.

### Worked example: the hand spreadsheet

| Part | W | x | W·x | y | W·y | z | W·z |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Chassis and body | 1100 | 48 | 52,800 | 0 | 0 | 17 | 18,700 |
| Engine | 420 | −8 | −3,360 | 0 | 0 | 19 | 7,980 |
| Transmission | 110 | 22 | 2,420 | 0 | 0 | 15 | 1,650 |
| Rear axle and diff | 160 | 100 | 16,000 | 0 | 0 | 12 | 1,920 |
| Fuel | 95 | 92 | 8,740 | 0 | 0 | 14 | 1,330 |
| Battery | 45 | −14 | −630 | 14 | 630 | 20 | 900 |
| Seats and interior | 120 | 62 | 7,440 | 0 | 0 | 16 | 1,920 |
| Driver | 180 | 64 | 11,520 | −15 | −2,700 | 20 | 3,600 |
| Front unsprung | 190 | 0 | 0 | 0 | 0 | 12 | 2,280 |
| Rear unsprung | 180 | 100 | 18,000 | 0 | 0 | 12 | 2,160 |
| **Total** | **2600** | | **112,930** | | **−2,070** | | **42,440** |

- x̄ = 112,930 / 2600 = **43.43 in** behind the front axle → front % = (100 − 43.43) / 100 = **56.57%**.
- ȳ = −2,070 / 2600 = **−0.80 in** (left, since +y is right) → left % = 50 + 0.80 / 60 × 100 = **51.33%**.
- z̄ = 42,440 / 2600 = **16.32 in** high.

**Battery to the trunk** (x −14 → 110, z 20 → 16): Δx = 45 × 124 / 2600 = **+2.15 in**, Δz = 45 × (−4) / 2600 = **−0.07 in**. New CG 45.58 in back and 16.25 in high, front 54.42%.

**Hand in:** the assembly, your spreadsheet, screenshots of both results, and half a page on where else you could move weight to reach 52% front.

**Going further:** use estimates for your own project car and compare the CAD front % with your real Lab 5 scale readings.

## SW-7 LabVIEW: speed-trace analysis from a data file

**VDE 102, due Week 13.** **Goal:** read a logged braking run from a CSV file, compute acceleration (slope) and distance (area) as in VDE 102 Unit 4, plot it, and save the results.

**Real-world application:** every data logger exports CSV. Engineers routinely write small tools that compute channels the logger does not have, called **math channels**: acceleration from speed, distance from speed, brake balance from pressures. This is your first one.

**The data file:**

[[w:csv_braking]]

[[w:fig_sw7]]

**Steps**

1. Save a new VI as `SW07_SpeedTrace.vi`.
2. Place **Read Delimited Spreadsheet.vi** (File I/O) with a path control and a comma delimiter.
3. The header row reads as zeros: remove it with **Delete From Array**, index 0.
4. Use **Index Array** to pull out column 0 (time) and column 1 (speed): wire the column index to the second index input.
5. Multiply the speed array by 1.46667 to get ft/s.
6. A **For Loop** from i = 1 to the last element: acceleration = (v[i] - v[i-1]) / (t[i] - t[i-1]), divided by 32.174 for g, out through an **auto-indexing** tunnel; strip distance = (v[i] + v[i-1]) / 2 × (t[i] - t[i-1]) added to a **shift register** that starts at 0.
7. Front panel: an **XY Graph** of speed vs time (**Bundle** the x and y arrays), an array indicator **Accel (g)**, indicators **Total distance (ft)** and **Average decel (g)**.
8. Save time, speed and acceleration with **Write Delimited Spreadsheet.vi** to `braking_results.csv`.

[[w:fig_sw7b]]

**Expected results**

| Output | Expected |
| --- | --- |
| Accel (g), six values | -1.28, -1.09, -1.00, -1.00, -1.00, -1.00 |
| Average decel | -1.06 g |
| Total distance | 367.4 ft (367.5 if you round each strip to 0.1 ft before adding, as the study guide does) |

### Worked example: the first row by hand, then the whole table

**First interval (0.0 to 0.5 s).** 120 mph × 1.46667 = 176.00 ft/s; 106 mph × 1.46667 = 155.47 ft/s.

1. a = (155.47 − 176.00) / 0.5 = −41.07 ft/s² → −41.07 / 32.174 = **−1.28 g**.
2. Strip = (176.00 + 155.47) / 2 × 0.5 = **82.87 ft**.

| Interval (s) | Speeds (ft/s) | Accel (g) | Strip (ft) |
| --- | --- | --- | --- |
| 0.0–0.5 | 176.00 → 155.47 | −1.28 | 82.87 |
| 0.5–1.0 | 155.47 → 137.87 | −1.09 | 73.33 |
| 1.0–1.5 | 137.87 → 121.73 | −1.00 | 64.90 |
| 1.5–2.0 | 121.73 → 105.60 | −1.00 | 56.83 |
| 2.0–2.5 | 105.60 → 89.47 | −1.00 | 48.77 |
| 2.5–3.0 | 89.47 → 73.33 | −1.00 | 40.70 |
| **Total** | | **average −1.06** | **367.4** |

Your VI must match this table. If only the first row is off, check that you deleted the header row; if every row is off by the same factor, check the 1.46667.

**Hand in:** the VI, the results CSV, a graph screenshot, and two sentences on why the first acceleration value is the largest (hint: VDE 101 Unit 6).

**Going further:** add noise with the **Simulate Signal** Express VI and watch the acceleration get noisy, then smooth it with the **Filter** Express VI. That is the central problem of data acquisition (VDE 215).

## SW-8 Designcenter: suspension bracket and CNC toolpath

**VDE 101, due Week 14.** **Goal:** model an aluminum shock-mount bracket in Designcenter, make its drawing, and plan how a CNC mill would cut it using NX CAM.

**Real-world application:** most small chassis parts are machined on CNC mills from plate. A CAM programmer chooses the tools, the order of cuts and the speeds, then checks the toolpath on screen before any metal is cut. Knowing how a part will be made changes how you design it: inside corners need a radius at least as big as the cutter, and holes should use standard drill sizes.

**About the Student Edition:** it includes Designcenter CAD and NX CAM. Printed output carries a watermark, and Siemens notes that student CAM data cannot be post-processed into machine code, so the skill graded here is planning and checking the toolpath. If a command is not where these steps say, type its name into the **Command Finder**.

**The part:** 6061 aluminum plate 3.00 x 2.00 x 0.25 in, four vertical corners R0.25, two Ø0.375 through holes at x = 0.75 and x = 2.25, y = 1.00.

**Model and drawing**

1. Open Designcenter through Siemens Software Center. **New → Model**, inches. Save as `SW08_Bracket.prt`.
2. **Sketch** on XY: a 3.00 x 2.00 rectangle from the origin. **Extrude** 0.25 in.
3. **Hole:** two Ø0.375 through holes. **Edge Blend** R0.25 on the four vertical edges.
4. Assign **Aluminum 6061** and **Measure** the mass: about 1.43 in³ and **0.14 lb**.
5. In **Drafting**, add top and side views, dimensions, a hole note and a material note.

**CAM**

6. Switch to **Manufacturing** with a planar milling setup.
7. Define the **machine coordinate system** at the top-left corner and a **workpiece**: the part plus a 3.25 x 2.25 x 0.375 in blank.
8. Create tools: a **0.375 in flat end mill** and a **0.375 in drill**.
9. Create and **Generate** operations in order: **face mill** the top to 0.25 in thick, **drill** the two holes, **profile mill** around the outside.
10. **Verify** (3D dynamic) and look for gouges and uncut stock.

**Self-check:** the four corners of this bracket are *outside* corners, so the profile pass can round them with any cutter size. *Inside* corners are different: a round cutter can't cut an inside corner tighter than its own radius. The lightening pocket in "Going further" has R0.1875 corners, so its cutter can be at most Ø0.375 in. Try it with a Ø0.75 in end mill and look at the uncut stock left in the corners.

[[w:fig_sw8]]

**Hand in:** the part file, a PDF of the drawing, toolpath screenshots, and half a page on why the operations are in this order.

**Going further:** add a 0.0625 in deep lightening pocket with R0.1875 corners and calculate the weight saved.

## SW-9 Inventor and AutoCAD: drawing package for the final report

**VDE 105, due Week 15.** **Goal:** turn your models into a professional drawing package for the appendix of your VDE 103/105 final report.

**Real-world application:** a **drawing package** is what an engineer actually sends to a fabricator: a numbered set of drawings, each with a title block, material, tolerances and a revision. If it is not on the drawing, it does not get made correctly.

**Steps**

1. **Pushrod (Inventor):** fill the SW-5 part's **iProperties** (Title, Part Number, Designer, Material). **New → ANSI (in).idw**: Base View, Projected View, and a Section View across the tube.
2. Dimension length, outside diameter and wall; note "MATERIAL: 4130 STEEL TUBE, NORMALIZED. BREAK ALL SHARP EDGES." The title block fills from iProperties. **Export → PDF.**
3. **Package layout (AutoCAD):** update SW-2 with your real Lab 3 and Lab 5 numbers and plot to PDF.
4. **Bracket (Designcenter):** use the SW-8 drawing PDF.
5. **Cover sheet (AutoCAD):** from your SW-1 template, a drawing list table: number, title, revision, date. Number the sheets VDE-001, VDE-002, VDE-003.
6. Combine the PDFs in order as an appendix to your final report.

[[w:fig_sw9]]

**Self-check:** every sheet has a filled title block, each drawing number matches the list, and every dimension a machinist needs is shown once and only once.

### Worked example: the drawing list on the cover sheet

| Drawing no. | Title | Rev | Date | Made in |
| --- | --- | --- | --- | --- |
| VDE-000 | Cover sheet and drawing list | A | 12/08 | AutoCAD |
| VDE-001 | Pushrod, front left | A | 12/08 | Inventor |
| VDE-002 | Package layout, project car | B | 12/08 | AutoCAD |
| VDE-003 | Shock-mount bracket | A | 12/08 | Designcenter |

The package layout is at **Rev B** because SW-2 used sample data and SW-9 updates it with the real Lab 3 and Lab 5 numbers. Any time a released drawing changes, its revision letter goes up and the change is described in the revision table.

**Hand in:** the combined PDF package.

### Sources

- Siemens, [Designcenter Student Edition 2026 announcement](https://blogs.sw.siemens.com/designcenter/designcenter-student-edition-2026-free-cad-cam-cae-software/).
- Siemens, [Designcenter CAD student software page](https://www.siemens.com/fi-fi/products/designcenter/nx-cad-software/academic/student-software/) (June 2026 release, free courses and certification).
- Siemens, [NX Student Edition free download](https://blogs.sw.siemens.com/nx-design/nx-student-edition-free-download/) (CAM post-processing limit).
- Siemens, [NX CAD/CAM Student Edition trial page](https://trials.sw.siemens.com/nx-student-edition) (watermarks).
- Autodesk Inventor, AutoCAD and NI LabVIEW built-in Help (F1) for the exact location of any command.
