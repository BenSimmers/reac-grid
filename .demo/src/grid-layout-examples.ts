export const gridLayoutExamples: string[] = [
  // Equal Columns
  'repeat(2, 1fr)', // Two equal-width columns
  'repeat(3, 1fr)', // Three equal-width columns
  'repeat(4, 1fr)', // Four equal-width columns
  '1fr 1fr 1fr',    // Same as repeat(3, 1fr)

  // Fixed and Fluid Columns
  '200px 1fr',        // Fixed-width sidebar (200px) and a flexible main content area
  '1fr 300px',        // Flexible main content area and a fixed-width sidebar on the right
  '25% 1fr',          // Sidebar taking 25% of the width and a main content area taking the rest
  '150px 1fr 150px',  // Central fluid column with fixed-width sidebars on both sides

  // Ratio-Based Columns
  '2fr 1fr',          // First column is twice as wide as the second (e.g., 66.66% and 33.33%)
  '1fr 2fr 1fr',      // Central column that's twice as wide as the two side columns
  '3fr 1fr 1fr',      // First column is three times as wide as the other two

  // Percentage-Based
  '60% 40%',          // A 60/40 split
  '25% 50% 25%',      // Three columns with the middle one being the largest

  // Minmax for Responsive Columns
  'repeat(auto-fit, minmax(250px, 1fr))', // As many columns as can fit, each at least 250px
  'repeat(auto-fill, minmax(200px, 1fr))', // Similar to auto-fit, but can create empty tracks

  // Content-Sized Columns
  'auto 1fr auto',    // Columns size to their content on the sides, flexible middle
  'min-content 1fr max-content', // Uses intrinsic sizing keywords
];

// You could also structure them with labels if needed for a UI:
export const labeledGridLayoutExamples: Array<{ label: string; value: string }> = [
  { label: 'Two Equal Columns', value: 'repeat(2, 1fr)' },
  { label: 'Three Equal Columns', value: 'repeat(3, 1fr)' },
  { label: 'Four Equal Columns', value: 'repeat(4, 1fr)' },
  { label: 'Sidebar Left (200px)', value: '200px 1fr' },
  { label: 'Sidebar Right (300px)', value: '1fr 300px' },
  { label: 'Sidebar Left (25%)', value: '25% 1fr' },
  { label: 'Two Sidebars (150px each)', value: '150px 1fr 150px' },
  { label: 'Ratio 2:1', value: '2fr 1fr' },
  { label: 'Ratio 1:2:1', value: '1fr 2fr 1fr' },
  { label: 'Split 60/40', value: '60% 40%' },
  { label: 'Responsive (min 250px)', value: 'repeat(auto-fit, minmax(250px, 1fr))' },
];
