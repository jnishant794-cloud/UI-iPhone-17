export const FLOATING_KEYWORDS = [
  "Titanium",
  "AI Powered",
  "Infinite Display",
  "A19 Fusion",
  "ProMotion XDR",
  "Designed for Tomorrow",
] as const;

export const SPECS = [
  {
    title: "A19 Fusion Chip",
    value: 40,
    suffix: "%",
    label: "faster neural engine",
    icon: "chip",
  },
  {
    title: "2TB Storage",
    value: 2,
    suffix: "TB",
    label: "ultra capacity",
    icon: "storage",
  },
  {
    title: "48MP AI Camera",
    value: 48,
    suffix: "MP",
    label: "computational photography",
    icon: "camera",
  },
  {
    title: "8K Cinematic",
    value: 8,
    suffix: "K",
    label: "pro video recording",
    icon: "video",
  },
  {
    title: "6000mAh Battery",
    value: 6000,
    suffix: "mAh",
    label: "all-day endurance",
    icon: "battery",
  },
  {
    title: "Satellite Link",
    value: 100,
    suffix: "%",
    label: "global coverage",
    icon: "satellite",
  },
  {
    title: "AI Assistant",
    value: 24,
    suffix: "/7",
    label: "always aware",
    icon: "ai",
  },
  {
    title: "240Hz ProMotion",
    value: 240,
    suffix: "Hz",
    label: "fluid display",
    icon: "display",
  },
] as const;

export const DEVICE_FEATURES = [
  {
    id: "titanium",
    title: "Titanium Body",
    description: "Aerospace-grade titanium with brushed finish",
    position: "left" as const,
  },
  {
    id: "camera",
    title: "Pro Camera Array",
    description: "48MP triple-lens with periscope telephoto",
    position: "right" as const,
  },
  {
    id: "display",
    title: "Edge-to-Edge Display",
    description: "1.2mm bezels with Ceramic Shield 3",
    position: "left" as const,
  },
  {
    id: "island",
    title: "Dynamic Island Pro",
    description: "Expanded interactive zone with live activities",
    position: "right" as const,
  },
] as const;

export const AI_LINES = [
  "Understands Before You Ask",
  "Intelligence Reimagined",
  "AI That Feels Human",
] as const;

export const CAMERA_MODES = [
  { title: "Night Photography", desc: "Computational low-light mastery" },
  { title: "8K Video", desc: "Cinema-grade recording" },
  { title: "AI Portrait", desc: "Studio depth in every frame" },
  { title: "Action Capture", desc: "120fps burst precision" },
  { title: "Ultra Stabilization", desc: "Gimbal-free smoothness" },
] as const;

export const PERFORMANCE_STATS = [
  { label: "Faster Rendering", value: "3.2×" },
  { label: "Zero Lag", value: "<1ms" },
  { label: "AI Processing", value: "40 TOPS" },
  { label: "Console Gaming", value: "120 FPS" },
] as const;

export const FOOTER_LINKS = {
  product: ["Features", "Specs", "Camera", "AI", "Pricing"],
  company: ["About", "Careers", "Press", "Contact"],
  legal: ["Privacy", "Terms", "Cookies"],
} as const;
