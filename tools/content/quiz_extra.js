// Extra questions: brings every quiz to 20.
const QX = {
q101: [
 {q:"Which drivetrain layout tends to understeer most, and why?",key:"Front-engine, front-drive (FF). About 60-65% of the weight is on the front, and the front tires must both steer and drive, so they run out of grip first."},
 {q:"Which common standard points z up and y to the left, and why does it matter when you open a data file?",key:"ISO 8855. If you assume SAE signs in an ISO file, every lateral force and yaw rate has the wrong sign."},
 {q:"A tire is marked 255/35R18. Find the sidewall height and the overall diameter.",n:[["Sidewall height",89.25,0.5,"mm"],["Overall diameter",635.7,1,"mm"]],key:"Sidewall = 0.35 × 255 = 89.25 mm. Diameter = 18 × 25.4 + 2 × 89.25 = 635.7 mm."},
 {q:"A 2800 lb car corners at 1.2 g. CG height 17 in, track 62 in. How much load moves to the outside tires?",n:[["ΔW",921.3,2,"lb"]],key:"ΔW = 2800 × 1.2 × 17 / 62 = 921 lb."},
 {q:"Wheelbase 104 in, front track 62 in, turn radius to the rear axle center 600 in. Find the ideal inside and outside front wheel angles.",n:[["Inside",10.36,0.03,"°"],["Outside",9.36,0.03,"°"]],key:"Inside = tan⁻¹(104 / 569) = 10.36°. Outside = tan⁻¹(104 / 631) = 9.36°."},
 {q:"Pedal force 80 lb, pedal ratio 6:1, master cylinder bore 0.625 in. What is the line pressure?",n:[["Pressure",1564.6,3,"psi"]],key:"Force = 80 × 6 = 480 lb. Area = π/4 × 0.625² = 0.3068 in². Pressure = 480 / 0.3068 = 1565 psi."},
 {q:"How much kinetic energy must the brakes absorb to stop a 2500 lb car from 60 mph?",n:[["Energy",300864,500,"ft·lb"]],key:"m = 2500 / 32.174 = 77.7 slugs; v = 88 ft/s; KE = 0.5 × 77.7 × 88² = 300,900 ft·lb."},
 {q:"A car has C_D·A = 9 ft². At 150 mph, find the drag and the power needed just to push through the air.",n:[["Drag",518.4,2,"lb"],["Power",207.3,1,"hp"]],key:"v = 220 ft/s, q = 57.6 lb/ft². Drag = 57.6 × 9 = 518 lb. Power = 518 × 220 / 550 = 207 hp."}
],
q102: [
 {q:"Convert 350 N·m of torque to lb·ft.",n:[["Torque",258.1,0.3,"lb·ft"]],key:"350 / 1.35582 = 258.1 lb·ft."},
 {q:"A road rises 4 ft over 80 ft of horizontal distance. What is the grade in percent and in degrees?",n:[["Grade",5,0.01,"%"],["Angle",2.86,0.02,"°"]],key:"4 / 80 = 0.05 = 5%. tan⁻¹(0.05) = 2.86°."},
 {q:"A 3500 lb car is parked on an 8% grade. How much force tries to roll it downhill?",n:[["Downhill force",279.1,1,"lb"]],key:"θ = tan⁻¹(0.08) = 4.57°. 3500 × sin 4.57° = 279 lb."},
 {q:"Two links of 9 in and 13 in meet at 110°. How far apart are their free ends?",n:[["Distance",18.17,0.03,"in"]],key:"c² = 81 + 169 − 234 × cos 110° = 250 + 80.0 = 330.0, so c = 18.17 in."},
 {q:"A tire makes Fx = −350 lb and Fy = +900 lb. Find the total force and its angle from straight back.",n:[["Total",965.7,1,"lb"],["Angle",68.75,0.1,"°"]],key:"√(350² + 900²) = 966 lb. tan⁻¹(900 / 350) = 68.7°."},
 {q:"A 300 lb pull acts 20° off the direction a car moves, over 50 ft. How much work does it do?",n:[["Work",14095,20,"ft·lb"]],key:"W = 300 × 50 × cos 20° = 14,095 ft·lb."},
 {q:"A right rear tire at r = (−55, +30) in from the CG makes a driving force F = (+500, 0) lb. Find the yaw moment. Which way does it turn the car?",n:[["Mz",-15000,10,"lb·in"]],key:"Mz = (−55)(0) − (30)(500) = −15,000 lb·in. Negative yaw: the nose turns left."},
 {q:"A car goes from 0 to 60 mph in 4.5 s. Find the average acceleration in ft/s² and in g.",n:[["Accel",19.56,0.05,"ft/s²"],["Accel",0.608,0.005,"g"]],key:"60 mph = 88 ft/s. 88 / 4.5 = 19.56 ft/s² = 0.608 g."}
],
q103: [
 {q:"A 3200 lb car has 1792 lb on the front scales and a 106 in wheelbase. Find front % and the CG distance behind the front axle.",n:[["Front",56.0,0.05,"%"],["a",46.64,0.05,"in"]],key:"1792 / 3200 = 56.0%. a = 106 × 1408 / 3200 = 46.64 in."},
 {q:"What is the mass of a 2400 lb car in slugs?",n:[["Mass",74.59,0.05,"slug"]],key:"2400 / 32.174 = 74.6 slugs."},
 {q:"You pull a 2 ft breaker bar with 150 lb. What moment do you make at 90°, and at 60° to the handle?",n:[["At 90°",300,0.5,"lb·ft"],["At 60°",259.8,0.5,"lb·ft"]],key:"300 lb·ft at 90°. At 60°, only 150 × sin 60° = 129.9 lb is perpendicular: 129.9 × 2 = 259.8 lb·ft."},
 {q:"Corner weights LF 610, RF 640, LR 560, RR 590 lb. Find total, front %, left % and cross %.",n:[["Total",2400,1,"lb"],["Front",52.08,0.05,"%"],["Left",48.75,0.05,"%"],["Cross",50.0,0.05,"%"]],key:"Total 2400 lb. Front 1250/2400 = 52.08%. Left 1170/2400 = 48.75%. Cross 1200/2400 = 50.00%."},
 {q:"For the car in the previous question, with a 58 in track, where is the lateral CG? (+ = right of center)",n:[["Lateral CG",0.725,0.01,"in"]],key:"(1230 − 1170) / 2400 × 29 = +0.73 in, right of center."},
 {q:"Front wheel rate 450 lb/in, rear 350 lb/in. How much weight does a 0.3 in perch change move between the diagonals?",n:[["Weight moved",29.5,0.3,"lb"]],key:"kf·kr / (2(kf + kr)) = 157,500 / 1600 = 98.4 lb per inch. × 0.3 in = 29.5 lb."},
 {q:"A 2800 lb car (L = 100 in) has its CG 46 in behind the front axle. You add 50 lb of ballast 95 in behind the front axle. New CG and front %?",n:[["CG",46.86,0.03,"in"],["Front",53.14,0.05,"%"]],key:"x = (2800 × 46 + 50 × 95) / 2850 = 46.86 in. Front % = (100 − 46.86) / 100 = 53.14%."},
 {q:"Tilt test: W = 3000 lb, L = 100 in, r = 12 in. Raising the rear 15 in adds 38 lb to the front. CG height?",n:[["CG height",20.35,0.05,"in"]],key:"sin θ = 0.15, tan θ = 0.1517. h − r = 100 × 38 / (3000 × 0.1517) = 8.35 in. h = 20.35 in."},
 {q:"A pushrod at 40° from vertical carries 600 lb of vertical wheel load. Pushrod force and horizontal A-arm load?",n:[["Pushrod",783.2,1,"lb"],["Horizontal",503.5,1,"lb"]],key:"600 / cos 40° = 783 lb. 600 × tan 40° = 503 lb."},
 {q:"Why can a suspension link be a thin, light tube?",key:"It is a two-force member: pinned at both ends with no load between, so it only carries force along its length (tension or compression), never bending. A tube is very efficient for that."}
],
q104: [
 {q:"Explain the difference between resolution and accuracy, using a tape measure as the example.",key:"Resolution is the smallest step the tape shows (1 mm marks). Accuracy is how close a reading is to the true length: a tape with a bent hook can show 1 mm steps and still read 2 mm long every time."},
 {q:"Five readings: 1652, 1648, 1650, 1655, 1645 lb. Mean, range and standard deviation?",n:[["Mean",1650,0.1,"lb"],["Range",10,0.1,"lb"],["Std dev",3.81,0.02,"lb"]],key:"Mean 1650 lb. Range 10 lb. Squares of deviations sum to 58; 58 / 4 = 14.5; √14.5 = 3.81 lb."},
 {q:"Using outside string lines, the front edge of a 380 mm rim span is 1.5 mm farther from the string than the rear edge. Toe angle? (+ = toe-in, − = toe-out)",n:[["Toe",0.23,0.01,"°"]],key:"Front edge farther from the outside string means the front points in: toe-in of tan⁻¹(1.5 / 380) = 0.23°."},
 {q:"With a straightedge on a 26 in tire, the top is 0.40 in closer to the car than the bottom. Camber with sign?",n:[["Camber",-0.88,0.02,"°"]],key:"sin θ = 0.40 / 26, θ = 0.88°. Top in, so −0.88°."},
 {q:"A caster sweep of 15° each way changes the camber by 2.8°. Estimate the caster.",n:[["Caster",5.41,0.05,"°"]],key:"Caster ≈ 2.8 / (2 sin 15°) = 2.8 / 0.518 = 5.4°."},
 {q:"Why must the four scale pads be level before corner weighting?",key:"An unlevel pad acts like a perch change: a low pad lets that corner drop and moves weight onto the other diagonal, so the cross weight you read is wrong."},
 {q:"Average front ride height is 4.10 in and average rear is 4.85 in. What is the rake?",n:[["Rake",0.75,0.01,"in"]],key:"4.85 − 4.10 = 0.75 in, rear higher."},
 {q:"When may you put any part of your body under a raised car?",key:"Only when it rests on jack stands under solid points, the wheels on the ground are chocked, and it has passed a shake test. Never under a car held only by a jack."},
 {q:"One full perch turn moves 9 lb between the diagonals. You need to move 27 lb. How many turns?",n:[["Turns",3,0.01,"turns"]],key:"27 / 9 = 3 full turns."},
 {q:"You reconnect the front anti-roll bar and the LF and RR each gain 12 lb while the RF and LR each lose 12 lb. What does that tell you, and what do you do?",key:"The bar is preloaded (twisted) and is acting like a perch adjustment. Adjust the drop link length until reconnecting the bar changes nothing."},
 {q:"Why is every measurement taken at least three times?",key:"So you can see the spread. If readings disagree by more than the tool's resolution, something is wrong (binding, unsettled car, bad technique) and must be found before the data is trusted."},
 {q:"Toe of 0.43° on one wheel, measured across a 400 mm rim span. How many mm is that at the rim?",n:[["Toe",3.0,0.05,"mm"]],key:"400 × tan 0.43° = 3.0 mm."}
],
q105: [
 {q:"What belongs in the Equipment section of a lab report, and what is most often left out?",key:"Each tool with its resolution and calibration date. The resolution is the item most often missing."},
 {q:"Rewrite this plot title so it states the finding: \"Speed data.\"",key:"Any title that states the result, for example: \"Braking peaks at 1.28 g at the top of the zone.\""},
 {q:"List the sections of a technical memo in order.",key:"TO / FROM / DATE / SUBJECT, then RESULT, RECOMMENDATION, SUPPORTING DATA, NEXT STEP."},
 {q:"Why must a logbook be bound with numbered pages?",key:"So pages cannot be removed or added without it showing. That makes it a trustworthy (and legal) record of what was done and when."},
 {q:"A scale reads 1012 lb on a 1000 lb reference weight. What is the percent error?",n:[["Error",1.2,0.01,"%"]],key:"(1012 − 1000) / 1000 × 100 = 1.2%."},
 {q:"Five CG height readings average 18.6 in with a standard deviation of 0.25 in. Write the result the way an engineer reports it.",key:"\"18.6 ± 0.25 in (1σ, 5 readings).\""},
 {q:"What are the three slides of a technical briefing?",key:"1) The result and the decision you need. 2) The one plot or table that proves it. 3) The risks and the next step."},
 {q:"Write the APA reference for the Milliken book used in this program.",key:"Milliken, W. F., & Milliken, D. L. (1995). Race car vehicle dynamics. SAE International."},
 {q:"Which numbers in a report must be cited?",key:"Every number you did not measure yourself: tire data, published formulas, material properties, spec sheet values."},
 {q:"In a table, where do units go?",key:"In the column headers, for example \"Load (lb)\", not after every number."},
 {q:"What is the difference between the Results and Discussion sections?",key:"Results states the answers with uncertainty. Discussion explains what they mean, what was surprising, and the sources of error."},
 {q:"Your 5-minute briefing runs 7 minutes. What do you cut?",key:"Words and detail, never the result. The result and the decision you need stay on the first slide."},
 {q:"Three stopping-distance tests gave 141, 138 and 144 ft. What is the mean?",n:[["Mean",141,0.1,"ft"]],key:"(141 + 138 + 144) / 3 = 141 ft."},
 {q:"Why does an engineering document state the result in its first sentence?",key:"Readers are busy. A manager may read only the first line, so the answer must be there; the evidence follows for those who need to check it."},
 {q:"What is a drawing package, and what must appear on every sheet?",key:"The numbered set of drawings sent to a fabricator or machinist. Every sheet needs a filled title block (title, part number, material, scale, drawn by, date, revision) and every dimension needed to make the part."}
]};
QUIZZES.forEach(z => { if (QX[z.id]) z.qs.push(...QX[z.id]); });
