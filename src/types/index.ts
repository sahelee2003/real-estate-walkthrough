export interface StageInfo {
  id: number;
  stageNumber: string;
  headline: string;
  subline: string;
  description: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  fov: number;
}

export interface Waypoint {
  id: number;
  index: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  area: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  fov: number;
  description: string;
  dimensions: string;
  materials: string[];
}

export const STAGES: StageInfo[] = [
  {
    id: 0,
    stageNumber: "01",
    headline: "DRAWN TO BECOME REAL.",
    subline: "01 / CONCEPTUAL BLUEPRINT & GEOMETRIC GRID",
    description: "The pure planar concept starts as precision orthographic lines calibrated on a 1.2m modular matrix.",
    cameraPos: [0.1, 20, 0.1],
    cameraTarget: [0, 0, 0],
    fov: 38,
  },
  {
    id: 1,
    stageNumber: "02",
    headline: "FORM TAKES SHAPE.",
    subline: "02 / MONOLITHIC CONCRETE & MASS TIMBER STRUCTURE",
    description: "Verticality emerges from the plan. Slender concrete pilotis and cantilevered ground and intermediate floor plates.",
    cameraPos: [14, 12, 14],
    cameraTarget: [0, 2.5, 0],
    fov: 38,
  },
  {
    id: 2,
    stageNumber: "03",
    headline: "FORM MEETS MATERIAL.",
    subline: "03 / TACTILE FACADE, CEDAR LOUVERS & CURTAIN GLASS",
    description: "The thermal envelope locks in with cedar solar louvers, bronze mullions, and low-iron architectural glass.",
    cameraPos: [12, 6.5, 12],
    cameraTarget: [0, 3.0, 0],
    fov: 38,
  },
  {
    id: 3,
    stageNumber: "04",
    headline: "SPACE WITHIN FORM.",
    subline: "04 / LONGITUDINAL SECTION & TWO-STORY RESIDENCE PROGRAM",
    description: "The exterior facade pulls away in clean sectional cutaway, uncovering double-height living volumes and study.",
    cameraPos: [0.5, 3.8, 12.5],
    cameraTarget: [0, 3.2, 0],
    fov: 38,
  },
  {
    id: 4,
    stageNumber: "05",
    headline: "DESIGNED AROUND LIGHT.",
    subline: "05 / DIURNAL SOLAR CHOREOGRAPHY & SHADOW CASTING",
    description: "Calculated sun orientation channels golden daylight deep into the interior voids, tracing dynamic shadow lines.",
    cameraPos: [-9.5, 4.2, 11],
    cameraTarget: [-0.5, 2.8, 0],
    fov: 38,
  },
  {
    id: 5,
    stageNumber: "06",
    headline: "FROM LINE TO LIFE.",
    subline: "06 / FULL SITE INTEGRATION & INTERACTIVE EXPLORATION",
    description: "The completed villa rests on its solid limestone plinth with courtyard reflection pool, rockery gardens, and sculpted olive trees.",
    cameraPos: [17.4, 9.2, 20.0],
    cameraTarget: [0, 3.05, 0],
    fov: 38,
  },
];

export const WAYPOINTS: Waypoint[] = [
  {
    id: 0,
    index: "01",
    title: "Exterior & Front Garden",
    shortLabel: "01 EXTERIOR",
    subtitle: "Reflection Basin & Rockery Garden",
    area: "Outdoor Grounds — Front",
    cameraPos: [17.4, 9.2, 20.0],
    cameraTarget: [0.0, 3.05, 0.0],
    fov: 38,
    description: "Solid limestone plinth with dark slate reflecting pool, modern rockery with natural boulders, agaves, and lush architectural turf.",
    dimensions: "18.0m × 9.5m · 171 m²",
    materials: ["Chamfered Limestone Plinth", "Dark Slate Pool Basin", "Fair-Faced Concrete"],
  },
  {
    id: 1,
    index: "02",
    title: "Living Pavilion",
    shortLabel: "02 LIVING",
    subtitle: "Double-Height Lounge & Hearth",
    area: "Ground Level — West",
    cameraPos: [-2.6, 1.65, 2.2],
    cameraTarget: [-5.2, 1.4, 0.2],
    fov: 48,
    description: "Eye-level 1.65m interior view looking across the linen modular sectional, coffee table, and basalt fireplace toward courtyard.",
    dimensions: "8.5m × 7.5m · 64 m²",
    materials: ["Fair-Faced Concrete Slabs", "Belgian Raw Linen", "Honed Basalt Hearth"],
  },
  {
    id: 2,
    index: "03",
    title: "Kitchen & Dining",
    shortLabel: "03 KITCHEN",
    subtitle: "Monolithic Quartz Island & Smoked Oak",
    area: "Ground Level — East",
    cameraPos: [2.2, 1.65, 2.4],
    cameraTarget: [4.8, 1.5, -0.6],
    fov: 48,
    description: "Entertaining space centered around a 3.8m monolithic quartz island with suspended linear luminaire and oak table.",
    dimensions: "7.5m × 6.2m · 46.5 m²",
    materials: ["Honed Taj Mahal Quartzite", "Smoked Rift-Cut Oak", "Brushed Bronze"],
  },
  {
    id: 3,
    index: "04",
    title: "Architectural Staircase",
    shortLabel: "04 STAIRCASE",
    subtitle: "Floating Oak Treads & Double Steel Stringers",
    area: "Core Transition",
    cameraPos: [0.0, 1.65, 3.2],
    cameraTarget: [0.0, 2.4, -0.8],
    fov: 46,
    description: "Fourteen solid white-oak floating treads supported by dual matte-black steel stringers climbing through open lightwell void.",
    dimensions: "4.2m × 3.5m · 14.7 m²",
    materials: ["Swiss White Oak Treads", "Matte-Black Steel Stringers", "Frameless Glass Balustrade"],
  },
  {
    id: 4,
    index: "05",
    title: "Master Suite",
    shortLabel: "05 SUITE",
    subtitle: "Minimalist Retreat & Cedar Terrace",
    area: "First Floor — West",
    cameraPos: [-2.6, 5.35, 1.8],
    cameraTarget: [-4.8, 4.8, -0.6],
    fov: 48,
    description: "Low Japanese platform king bed with slatted oak acoustic wall, integrated ambient nightstand lamps, and cedar balcony.",
    dimensions: "7.8m × 6.5m · 50.7 m²",
    materials: ["Natural Cedar Louvers", "Oiled Danish Oak Flooring", "Acoustic Slats"],
  },
  {
    id: 5,
    index: "06",
    title: "Upper Study",
    shortLabel: "06 STUDY",
    subtitle: "Architectural Library & Study Chair",
    area: "First Floor — East",
    cameraPos: [2.4, 5.35, 1.8],
    cameraTarget: [4.6, 4.9, -1.0],
    fov: 48,
    description: "Refined reading salon featuring modular oak wall shelving, modernist lounge chair, slender floor lamp, and framed art.",
    dimensions: "7.5m × 6.0m · 45 m²",
    materials: ["Rift-Cut Oak Millwork", "Belgian Raw Linen", "Brushed Bronze Luminaire"],
  },
  {
    id: 6,
    index: "07",
    title: "Rear Rock Garden",
    shortLabel: "07 REAR GARDEN",
    subtitle: "Basalt Gravel, Lawn Insets & Mediterranean Cypresses",
    area: "Outdoor Grounds — Rear",
    cameraPos: [0.0, 4.6, -15.5],
    cameraTarget: [0.0, 2.2, -7.5],
    fov: 42,
    description: "Full-width rear yard sanctuary framed by monolithic boundary walls, floating stepping stones, agave rosettes, and tall Italian cypresses.",
    dimensions: "20.4m × 4.5m · 92 m²",
    materials: ["Dark Basalt Gravel Bed", "Architectural Turf Insets", "Italian Cypresses"],
  },
];

export interface ProjectSpecification {
  category: string;
  items: { label: string; value: string }[];
}

export const ARCHITECTURAL_SPECS: ProjectSpecification[] = [
  {
    category: "DIMENSIONS & SPATIAL PROGRAM",
    items: [
      { label: "Gross Built Area", value: "480 m² / 5,166 sq ft" },
      { label: "Site Footprint", value: "850 m² / 9,149 sq ft" },
      { label: "Living Volume Void", value: "6.40 m ceiling height" },
      { label: "Ground Floor Levels", value: "3.20 m clear height" },
      { label: "Upper Master Suite", value: "2.95 m clear height" },
      { label: "Reflecting Basin", value: "7.4m × 6.4m" },
    ],
  },
  {
    category: "PRIMARY MATERIAL MATRIX",
    items: [
      { label: "Structural Concrete", value: "Fair-faced CEM III/B with matte hydrophobing seal" },
      { label: "Exterior Solar Louvers", value: "Engineered 180mm Alpine Cedar brise-soleil" },
      { label: "Plinth Material", value: "Solid 0.6m chamfered limestone plinth" },
      { label: "Reflecting Pool Tiles", value: "Honed dark slate tile lining" },
      { label: "Interior Millwork", value: "Rift-cut European White Oak" },
    ],
  },
];
