// Portfolio content. Edit this file to add, remove, or reorder projects.
// Each image path is relative to index.html. The first image is the cover.
window.PROJECTS = [
  {
    id: "honda-atv",
    no: "01",
    title: "Honda-Style 4x4 Utility ATV",
    type: "Featured assembly",
    tools: ["SOLIDWORKS", "Ackermann steering", "Multi-body modeling"],
    summary:
      "A utility 4x4 ATV built from scratch in SOLIDWORKS around a Rubicon-inspired silhouette: twin-tube steel frame, independent double A-arm suspension, steerable handlebar column with pod headlight, tubular steel racks, brush-guard bumper, 25-inch knobby tires, and glossy red/charcoal bodywork.",
    details: [
      "Modeled the twin-tube steel chassis, 4 mm underbelly skid plate, front and rear double A-arms, coilover shocks with red upper caps, front and rear differentials, CV half-shafts with rubber boots, longitudinal 518cc-style engine block, and high-mounted brushed-stainless exhaust and muffler.",
      "Built 25-inch (Ø635 mm) knobby ATV tires (220 mm front, 255 mm rear) mounted on 12-inch satin gunmetal 8-split-spoke rims with chrome lug nuts and visible brake rotors.",
      "Shaped 32 bodywork solids with glossy Honda-red fenders, fuel tank shroud, and mid-side fairings paired with matte charcoal arch flares, enclosed footwells, headlight pockets, a sculpted black vinyl saddle seat, twin recessed white headlights, amber side reflectors, and a red rear tail bar.",
      "Added a heavy-duty multi-bar front brush guard, front and rear tubular steel cargo racks with deck pads, and a rear tow grab bar (60 bodies total).",
      "Assembled the steerable 18° rake handlebar column with swept grips, control pods, brake levers, backlit LCD dash, and pod headlight, plus Ackermann-angled front knuckles and 357.6 mm tie rods. Posed at a +22° left turn (wheel L = +24.51°, wheel R = +19.94°) with circular Ø348 mm wheel-well clearances for 0 wheel-to-body collisions and 3/3 solved mates (0 errors). Next step: add live gear/pin coupling mates so dragging the grips drives both wheels automatically."
    ],
    specs: [
      ["Wheelbase / Track", "1,295 / 950 mm"],
      ["Tires (Ø635 mm)", "220 F / 255 R mm"],
      ["Ackermann (+22° turn)", "24.51° L / 19.94° R"],
      ["Chassis & racks", "155+ structural bodies"],
      ["Bodywork", "32 solids, red / charcoal"],
      ["Mates / turn clash", "3 solved, 0 errors, 0 hits"]
    ],
    images: [
      { src: "assets/img/atv-1.webp", alt: "Front three-quarter view of the Honda-style 4x4 ATV with red bodywork, steel racks, brush guard, pod headlight and knobby tires" },
      { src: "assets/img/atv-2.webp", alt: "Rear three-quarter view showing rear tubular cargo rack, red fenders, independent rear shocks, differential and exhaust" },
      { src: "assets/img/atv-3.webp", alt: "Side profile showing the pod headlight, saddle seat, enclosed footwell, amber fender reflector, red shock caps and muffler" },
      { src: "assets/img/atv-4.webp", alt: "Front view showing the multi-bar brush guard, twin recessed headlights, double A-arms, coilovers and turned handlebars" },
      { src: "assets/img/atv-5.webp", alt: "Top view showing the front and rear steel cargo racks and +22 degree left-turned handlebars and pod headlight" }
    ]
  },
  {
    id: "baja-buggy",
    no: "02",
    title: "Baja Buggy — Full Vehicle Assembly",
    type: "Featured assembly",
    tools: ["SOLIDWORKS", "Spaceframe", "Ackermann steering"],
    summary:
      "A complete off-road Baja buggy built around my redesigned split-spoke wheels and knobby tires: a 57-tube spaceframe chassis, centered rack-and-pinion steering with opposite-hand front corners, rear live-axle drivetrain, coilover suspension, and 26-panel glossy red bodywork.",
    details: [
      "Cleaned up the steering subassembly by removing a duplicate nested steering system, swapping the Toolbox rack for the pinned ash_2_rack.SLDPRT, and centering it inside Housing_v2 for ±54.6 mm of symmetric travel.",
      "Built an independent opposite-hand right front corner (Ashwath_rimdesign_RHS.SLDASM) by mirroring the steering arm, upright, caliper, and bracket with MirrorPart2 so both wheels steer cleanly in the same direction instead of fighting each other.",
      "Verified positive Ackermann steering across ±40 mm of rack travel: 30.44° inside wheel / 22.97° outside wheel, exact mirror symmetry, and clean return to 0.00°.",
      "Modeled a 57-tube gunmetal steel spaceframe chassis with flat-capped perpendicular extruded cylinders (eliminating sweep artifacts) plus a 4 mm floor skid plate, widened A-pillars around the steering wheel, and zero collisions against steering, tie rods, or wheels.",
      "Added Baja-red double A-arms, silver front and rear coilovers with red coil rings, matching 52-part rear wheels on a wider 1100 mm track, rear live axle with CV boots, differential, engine block, twin stainless exhausts, front/rear stinger bumpers, and a racing bucket seat.",
      "Wrapped the chassis in 26 styled exterior panels: curved hood cowl trimmed to clear the steering shaft, smooth circular-arc front and rear fenders with matte-black lip trim, full-length cockpit side panels, roof panel with visor brow, rear wing, and a roof-mounted LED light bar.",
      "Lowered the steering wheel 392 mm and pulled it 282 mm back into the cockpit using a shortened intermediate shaft (steeringShaftextension_Short.SLDPRT), verified visually continuous with 47/47 solved mates and 0 chassis/body collisions. Next step: relink the upper U-joint for live rim-to-pinion rotation and run FEA on the chassis and suspension tabs."
    ],
    specs: [
      ["Wheelbase", "1,561 mm (61.5 in)"],
      ["Track (front / rear)", "1,039 / 1,100 mm"],
      ["Ackermann (±40 mm rack)", "30.44° / 22.97°"],
      ["Chassis", "57 tubes + 4 mm skid"],
      ["Exterior bodywork", "26 panels, red / black"],
      ["Mates / collisions", "47 solved, 0 errors"]
    ],
    images: [
      { src: "assets/img/buggy-1.webp", alt: "Front three-quarter view of the completed Baja buggy with red bodywork, LED light bar, roll cage and knobby tires" },
      { src: "assets/img/buggy-2.webp", alt: "Rear three-quarter view showing twin exhausts, rear wing, red valve cover, coilovers and flared rear fenders" },
      { src: "assets/img/buggy-3.webp", alt: "Side profile showing the lowered steering wheel, bucket seat, wheelbase and full-length side panels" },
      { src: "assets/img/buggy-4.webp", alt: "Front view showing symmetric dual wheels, double A-arms, bull-bar bumper, LED light bar and centered steering wheel" },
      { src: "assets/img/buggy-5.webp", alt: "Top view showing chassis symmetry, tie-rod layout, wider rear stance and roof scoop" }
    ]
  },
  {
    id: "offroad-wheel",
    no: "03",
    title: "Off-Road Wheel Redesign",
    type: "Assembly redesign",
    tools: ["SOLIDWORKS", "Cut patterns", "Lug tread"],
    summary:
      "A Baja-style wheel reworked for off-road looks and grip: the wheel center went from round windows to eight split spokes, and the tire gained a staggered knobby tread, all without changing its outside size or how it bolts up.",
    details: [
      "Replaced the eight round windows and triangle pockets in the wheel center with eight 22 mm split spokes, each lined up with a lug hole and split by a 6 mm slot.",
      "Kept the hub, lug holes, spot faces, 15-bolt outer flange and scalloped edge, so the new center bolts up exactly like the old one.",
      "Filleted every window edge at 1.5 mm and switched the finish from gold to satin black. The old window features are suppressed, not deleted, so the original design comes back in one step.",
      "Added 24 pairs of staggered knobby lugs, 19 mm tall with a 5° draft. I lowered the tire body underneath the lugs so the outside diameter and width stayed the same.",
      "Next revision: reseat the tire on the rim bead to clear an overlap the original model already had, and run FEA on the thinner spoke legs."
    ],
    specs: [
      ["Spokes", "8 split, 22 mm wide"],
      ["Edge fillets", "1.5 mm"],
      ["Wheel center mass", "1.05 kg"],
      ["Tread", "24 lug pairs, 19 mm, 5° draft"],
      ["Tire size (unchanged)", "Ø533.4 × 203.6 mm"],
      ["Tire mass", "6.63 kg"]
    ],
    images: [
      { src: "assets/img/rim-1.webp", alt: "Finished off-road wheel with a black split-spoke center and knobby tread tire" },
      { src: "assets/img/rim-2.webp", alt: "Satin black wheel center plate with eight split spokes, shown in isometric view" },
      { src: "assets/img/rim-3.webp", alt: "Top view of the new split-spoke wheel center pattern" },
      { src: "assets/img/rim-5.webp", alt: "The original wheel center design with round windows and triangle pockets, before the redesign" },
      { src: "assets/img/rim-4.webp", alt: "Tire with staggered knobby lugs and shoulder blocks" }
    ]
  },
  {
    id: "wheel-linkage",
    no: "04",
    title: "Wheel Linkage Assembly",
    type: "Assembly",
    tools: ["SOLIDWORKS", "Mates", "Motion check"],
    summary:
      "An eight-part mechanism where a rotating wheel drives a piston through a pair of links. I modeled each component, then mated the assembly so the whole linkage moves as one system.",
    details: [
      "Built eight parts: base, rail lid, wheel, small link, large link, cylinder connector, piston cylinder and piston.",
      "Constrained the assembly with concentric, coincident and tangent mates, and corrected a flipped tangent mate that sent the link to the wrong side of the wheel.",
      "Ran interference detection and swept the wheel through its range to confirm the links never collide.",
      "Measured the piston bore position against the drive angle A, for example X = 31.05 mm at A = 9°."
    ],
    specs: [
      ["Components", "8 parts"],
      ["Mate errors", "0"],
      ["Interferences", "0"],
      ["Bore offset at A = 9°", "31.05 mm"]
    ],
    images: [
      { src: "assets/img/linkage-1.webp", alt: "Isometric view of the wheel linkage assembly with a blue wheel, links and vertical rail" },
      { src: "assets/img/linkage-2.webp", alt: "Wheel linkage assembly rotated, showing the wheel in red and the links from the side" },
      { src: "assets/img/linkage-3.webp", alt: "Front view of the wheel linkage assembly with the piston arm extended" }
    ]
  },
  {
    id: "spoked-wheel",
    no: "05",
    title: "Spoked Wheel",
    type: "Part",
    tools: ["SOLIDWORKS", "Revolve", "Circular pattern"],
    summary:
      "A revolved rim and hub with fifteen spoke openings. One cut is patterned about the wheel axis, so the spoke count is a single edit instead of fifteen.",
    details: [
      "Revolved the rim, web and hub from a single half-section profile.",
      "Cut one spoke opening, then used a circular pattern about the wheel axis to create all fifteen.",
      "Rebuilt the feature tree without errors and checked mass properties against the target value."
    ],
    specs: [
      ["Spoke openings", "15× circular pattern"],
      ["Mass", "63,388.72 g"],
      ["Rebuild errors", "0"]
    ],
    images: [
      { src: "assets/img/wheel-1.webp", alt: "Spoked wheel with fifteen openings shown in isometric view" },
      { src: "assets/img/wheel-3.webp", alt: "The revolved wheel body before the spoke openings were cut" },
      { src: "assets/img/wheel-2.webp", alt: "Spoked wheel from a second angle showing the hub" }
    ]
  },
  {
    id: "flange-body",
    no: "06",
    title: "Bolted Flange Body",
    type: "Parametric part",
    tools: ["SOLIDWORKS", "Global variables", "Hole pattern"],
    summary:
      "A revolved body with a through slot, quarter cut, nine-hole bolt pattern and an end pocket. Three global variables drive the key dimensions, so the whole part resizes from the equations table.",
    details: [
      "Revolved the stepped body and added R2 fillets on the shoulders.",
      "Cut a through slot and a quarter section, then placed 9 × Ø7.5 mm holes on a Ø64 mm pitch circle at 30° spacing.",
      "Added an end relief and a 10 mm deep pocket with an R1 fillet around its floor.",
      "Linked the length and step dimensions to global variables A, B and C, then rebuild-tested with new values before restoring the originals."
    ],
    specs: [
      ["Bolt pattern", "9 × Ø7.5 on Ø64 PCD"],
      ["Driving variables", "A, B, C"],
      ["Mass", "2,762.44 g"]
    ],
    images: [
      { src: "assets/img/flange-0.webp", alt: "Isometric view of the flange body showing the stepped cylinder, bolt holes and end pocket" },
      { src: "assets/img/flange-2.webp", alt: "End view of the flange body with the nine-hole bolt circle and quarter cut" },
      { src: "assets/img/flange-1.webp", alt: "Flange body showing the through slot along its length" },
      { src: "assets/img/flange-4.webp", alt: "Side view of the flange body showing the stepped profile and quarter cut" }
    ]
  },
  {
    id: "param-bracket",
    no: "07",
    title: "Parametric Bracket",
    type: "Parametric part",
    tools: ["SOLIDWORKS", "Equations", "Design intent"],
    summary:
      "A curved bracket with a slotted base and keyed tabs, built so its dependent dimensions follow three global variables. Change one value and the geometry updates without breaking.",
    details: [
      "Modeled the curved body, slotted base and keyed tabs from fully defined sketches.",
      "Linked every dependent dimension to global variables A, B and C through the equations manager.",
      "Rebuild-tested with alternate values to prove the design intent holds, then restored the drawing values."
    ],
    specs: [
      ["Driving variables", "A, B, C"],
      ["Mass", "1,233.92 g"],
      ["Rebuild test", "Passed"]
    ],
    images: [
      { src: "assets/img/bracket-1.webp", alt: "Isometric view of the parametric bracket with its slotted base and tabs" },
      { src: "assets/img/bracket-2.webp", alt: "Rear view of the parametric bracket showing the curved body" }
    ]
  },
  {
    id: "brick",
    no: "08",
    title: "Interlocking Brick",
    type: "Part",
    tools: ["SOLIDWORKS", "Shell", "Fully defined sketches"],
    summary:
      "A 2 × 4 building brick modeled from an isometric and a section view, including the hollow studs, underside tubes and the ribs you only see from below.",
    details: [
      "Built the shell, eight hollow studs, three underside tubes, wall ribs and a centre rib.",
      "Used seven fully defined sketches so nothing can drift when dimensions change.",
      "Inferred the stud cap thickness and centre-rib clearance from the section view where the drawing left them implicit."
    ],
    specs: [
      ["Envelope", "31.8 × 15.8 × 11.4 mm"],
      ["Volume", "2,212.04 mm³"],
      ["Sketches", "7, fully defined"]
    ],
    images: [
      { src: "assets/img/brick-1.webp", alt: "Isometric view of the 2 by 4 brick with eight studs" },
      { src: "assets/img/brick-2.webp", alt: "Underside of the brick showing three tubes and the internal ribs" }
    ]
  },
  {
    id: "crank-linkage",
    no: "09",
    title: "Crank Linkage Assembly",
    type: "Assembly",
    tools: ["SOLIDWORKS", "Mates", "Mass properties"],
    summary:
      "A crossed-arm linkage with a piston riding in a cylinder. I re-mated the assembly from scratch and used mass properties to locate its center of mass at a given drive angle.",
    details: [
      "Replaced the original mates and added the missing components and constraints.",
      "Drove the mechanism to angle A = 65 and read the assembly center of mass.",
      "Validated the setup by matching a published reference value at A = 39 exactly."
    ],
    specs: [
      ["Center of mass X", "444.72 mm"],
      ["Center of mass Y", "118.58 mm"],
      ["Center of mass Z", "−21.04 mm"],
      ["Interferences", "0"]
    ],
    images: [
      { src: "assets/img/crank-1.webp", alt: "Crank linkage assembly with red crossed arms, a yellow rail and a green piston" }
    ]
  },
  {
    id: "fixture-block",
    no: "10",
    title: "Rail Fixture Block",
    type: "Part",
    tools: ["SOLIDWORKS", "Extrude", "Fully defined"],
    summary:
      "Two base rails, a square top plate with a Ø45 mm bore and two end blocks, modeled from a single isometric view as one fully defined solid body.",
    details: [
      "Read every dimension off a single isometric drawing and sketched each feature fully defined.",
      "Extruded the base rails, top plate and end blocks as one body, then cut the Ø45 mm through hole.",
      "Checked the bounding box and volume against the drawing."
    ],
    specs: [
      ["Envelope", "155 × 30 × 116 mm"],
      ["Bore", "Ø45 mm through"],
      ["Volume", "295,295.69 mm³"]
    ],
    images: [
      { src: "assets/img/fixture-1.webp", alt: "Isometric view of the rail fixture block with a round hole through the top plate" }
    ]
  }
];
