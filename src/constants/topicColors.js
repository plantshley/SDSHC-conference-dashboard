// Shared topic color mapping across all visualizations.
// Ordered by overall topic popularity (most-mentioned first) so the Topic
// Popularity bar chart reads as a smooth purple -> cyan gradient top to bottom.
export const TOPIC_COLORS = {
  'Livestock Integration & Grazing': '#8B5CF6',  // Purple
  'Cover Crops': '#9A5AE0',                       // Purple-violet
  'Soil Biology & Microbiology': '#A857CF',       // Violet
  'Economics & Financial': '#B857C0',             // Orchid
  'Other Topics': '#C656B0',                      // Magenta
  'Nutrient Management': '#D65AA0',               // Magenta-pink
  'Regenerative & Organic Ag': '#E15D8E',         // Pink
  'Soil Challenges': '#EC627A',                   // Rose
  'Gardening & Urban Ag': '#F26E6C',              // Coral
  'No-Till & Reduced Tillage': '#F47C5E',         // Salmon
  'Soil Testing & Monitoring': '#BFC656',         // Yellow-green
  'Health Connections': '#E7A448',                // Amber
  'Diverse Cropping Systems': '#D6B84E',          // Gold
  'Compost & Amendments':   '#F08E4C',            // Orange
  'Producer Case Studies & Stories': '#A2CD62',   // Lime
  'Water Management': '#83CD76',                  // Green
  'Carbon & Climate': '#64C892',                  // Emerald
  'Beginning & New to Soil Health': '#4FB0BE',    // Cyan
  'Wildlife & Habitat':  '#52BEAA'                // Teal
}

// Fallback colors matching International Reach pie chart exactly
export const FALLBACK_COLORS = [
  '#87CEEB',  // Sky blue
  '#6A5ACD',  // Slate blue
  '#9370DB',  // Medium purple
  '#BA55D3',  // Medium orchid
  '#DA70D6',  // Orchid
  '#EE82EE',  // Violet
  '#FF69B4',  // Hot pink
  '#FF1493',  // Deep pink
  '#FF6347',  // Tomato
  '#FA8072',  // Salmon
  '#FFB347',  // Orange
  '#F0E68C',  // Khaki
  '#9ACD32',  // Yellow green
  '#90EE90',  // Light green
  '#00FA9A',  // Medium spring green
  '#66CDAA',  // Medium aquamarine
  '#5F9EA0'   // Cadet blue
]

// Helper function to darken a hex color
export const darkenColor = (hex, percent = 30) => {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, Math.floor((num >> 16) * (1 - percent / 100)))
  const g = Math.max(0, Math.floor(((num >> 8) & 0x00FF) * (1 - percent / 100)))
  const b = Math.max(0, Math.floor((num & 0x0000FF) * (1 - percent / 100)))
  return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`
}

// Get color for a topic
export const getTopicColor = (topic, index = 0) => {
  return TOPIC_COLORS[topic] || FALLBACK_COLORS[index % FALLBACK_COLORS.length]
}
