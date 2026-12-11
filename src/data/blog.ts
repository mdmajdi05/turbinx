export interface BlogSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface BlogPostItem {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  referencedMpns: {
    label: string;
    productSlug?: string;
    categorySlug: string;
  }[];
  keyTakeaways: string[];
  sections: BlogSectionBlock[];
}

export const BLOG_CATEGORIES = [
  "All Articles",
  "Turbine Maintenance & Outages",
  "Automation & Controls",
  "Aeroderivative & MRO",
  "Procurement & QA",
  "Rotating Equipment",
  "Valves & Instrumentation",
] as const;

export const BLOG_POSTS: BlogPostItem[] = [
  {
    slug: "frame-6b-7ea-hot-gas-path-inspection-checklist",
    category: "Turbine Maintenance & Outages",
    title: "Hot Gas Path Inspection: Planning GE Frame 6B & 7EA Critical Spares",
    excerpt:
      "How maintenance planners structure part-number verification, fasteners, ignition leads, and hot-gas hardware before scheduled combustion and turbine turnarounds.",
    publishedAt: "November 18, 2026",
    readTime: "6 min read",
    author: "TurbinX Turbine Engineering Desk",
    authorRole: "Power Generation & Outage Advisory",
    image: "/images/division-turbine-parts.webp",
    imageAlt:
      "Precision gas turbine blades, nozzles, and hot-gas components inspected on a stainless steel table",
    featured: true,
    referencedMpns: [
      { label: "GE G61B06", productSlug: "ge-g61b06", categorySlug: "turbine-parts" },
      { label: "GE LIST-1", productSlug: "ge-list-1", categorySlug: "turbine-parts" },
      { label: "114A7073P006", productSlug: "ge-114a7073p006", categorySlug: "turbine-parts" },
      { label: "354A1513P131", productSlug: "ge-354a1513p131", categorySlug: "turbine-parts" },
    ],
    keyTakeaways: [
      "Always pair turbine frame and stage details with exact OEM drawing revisions before freezing the outage BOM.",
      "High-temperature locking hardware and spark plug leads are frequent bottleneck consumables during teardown.",
      "Early RFQ submission across both New OEM and qualified aftermarket options prevents forced outage extensions.",
    ],
    sections: [
      {
        heading: "Why Does Frame & Drawing Revision Alignment Matter in HGPI Planning?",
        paragraphs: [
          "During a Hot Gas Path Inspection (HGPI) on heavy-duty GE Frame 6B or Frame 7EA gas turbines, disassembly windows are measured in days. Discovering a mismatched transition seal, shroud segment, or self-locking nut once the upper casing is lifted introduces immediate schedule risk.",
          "Before submitting a bill of materials to purchasing, site reliability engineers should cross-check part numbers such as G61B06 or LIST-1 against current as-built unit drawings rather than relying solely on legacy maintenance logs.",
        ],
        bullets: [
          "Confirm turbine frame model, firing temperature rating, and stage number.",
          "Note superseded OEM part numbers or approved engineering field modifications.",
          "Separate mandatory replacement hardware (nuts, bolts, seals) from inspect-and-reuse capital components.",
        ],
      },
      {
        heading: "How Do You Prevent Small-Hardware Bottlenecks During Outages?",
        paragraphs: [
          "Major turbine stages receive most of the procurement spotlight, yet turnaround schedules are frequently delayed by high-nickel fasteners like 114A7073P006 self-locking nuts or combustor ignition assemblies such as 354A1513P131 spark plug leads.",
          "Consolidating capital parts alongside fasteners, gaskets, and electrical leads into a single verified export package reduces customs friction and ensures parts arrive together ahead of crane mobilization.",
        ],
        callout:
          "Tip: Submit both the primary OEM part number and your required outage delivery cutoff when requesting a TurbinX quote so available stock and lead times can be matched side by side.",
      },
    ],
  },
  {
    slug: "sourcing-obsolete-speedtronic-mark-vi-bently-nevada-3500",
    category: "Automation & Controls",
    title: "Sourcing Obsolete Speedtronic Mark V/VI & Bently Nevada 3500 Control Modules",
    excerpt:
      "Practical steps for securing traceable control cards, analog I/O modules, and vibration monitoring racks for legacy industrial turbine automation systems.",
    publishedAt: "November 10, 2026",
    readTime: "5 min read",
    author: "TurbinX Controls & Instrumentation Team",
    authorRole: "Automation & Vibration Systems",
    image: "/images/cat-automation-controls.webp",
    imageAlt:
      "Industrial turbine automation control cabinet with PLC racks and operator display",
    referencedMpns: [
      { label: "Bently Nevada 3500", productSlug: "bently-nevada-3500", categorySlug: "instrumentation" },
      { label: "ABB BRC410", productSlug: "abb-brc410", categorySlug: "automation-controls" },
      { label: "1746-FI04V", productSlug: "allen-bradley-1746-fi04v", categorySlug: "automation-controls" },
      { label: "IC670ALG621", productSlug: "ge-fanuc-ic670alg621", categorySlug: "automation-controls" },
    ],
    keyTakeaways: [
      "Legacy DCS and turbine protection racks require strict firmware/revision compatibility checks prior to installation.",
      "Pre-dispatch serial verification and visual inspection protect QA teams from counterfeit electronics.",
      "Holding verified overhauled spares in site crib inventory bridges multi-year PLC lifecycle transitions.",
    ],
    sections: [
      {
        heading: "How Can Plants Support End-of-Lifecycle Turbine Control Cabinets?",
        paragraphs: [
          "Power stations and petrochemical facilities routinely operate reliable turbines controlled by mature platforms including GE Speedtronic Mark V/VI, ABB Symphony Plus (BRC410 / 3BSE031151R1), GE Fanuc Field Control (IC670ALG621), and Allen-Bradley SLC 500 hardware (1746-FI04V).",
          "Because full DCS migrations require major capital shutdowns, keeping cold spares on-site for high-criticality I/O cards, power supplies, and Bently Nevada 3500 monitoring modules remains essential.",
        ],
      },
      {
        heading: "What Traceability Standards Apply to Electronic Control Spares?",
        paragraphs: [
          "Unlike mechanical castings, electronic boards are vulnerable to improper storage, ESD damage, and unverified refurbishment. Always confirm anti-static packaging, serial number matching, and clear condition disclosure (New OEM Surplus vs. Overhauled/Tested) before issuing a PO.",
        ],
        bullets: [
          "Verify hardware revision suffix and jumper/firmware configuration.",
          "Request pre-dispatch photography showing original OEM labels and board condition.",
          "Match Gutor UPS DC power spares (such as 0P0010) during panel maintenance.",
        ],
      },
    ],
  },
  {
    slug: "lm2500-aeroderivative-turbine-spares-mro-guide",
    category: "Aeroderivative & MRO",
    title: "LM2500 Aeroderivative Gas Turbine Spares: Avoiding Outage Delays",
    excerpt:
      "Key procurement checkpoints across aeroderivative engine assemblies, speed sensors, electro-hydraulic actuators, and MRO documentation.",
    publishedAt: "October 29, 2026",
    readTime: "5 min read",
    author: "TurbinX Aeroderivative Desk",
    authorRole: "Aviation & Marine MRO Support",
    image: "/images/division-aircraft-mro.webp",
    imageAlt:
      "Aeroderivative gas turbine rotor and compressor assembly inside an MRO inspection bay",
    referencedMpns: [
      { label: "GE LM2500", productSlug: "ge-lm2500", categorySlug: "turbine-parts" },
      { label: "P&W 02101SP001", productSlug: "pratt-whitney-02101sp001", categorySlug: "instrumentation" },
      { label: "Woodward B9904-041", productSlug: "woodward-b9904-041", categorySlug: "valves-actuators" },
    ],
    keyTakeaways: [
      "Aeroderivative packages combine core gas-generator parts with auxiliary fuel-control actuators and speed pickups.",
      "Coordinating GE, Pratt & Whitney, and Woodward hardware early eliminates staggered air-freight costs.",
    ],
    sections: [
      {
        heading: "Coordinating Gas Generator & Auxiliary Spares",
        paragraphs: [
          "LM2500 packages power offshore platforms, marine propulsion systems, and fast-start peaking power plants. Because of their compact modular design, swap-outs happen fast—putting intense pressure on MRO teams to have both core engine hardware and auxiliary controls staged simultaneously.",
          "Alongside core LM2500 references, inspections regularly require Pratt & Whitney speed sensors (such as 02101SP001), AI-Tek magnetic pickups, and Woodward EG10P electro-hydraulic actuators (B9904-041 / L9904-041).",
        ],
      },
      {
        heading: "Packaging & Priority Air Dispatch",
        paragraphs: [
          "High-precision sensors and actuators require cushioned, moisture-barrier crating for international air freight. Confirming HS classification and export declarations during the quotation phase avoids customs holds at destination airports.",
        ],
      },
    ],
  },
  {
    slug: "verifying-oem-vs-aftermarket-traceability-industrial-procurement",
    category: "Procurement & QA",
    title: "New OEM, Qualified Aftermarket & Overhauled Parts: Documentation Checklist",
    excerpt:
      "A clear commercial and technical guide to evaluating condition grades, Certificates of Conformity, and pre-dispatch inspection deliverables.",
    publishedAt: "October 16, 2026",
    readTime: "4 min read",
    author: "TurbinX Quality & Export Desk",
    authorRole: "Compliance & Traceability",
    image: "/images/sourcing-turbine-rotor.webp",
    imageAlt:
      "Multi-stage turbine rotor balanced on an industrial maintenance cradle",
    referencedMpns: [
      { label: "Siemens 1.105.30179.11.000", productSlug: "siemens-1-105-30179-11-000", categorySlug: "turbine-parts" },
      { label: "GE C6434D0Z5", productSlug: "ge-c6434d0z5", categorySlug: "turbine-parts" },
    ],
    keyTakeaways: [
      "Quote-first sourcing ensures condition status (New OEM, Qualified Aftermarket, Overhauled) is explicitly agreed in writing.",
      "Audit-ready export files combine packing lists, condition reports, and Certificates of Conformity.",
    ],
    sections: [
      {
        heading: "Why Does Condition Transparency Matter When Sourcing Turbine Spares?",
        paragraphs: [
          "Automated e-commerce checkouts fail industrial maintenance teams because two parts sharing the same OEM number can vary drastically in condition, certification scope, and lead time.",
          "At TurbinX, every quote specifies whether the quoted hardware is New OEM, Qualified Aftermarket, or Overhauled/Refurbished—empowering reliability engineers to choose the exact risk and budget balance required for their asset.",
        ],
        bullets: [
          "Standardized condition disclosure on every line item.",
          "Pre-shipment visual verification against OEM part stamps.",
          "Commercial invoice, packing manifest, and CoC scope clarified upfront.",
        ],
      },
    ],
  },
  {
    slug: "centrifugal-compressor-gearbox-bearing-reliability-flender-atlas-copco",
    category: "Rotating Equipment",
    title: "Compressor & Gearbox Overhauls: Managing Lead Times on Flender & Atlas Copco Hardware",
    excerpt:
      "Planning gearboxes, bearings, coupling spares, and dosing pump replacements to minimize unplanned downtime on process trains.",
    publishedAt: "October 04, 2026",
    readTime: "5 min read",
    author: "TurbinX Rotating Equipment Group",
    authorRole: "Compressors, Pumps & Drives",
    image: "/images/cat-mechanical-transmission.webp",
    imageAlt:
      "Precision mechanical gears, bearings, and transmission shaft assemblies",
    referencedMpns: [
      { label: "Flender AA51DA", productSlug: "flender-aa51da", categorySlug: "mechanical-transmission-bearings" },
      { label: "Atlas Copco 1616543900", productSlug: "atlas-copco-1616543900", categorySlug: "compressor-parts" },
      { label: "Milton Roy GM0120PQ1MNN", productSlug: "milton-roy-gm0120pq1mnn", categorySlug: "compressor-parts" },
    ],
    keyTakeaways: [
      "Bearings, seals, and filter kits should be staged alongside heavy gearbox or compressor assemblies.",
      "Nameplate serial numbers help verify exact gear ratios and seal materials on older rotating units.",
    ],
    sections: [
      {
        heading: "Preventing Cascade Failures in Rotating Trains",
        paragraphs: [
          "High-speed accessory gearboxes from Flender (such as AA51DA and 75A098-3), instrument-air compressors from Atlas Copco (1616543900 / 1901000056), and metering pumps from Milton Roy or ITT Goulds run continuously under heavy thermal and radial loads.",
          "Pairing routine filter and seal replenishment with pre-verified bearing spares keeps vibration levels within ISO envelopes and protects downstream turbines from lubrication starvation.",
        ],
      },
    ],
  },
  {
    slug: "precision-valves-tube-fittings-instrumentation-power-plants",
    category: "Valves & Instrumentation",
    title: "Specifying High-Pressure Valves, Transmitters & Swagelok Fittings for Combined-Cycle Plants",
    excerpt:
      "Best practices for matching process pressure transmitters, pneumatic positioners, and stainless steel tube fittings during plant maintenance.",
    publishedAt: "September 22, 2026",
    readTime: "4 min read",
    author: "TurbinX Instrumentation & Flow Desk",
    authorRole: "Valves, Gauges & Tube Fittings",
    image: "/images/cat-valves-actuators.webp",
    imageAlt:
      "Industrial pneumatic actuator and blue flanged process control valve",
    referencedMpns: [
      { label: "Swagelok SS-6NBS6-G", productSlug: "swagelok-ss-6nbs6-g", categorySlug: "valves-actuators" },
      { label: "Rosemount 305136", productSlug: "rosemount-305136", categorySlug: "instrumentation" },
      { label: "Leslie 91600627P026", productSlug: "leslie-91600627p026", categorySlug: "valves-actuators" },
    ],
    keyTakeaways: [
      "Match alloy grade (316SS, high-nickel) and thread/compression standard on instrumentation tubing lines.",
      "Verify transmitter calibration range and valve positioner feedback signals prior to turnaround swap-outs.",
    ],
    sections: [
      {
        heading: "Flow-Control & Sensing Integrity Under Thermal Cycling",
        paragraphs: [
          "Steam headers, fuel gas skids, and lube-oil manifolds rely on leak-tight Swagelok tube fittings (SS-6NBS6-G, SS-400-1-6), Rosemount transmitters (305136), ABB valve positioners, and Leslie Controls steam regulators.",
          "Sourcing calibrated instrumentation alongside verified valve rebuild kits under one RFQ streamlines turnaround commissioning and reduces field rework.",
        ],
      },
    ],
  },
];
