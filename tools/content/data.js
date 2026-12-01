const COURSES = [
 // [code, title, credits, semester, prereqs(array of codes or text), covers, why]
 ["101","The Automobile as a System",3,1,[],"Every major system on the car: chassis, suspension, steering, brakes, wheels and tires, powertrain, aero. Vocabulary, the SAE axis system, the key dimensions, and how the systems talk to each other.","You cannot engineer a part you cannot name. Everything later uses this vocabulary."],
 ["102","Applied Math I: Vectors, Trig & Rates",3,1,["ET102"],"Trig on vehicle geometry, vectors in 2D and 3D, resolving forces, slope as a rate, graphs, and the idea of a derivative using lap data.","Forces on a car are vectors. Calculus starts next semester, so we build the bridge now."],
 ["103","Statics of the Vehicle",4,1,["PHY120"],"Free-body diagrams, moments, equilibrium, static weight distribution, corner weights, cross weight, center of gravity location and height.","Load on each tire controls grip. Statics is the first tool for finding that load."],
 ["104L","Shop, Measurement & Setup Lab I",2,1,[],"Shop safety, precision measurement, scaling a car, ride height, camber, caster, toe, the setup sheet, the engineering logbook.","Hands-on proof of what 101 and 103 teach on paper."],
 ["105","Technical Communication",2,1,["ENG110"],"Lab report format, engineering logbooks, setup sheets, data plots that tell a story, short technical briefings.","Every lab from here on is graded partly on how well you communicate it."],
 ["111","Calculus for Vehicle Engineers",4,2,["102"],"Derivatives and integrals built on speed, acceleration and distance traces. Area under a curve, rates of change, optimization.","Dynamics and data analysis need calculus."],
 ["112","Dynamics I: Straight-Line Performance",4,2,["103","111"],"Rigid-body motion, longitudinal load transfer under acceleration and braking, traction-limited vs power-limited acceleration, stopping distance.","The first time the car moves. Builds directly on statics. (111 may be taken at the same time.)"],
 ["113","Tires I: How a Tire Makes Force",3,2,["101","103"],"Tire construction, contact patch, friction, slip ratio, slip angle, load sensitivity, pressure and temperature.","Every force that moves the car passes through four contact patches."],
 ["114","Powertrain & Gearing",3,2,["101","PHY120"],"Torque and power curves, gear ratios, final drive, tractive effort, shift points, rotating inertia.","Tells you how much force the engine can put to the ground. Pairs with 112."],
 ["115L","Lab II: Instrumented Straight-Line Testing",2,2,["104L"],"Acceleration and braking tests with a GPS logger, tire temperature and pressure measurement.","First real data on a real car."],
 ["201","Mechanics of Materials & Chassis Structures",4,3,["103","111"],"Stress, strain, bending, torsion, fatigue, chassis torsional stiffness, tube frame design basics.","A suspension only works if the chassis does not twist."],
 ["202","Suspension Kinematics I",4,3,["102","103","205"],"Suspension types, instant center, roll center, camber gain, bump steer, Ackermann, scrub radius, kingpin inclination.","Geometry decides where each tire points as the car moves. (205 may be taken at the same time.)"],
 ["203","Springs, Anti-Roll Bars & Wheel Rates",3,3,["103","202"],"Motion ratio, wheel rate, ride frequency, roll stiffness, anti-roll bar sizing.","The main tuning tools on any race car. (202 may be taken at the same time.)"],
 ["204","Programming for Engineers (Python)",3,3,["111"],"Variables, loops, functions, arrays, plotting, reading data files, solving equations numerically.","Simulation and data analysis in Years 2 to 4 are done in code."],
 ["205","Engineering Graphics & CAD",3,3,["101"],"Sketching, orthographic views, dimensioning and tolerances, 3D solid modeling, assemblies, drawing a suspension layout in CAD.","Kinematics is laid out in CAD this same semester, and every capstone part is drawn in CAD."],
 ["211","Differential Equations, Matrices & Vibration",4,4,["111","203"],"Spring-mass-damper systems, natural frequency, damping ratio, forced vibration, resonance, and matrix methods for multi-degree-of-freedom models.","The math behind ride, dampers, and the half-car and full-car models in Year 3."],
 ["212","Dampers: Design, Testing & Tuning",3,4,["211"],"Damper construction, force-velocity curves, valving, bump and rebound, dyno testing.","Dampers control how fast load transfers. (211 may be taken at the same time.)"],
 ["213","Lateral Load Transfer & Steady-State Cornering",4,4,["112","113","203"],"Lateral load transfer (geometric, elastic, unsprung), load transfer distribution, why it changes balance.","Ties tires, springs and geometry together for the first time."],
 ["214","Brake System Engineering",3,4,["112"],"Pedal ratio, master cylinder sizing, brake bias, rotor heat capacity, fade.","Braking is where races are won and lost."],
 ["215","Data Acquisition I: Sensors & Logging",3,4,["204"],"Sensor circuits (building on PHY120 electricity), sample rate, filtering, channel setup, the g-g diagram, basic math channels.","From now on, every claim must be backed by data."],
 ["301","Vehicle Dynamics I: Steady-State Handling",4,5,["211","213"],"The bicycle model, understeer gradient, yaw moment, stability, control, the yaw moment (MMM) diagram.","The core theory of handling balance."],
 ["302","Tires II: Tire Models & Combined Slip",4,5,["113","301"],"Pacejka Magic Formula, friction ellipse, combined slip, relaxation length, thermal behavior.","Turns tire behavior into equations a simulation can use. (301 may be taken at the same time.)"],
 ["303","Race Car Aerodynamics I",4,5,["PHY120","111"],"Lift, drag, downforce, wings, diffusers, ground effect, aero balance, ride-height sensitivity.","Aero changes tire load with speed, which changes everything."],
 ["304","Thermofluids & Engine Performance",4,5,["PHY120","114"],"Thermodynamics, heat transfer, cooling systems, intake and exhaust flow, engine mapping basics.","Keeping the car cool and making power reliably."],
 ["311","Vehicle Dynamics II: Transient Response & Ride",4,6,["301","212"],"Quarter-car and half-car models, heave, pitch, roll, yaw response, frequency response.","Real cars spend most of a lap in transition, not steady state."],
 ["312","Suspension Kinematics II & Compliance",3,6,["202","201"],"3D geometry, anti-dive, anti-squat, kinematics and compliance (K&C), compliance steer.","Adds the real-world effects missing from Kinematics I."],
 ["313","Drivelines & Differentials",3,6,["114","301"],"Open, limited-slip, locked differentials, torque vectoring, effect on yaw.","The differential is a handling device, not just a gearbox part."],
 ["314","Data Analysis II: Driver & Vehicle Performance",4,6,["215","301"],"Comparing laps, driver inputs, balance from data, understeer and oversteer channels, statistics and design of experiments for test days.","Turns data into decisions."],
 ["315","Aerodynamics II: CFD & Wind Tunnel",3,6,["303","204"],"Computational fluid dynamics basics, wind tunnel methods, correlating to track data.","How aero work is actually done."],
 ["401","Lap-Time Simulation",4,7,["302","311","204"],"Point-mass, quasi-steady-state and transient lap simulation, the g-g-V envelope, sensitivity studies.","Predicts which change is worth the most lap time."],
 ["402","Race Car Setup & Track Engineering",4,7,["311","314"],"Setup methodology, test plans, tire management, running a race weekend, debriefs.","The daily job of a race engineer."],
 ["403","Composites, Fabrication & Design for Manufacture",3,7,["201"],"Carbon fiber, layup, joining, welding, machining, designing parts that can be built.","Your capstone has to be built, not just drawn."],
 ["404","Vehicle Control Systems",3,7,["311","313"],"ABS, traction control, stability control, electric torque vectoring, control basics.","Modern cars are tuned in software as much as hardware."],
 ["410","Capstone I: Design",2,7,["Senior standing"],"Pick a subsystem, write requirements, design, analyze, and pass a design review.","The first half of your graduation project."],
 ["411","Capstone II: Build & Test",5,8,["410"],"Build the design, test it on a car, correlate results to your predictions.","Proves you can close the loop from idea to data."],
 ["412","Race Engineering Practicum",4,8,["402"],"Work a real test day or event as the engineer of record.","Real pressure, real car, real decisions."],
 ["413","Electrified & Hybrid Race Powertrains",3,8,["304","404"],"Batteries, motors, inverters, energy management, regen braking and its effect on balance.","Where motorsport is heading."],
 ["414","Professional Practice: Rules, Safety & Ethics",3,8,["Senior standing"],"Rulebooks and tech inspection, safety equipment, team operations, engineering ethics.","You are about to be responsible for a driver's safety."],
 ["499","Comprehensive Exam",1,8,["All courses"],"Written and oral exam over the full program.","Proves it all fits together."]
];
const SEMESTERS = {1:"Learn the car and how to describe it with numbers",2:"Motion in a straight line",3:"Structure, geometry, springs and CAD",4:"Vibration, cornering and brakes",5:"Steady-state handling, tires and aero",6:"Transient behavior and analysis",7:"Simulation, setup and control",8:"Build, test, prove it"};
const YEARS = {1:"Foundations",2:"The car as a machine",3:"Vehicle dynamics",4:"Motorsport engineering"};

// Quizzes. Numeric fields: [label, answer, tolerance, unit]. tolerance is absolute.
const QUIZZES = [
{id:"q101",course:"VDE 101",title:"VDE 101 self-test",qs:[
 {q:"Name the three rotations of a car and the axis each one happens about.",key:"Roll about x (forward axis), pitch about y (right-side axis), yaw about z (down axis)."},
 {q:"A car turns LEFT. What is the sign of its yaw? Which side of the body drops, and what is the sign of the roll?",key:"Yaw is negative (nose turns left). The body leans outward to the right, so the right side drops. Positive roll means right side drops, so roll is positive."},
 {q:"A tire is marked 225/45R17. Find the sidewall height and the overall diameter.",n:[["Sidewall height",101.25,0.6,"mm"],["Overall diameter",634.3,1.2,"mm"]],key:"Sidewall = 0.45 × 225 = 101.3 mm. Rim = 17 × 25.4 = 431.8 mm. Diameter = 431.8 + 2 × 101.3 = 634.3 mm."},
 {q:"A car has a 16:1 steering ratio. The driver turns the wheel 120°. What is the road wheel angle?",n:[["Road wheel angle",7.5,0.05,"°"]],key:"120° / 16 = 7.5°."},
 {q:"Front ride height is 2.50 in, rear is 3.25 in, wheelbase is 100 in. Find the rake and the rake angle.",n:[["Rake",0.75,0.01,"in"],["Rake angle",0.43,0.01,"°"]],key:"Rake = 3.25 − 2.50 = 0.75 in. Angle = tan⁻¹(0.75 / 100) = 0.43°."},
 {q:"Define negative camber and explain in one sentence why race cars use it.",key:"The top of the tire leans toward the car's center. In a corner, body roll tilts the outside tire outward; negative camber cancels that so the tire stays flat on the road."},
 {q:"An engine makes 250 lb·ft at 5000 rpm. How much horsepower?",n:[["Power",238,1,"hp"]],key:"hp = 250 × 5000 / 5252 = 238 hp."},
 {q:"That engine is in 3rd gear (1.40:1), final drive 3.73:1, tire radius 12 in. What is the total forward push at the tires?",n:[["Push",1305.5,3,"lb"]],key:"Axle torque = 250 × 1.40 × 3.73 = 1305.5 lb·ft. Radius 1.0 ft, so push = 1306 lb."},
 {q:"A car has C_D·A = 7 ft². Find its drag at 120 mph.",n:[["Drag",258,2,"lb"]],key:"v = 176 ft/s. q = 0.5 × 0.00238 × 176² = 36.9 lb/ft². Drag = 36.9 × 7 = 258 lb."},
 {q:"Using the idea of load sensitivity, explain why lowering the CG gives more cornering grip.",key:"Lower CG means less load moves to the outside tires. Because μ falls as load rises, the outside tire gains less grip than the inside tire loses. Less load transfer keeps the tires closer to equal, so the pair makes more total grip."},
 {q:"Which differential always sends equal torque to both wheels, and what is its weakness?",key:"The open differential. If one tire has little grip, the other also gets only that small torque, so the car cannot put power down."},
 {q:"List three effects of fitting a bigger front anti-roll bar that you could guess using only the systems idea.",key:"For example: less body roll; more load transfer on the front axle, so less front grip and more understeer; a harsher ride over one-wheel bumps at the front."}
]},
{id:"q102",course:"VDE 102",title:"VDE 102 self-test",qs:[
 {q:"Convert 75 mph to ft/s and to m/s.",n:[["ft/s",110,0.2,"ft/s"],["m/s",33.5,0.2,"m/s"]],key:"75 × 5280 / 3600 = 110 ft/s. 75 × 0.447 = 33.5 m/s."},
 {q:"A camber gauge shows the top of a 24 in tall tire is 0.50 in closer to the car than the bottom. What is the camber angle, with sign?",n:[["Camber",-1.19,0.02,"°"]],key:"sin θ = 0.50 / 24 = 0.0208, θ = 1.19°. Top leans in, so −1.19°."},
 {q:"A 2800 lb car is parked on a 12° banked turn. Find the force down the bank and the force into the track.",n:[["Down the bank",582,2,"lb"],["Into the track",2739,3,"lb"]],key:"2800 × sin 12° = 582 lb. 2800 × cos 12° = 2739 lb."},
 {q:"Two suspension links of 10 in and 14 in meet at 60°. How far apart are their free ends?",n:[["Distance",12.49,0.05,"in"]],key:"c² = 100 + 196 − 280 × cos 60° = 156, c = 12.5 in."},
 {q:"A front tire steered 8° makes 900 lb of side force at 90° to the wheel plane. Find its x and y components in car axes.",n:[["Fx",-125.3,1,"lb"],["Fy",891.2,1,"lb"]],key:"Fy = 900 × cos 8° = +891 lb. Fx = −900 × sin 8° = −125 lb (rearward)."},
 {q:"A tire makes Fx = −500 lb and Fy = +1200 lb. Find the total force and its angle from straight back.",n:[["Total",1300,1,"lb"],["Angle",67.4,0.2,"°"]],key:"|F| = √(500² + 1200²) = 1300 lb. tan⁻¹(1200 / 500) = 67.4°."},
 {q:"Left tires make Fy = +300 and +350 lb; right tires +700 and +650 lb. The car weighs 2000 lb. Lateral acceleration in g?",n:[["Lateral accel",1.0,0.01,"g"]],key:"Total 2000 lb / 2000 lb = 1.0 g."},
 {q:"A left rear tire at r = (−50, −30) in from the CG makes a driving force F = (+400, 0) lb. Find the yaw moment. Which way does it turn the car?",n:[["Mz",12000,10,"lb·in"]],key:"Mz = (−50)(0) − (−30)(400) = +12,000 lb·in. Positive yaw: nose turns right."},
 {q:"A car accelerates from 40 mph to 60 mph in 2.5 s. Find the average acceleration.",n:[["Accel",11.73,0.1,"ft/s²"],["Accel",0.365,0.01,"g"]],key:"58.7 to 88.0 ft/s: 29.3 / 2.5 = 11.7 ft/s² = 0.36 g."},
 {q:"Using the speed table in VDE 102 Unit 4, find the distance traveled in the first 1.0 s.",n:[["Distance",156.2,1,"ft"]],key:"82.9 ft + 73.4 ft = 156 ft."},
 {q:"Why does SIN(30) in a spreadsheet not give 0.5, and how do you fix it?",key:"Spreadsheet trig functions use radians. Use SIN(RADIANS(30))."},
 {q:"A student fits a straight trendline to drag vs speed and predicts drag at 180 mph. Give two reasons not to trust it.",key:"Drag grows with v², so a straight line is the wrong shape. And 180 mph is likely far outside the measured data."}
]},
{id:"q103",course:"VDE 103",title:"VDE 103 self-test",qs:[
 {q:"Draw the FBD of one front wheel and tire, cut free from the upright, while the car is parked. Name every force.",key:"The ground pushes up at the contact patch; the hub pushes down on the wheel with an equal force; the wheel's own weight acts at its center."},
 {q:"A lug nut needs 80 lb·ft. Your wrench is 15 in long. How hard do you pull at 90°?",n:[["Pull",64,0.2,"lb"]],key:"80 / 1.25 ft = 64 lb."},
 {q:"Front scales total 1500 lb, rear 1300 lb, wheelbase 104 in. Find total weight, front %, and CG distance behind the front axle.",n:[["Total",2800,1,"lb"],["Front",53.6,0.1,"%"],["a",48.29,0.05,"in"]],key:"W = 2800 lb. 1500 / 2800 = 53.6%. a = 104 × 1300 / 2800 = 48.3 in."},
 {q:"A 160 lb driver sits 58 in behind the front axle of that car. New CG position, front %, front axle load?",n:[["CG",48.81,0.05,"in"],["Front",53.07,0.1,"%"],["Front load",1571,2,"lb"]],key:"x = (135,200 + 9,280) / 2960 = 48.8 in. Front % = 53.1%. Front load = 1571 lb."},
 {q:"Corner weights LF 700, RF 760, LR 640, RR 600 lb. Find front %, left %, cross %, and the pounds to move between diagonals for 50% cross.",n:[["Front",54.07,0.1,"%"],["Left",49.63,0.1,"%"],["Cross",51.85,0.1,"%"],["Move",50,1,"lb"]],key:"Front 1460/2700 = 54.1%. Left 1340/2700 = 49.6%. Cross 1400/2700 = 51.9%. Target 1350 lb, move 50 lb."},
 {q:"Explain why spring perches can change cross weight but not front %.",key:"A perch change pushes one diagonal pair down and lets the other up by the same amount, so the front pair and the left pair each gain one corner and lose one. Axle and side totals are set by where the mass is."},
 {q:"Tilt test: W = 2700 lb, L = 104 in, r = 11.5 in. Raising the rear 18 in adds 40 lb to the front reading. CG height?",n:[["CG height",20.27,0.05,"in"]],key:"sin θ = 0.1731, tan θ = 0.1757. h − r = 104 × 40 / (2700 × 0.1757) = 8.77 in. h = 20.3 in."},
 {q:"A pushrod at 25° from vertical carries 700 lb of vertical wheel load. Pushrod force and horizontal A-arm load?",n:[["Pushrod",772.4,1,"lb"],["Horizontal",326.4,1,"lb"]],key:"700 / cos 25° = 772 lb. 700 × tan 25° = 326 lb."},
 {q:"On the 2700 lb car (L = 104 in), you move 60 lb of ballast 50 in rearward. How much does the CG move, and how much does front % change?",n:[["CG shift",1.11,0.01,"in"],["Front % drop",1.07,0.02,"points"]],key:"60 × 50 / 2700 = 1.11 in. 1.11 / 104 = 1.07 percentage points."},
 {q:"Why should you tilt the car as far as is safe in a tilt test?",key:"A bigger angle means a bigger ΔW for the same CG height, so scale errors are a smaller share of the reading."}
]},
{id:"q104",course:"VDE 104L",title:"VDE 104L self-test",qs:[
 {q:"List, in order, the steps for putting a car safely on jack stands.",key:"Flat hard surface; chock the wheels staying down; jack at a proper point; stands under a solid point; lower onto the stands; shake test before anyone goes under."},
 {q:"A scale reads 502, 501, 503 lb on a 500 lb calibration weight. Is it precise? Is it accurate?",key:"Precise: within 2 lb of each other. Not perfectly accurate: averages 502 lb, about 2 lb heavy. Correct for it or recalibrate."},
 {q:"Ride height readings: 101, 103, 102, 102, 102 mm. Mean, range, standard deviation?",n:[["Mean",102,0.01,"mm"],["Range",2,0.01,"mm"],["Std dev",0.71,0.01,"mm"]],key:"Mean 102 mm. Range 2 mm. Squares sum 2; 2/4 = 0.5; √0.5 = 0.71 mm."},
 {q:"Using outside string lines, the front edge of a 400 mm rim span is 2.0 mm closer to the string than the rear edge. Toe-in or toe-out, and how many degrees? (Enter positive for toe-in, negative for toe-out.)",n:[["Toe",-0.29,0.01,"°"]],key:"The front edge is closer to the outside string, so the front points outward: toe-out of tan⁻¹(2.0/400) = 0.29°."},
 {q:"A caster sweep shows camber changing by 4.0° between 20° left and 20° right steer. Estimate the caster.",n:[["Caster",5.85,0.1,"°"]],key:"4.0 × 1.462 = 5.8°."},
 {q:"Why disconnect the anti-roll bars before corner weighting?",key:"A twisted or binding bar can hold one diagonal loaded and hide the true corner weights."},
 {q:"Three readings disagree by 18 lb at the LR. Name three possible causes.",key:"Any three: binding bushing or ball joint, dragging brake, unlevel pad, car not settled, tire on the edge of a pad, fuel slosh, someone leaning on the car."},
 {q:"Cross weight is 51.2% and you want 50.0%. Which diagonal is heavy? Name one perch you could lower.",key:"RF + LR is heavy. Lower the RF or LR perch (or raise the LF or RR)."}
]},
{id:"q105",course:"VDE 105",title:"VDE 105 self-test",qs:[
 {q:"Rewrite in engineering order: \"In this lab we placed the car on scales and recorded the readings, and after doing some math we found the cross weight was 51.2%.\"",key:"\"Cross weight is 51.2%, 1.2 points above target. Measured on four corner scales, three readings each.\""},
 {q:"You make a mistake in your logbook. What do you do?",key:"One line through it so it stays readable, write the correction beside it, initial it. Never erase or remove the page."},
 {q:"Which memo section would a team manager read if they only had 10 seconds?",key:"The RESULT line at the top."},
 {q:"Give two reasons the raw data table must show numbers exactly as recorded.",key:"So a reader can check calculations; so rounding or cleanup errors can be found; it is the legal record; someone may reprocess it later."},
 {q:"Rewrite with uncertainty: \"Front weight is 55%.\" (Scales repeat to ±3 lb on a 3000 lb car.) Enter the ± value.",n:[["± uncertainty",0.2,0.05,"%"]],key:"Front axle error about ±6 lb (two corners), ±0.2% of 3000 lb: \"Front weight is 55.0 ± 0.2%.\""}
]}
];

const GUIDES = [["g101","VDE 101 The Automobile as a System"],["g102","VDE 102 Vectors, Trig & Rates"],["g103","VDE 103 Statics of the Vehicle"],["g104","VDE 104L Shop & Measurement Lab"],["g105","VDE 105 Technical Communication"]];
