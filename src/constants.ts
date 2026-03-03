import { Type } from "lucide-react";

export interface FrequencyVariation {
  id: string;
  name: string;
  duration: string;
  type: 'quick' | 'deep' | 'sleep' | 'pure' | 'binaural' | 'nature';
  description: string;
}

export interface FrequencyNode {
  hz: number;
  name: string;
  chakra: string;
  color: string;
  description: string;
  variations: FrequencyVariation[];
}

export const VARIATION_TYPES = [
  { id: 'quick', name: '15 min Quick Reset' },
  { id: 'deep', name: '30 min Deep Tone' },
  { id: 'sleep', name: '3 Hour Sleep' },
  { id: 'pure', name: 'Pure Tone' },
  { id: 'binaural', name: 'Binaural Version' },
  { id: 'nature', name: 'Nature Versions' },
];

export const FREQUENCIES: FrequencyNode[] = [
  {
    hz: 396,
    name: "Liberation",
    chakra: "Root",
    color: "#EF4444", // Red
    description: "Turning grief into joy, liberating guilt and fear.",
    variations: [
      { id: "396-quick", name: "15 min Quick Reset", duration: "15:00", type: "quick", description: "A fast grounding session." },
      { id: "396-deep", name: "30 min Deep Tone", duration: "30:00", type: "deep", description: "Deep root resonance." },
      { id: "396-sleep", name: "3 Hour Sleep", duration: "3:00:00", type: "sleep", description: "Overnight fear release." },
      { id: "396-pure", name: "Pure Tone", duration: "∞", type: "pure", description: "Raw 396Hz sine wave." },
    ]
  },
  {
    hz: 417,
    name: "Facilitating Change",
    chakra: "Sacral",
    color: "#F97316", // Orange
    description: "Undoing situations and facilitating change.",
    variations: [
      { id: "417-quick", name: "15 min Quick Reset", duration: "15:00", type: "quick", description: "Quick emotional shift." },
      { id: "417-deep", name: "30 min Deep Tone", duration: "30:00", type: "deep", description: "Deep sacral healing." },
    ]
  },
  {
    hz: 528,
    name: "Transformation",
    chakra: "Solar Plexus",
    color: "#EAB308", // Yellow
    description: "Transformation and miracles (DNA repair).",
    variations: [
      { id: "528-quick", name: "15 min Quick Reset", duration: "15:00", type: "quick", description: "Cellular activation." },
      { id: "528-deep", name: "30 min Deep Tone", duration: "30:00", type: "deep", description: "Miracle frequency immersion." },
      { id: "528-nature-rain", name: "Rain Version", duration: "1:00:00", type: "nature", description: "528Hz with soft rainfall." },
    ]
  },
  {
    hz: 639,
    name: "Connecting",
    chakra: "Heart",
    color: "#10B981", // Green
    description: "Relationships and connecting with spiritual family.",
    variations: [
      { id: "639-deep", name: "30 min Deep Tone", duration: "30:00", type: "deep", description: "Heart opening resonance." },
    ]
  },
  {
    hz: 741,
    name: "Expression",
    chakra: "Throat",
    color: "#3B82F6", // Blue
    description: "Solving problems, expressions/solutions.",
    variations: [
      { id: "741-quick", name: "15 min Quick Reset", duration: "15:00", type: "quick", description: "Clarity and truth." },
    ]
  },
  {
    hz: 852,
    name: "Intuition",
    chakra: "Third Eye",
    color: "#6366F1", // Indigo
    description: "Returning to spiritual order.",
    variations: [
      { id: "852-deep", name: "30 min Deep Tone", duration: "30:00", type: "deep", description: "Intuitive awakening." },
    ]
  },
  {
    hz: 963,
    name: "Transcendence",
    chakra: "Crown",
    color: "#A855F7", // Violet
    description: "Spiritual connection, enlightenment.",
    variations: [
      { id: "963-pure", name: "Pure Tone", duration: "∞", type: "pure", description: "Divine connection." },
      { id: "963-sleep", name: "3 Hour Sleep", duration: "3:00:00", type: "sleep", description: "Astral travel frequency." },
    ]
  }
];
