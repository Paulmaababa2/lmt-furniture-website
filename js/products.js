/* LMT Furniture catalogue. Photographs: LMT workshop, Janakpuri, New Delhi. */
const CATEGORIES = [
  { id: 'executive', name: 'Executive Chairs', note: 'High-back leatherette seating for directors, cabins and boardrooms.' },
  { id: 'ergonomic', name: 'Mesh & Ergonomic', note: 'Breathable mesh task seating for long working hours.' },
  { id: 'meeting', name: 'Meeting & Visitor', note: 'Mid-back chairs for conference rooms, cabins and receptions.' },
  { id: 'lounge', name: 'Lounge & Café', note: 'Tub chairs, armchairs and accent seating for hotels and cafés.' },
  { id: 'sofa', name: 'Office & Reception Sofas', note: 'Two and three-seater sofas for waiting areas and lounges.' },
  { id: 'new', name: 'New Designs', note: 'New styles we can make to order. Workshop photos of these pieces will be added soon.' }
];

const PRODUCTS = [
  { n: 6,  cat: 'executive', name: 'Royal Blue High-Back', finish: 'Navy leatherette, chrome arms, padded headrest' },
  { n: 9,  cat: 'executive', name: 'Ivory Shell Executive', finish: 'Cream leatherette, black back shell, aluminium base' },
  { n: 15, cat: 'executive', name: 'Tufted Cream Director', finish: 'Quilted cream leatherette, padded arms, chrome base' },
  { n: 19, cat: 'executive', name: 'Ivory Contour High-Back', finish: 'Cream leatherette, wraparound arms, polished base' },
  { n: 20, cat: 'executive', name: 'Tan Panel Executive', finish: 'Burnt orange leatherette, grey frame, chrome base' },
  { n: 21, cat: 'executive', name: 'Rosewood Classic', finish: 'Dusky rose leatherette, chrome arms, panel stitching' },
  { n: 22, cat: 'executive', name: 'Tan & Grey Wing-Back', finish: 'Orange leatherette, grey side panels, chrome base' },
  { n: 23, cat: 'executive', name: 'Pearl Grey Executive', finish: 'Light grey leatherette, slim arms, aluminium base' },
  { n: 24, cat: 'executive', name: 'Cream Tall-Back', finish: 'Cream leatherette, contrast black back, aluminium base' },
  { n: 25, cat: 'executive', name: 'Emerald Contour', finish: 'Bottle green leatherette, integrated headrest' },
  { n: 26, cat: 'executive', name: 'Black Ribbed Executive', finish: 'Black ribbed leatherette, chrome arms and base' },
  { n: 27, cat: 'executive', name: 'Green Ribbed Executive', finish: 'Forest green ribbed leatherette, chrome frame' },
  { n: 30, cat: 'executive', name: 'Cognac Boardroom Set', finish: 'Cognac leatherette, supplied as a matched set' },
  { n: 33, cat: 'executive', name: 'Mocha Cushioned Recliner', finish: 'Brown leatherette, stacked cushion back' },
  { n: 39, cat: 'executive', name: 'Taupe Cushion-Back', finish: 'Beige leatherette, padded arms, chrome base' },
  { n: 40, cat: 'executive', name: 'Walnut Brown Executive', finish: 'Brown leatherette, padded arms, chrome base' },
  { n: 43, cat: 'executive', name: 'Classic Black Mid-High', finish: 'Black leatherette, looped arms, nylon base' },
  { n: 44, cat: 'executive', name: 'Teal Heritage', finish: 'Teal leatherette, chrome arms, padded seat' },
  { n: 45, cat: 'executive', name: 'Vintage Teal High-Back', finish: 'Distressed teal leatherette, chrome base' },
  { n: 46, cat: 'executive', name: 'Stone Grey Director', finish: 'Grey leatherette, chrome arms and base' },
  { n: 47, cat: 'executive', name: 'Aubergine Tufted', finish: 'Deep plum quilted leatherette, chrome arms' },

  { n: 1,  cat: 'ergonomic', name: 'Black Mesh Task Chair', finish: 'Black mesh back, fabric seat, lumbar support' },
  { n: 10, cat: 'ergonomic', name: 'Grey Mesh with Headrest', finish: 'Light grey mesh, headrest, flip arms' },
  { n: 11, cat: 'ergonomic', name: 'Black Mesh Heavy-Duty', finish: 'Black mesh, adjustable arms, nylon base' },
  { n: 13, cat: 'ergonomic', name: 'Black Mesh Workstation', finish: 'Black mesh back, moulded seat, fixed arms' },
  { n: 28, cat: 'ergonomic', name: 'Mesh Mid-Back, Chrome', finish: 'Black mesh, chrome base, contoured arms' },
  { n: 35, cat: 'ergonomic', name: 'Grey Mesh Operator', finish: 'Grey mesh back, chrome base, loop arms' },
  { n: 41, cat: 'ergonomic', name: 'Black Mesh Staff Chair', finish: 'Black mesh, padded seat, fixed arms' },
  { n: 42, cat: 'ergonomic', name: 'Grey Mesh Full-Back', finish: 'Grey mesh with headrest, adjustable arms' },
  { n: 5,  cat: 'ergonomic', name: 'Studio Stool with Backrest', finish: 'Black cushion seat, backrest, chrome base' },

  { n: 7,  cat: 'meeting', name: 'Sky Blue Shell Chair', finish: 'Powder blue upholstery, swivel chrome base' },
  { n: 8,  cat: 'meeting', name: 'Ivory Visitor Chair', finish: 'Cream leatherette, low arms, swivel base' },
  { n: 12, cat: 'meeting', name: 'White & Blue Conference', finish: 'White shell, blue seat, polished base' },
  { n: 17, cat: 'meeting', name: 'Ivory Lumbar Conference', finish: 'Cream leatherette, lumbar cushion, swivel base' },
  { n: 34, cat: 'meeting', name: 'Beige Ribbed Mid-Back', finish: 'Beige padded ribs, chrome arms and base' },

  { n: 3,  cat: 'lounge', name: 'Lime Café Chair', finish: 'Lime leatherette shell, black legs, brass caps' },
  { n: 14, cat: 'lounge', name: 'Grey Tub Chair', finish: 'Grey velvet-touch fabric, timber legs' },
  { n: 16, cat: 'lounge', name: 'Tan Stitched Café Chair', finish: 'Tan leatherette, black metal legs' },
  { n: 18, cat: 'lounge', name: 'Dove Grey Lounge Chair', finish: 'Grey suede-touch fabric, timber legs' },
  { n: 31, cat: 'lounge', name: 'Cream Hotel Armchair', finish: 'Cream leatherette, slim metal legs' },
  { n: 36, cat: 'lounge', name: 'Ivory & Tan Club Chair', finish: 'Ivory frame, tan leatherette seat and back' },
  { n: 37, cat: 'lounge', name: 'Red & Grey Club Chair', finish: 'Grey frame, red leatherette seat and back' },

  { n: 2,  cat: 'sofa', name: 'Charcoal Tufted Sofa', finish: 'Charcoal leatherette, button back, metal legs' },
  { n: 4,  cat: 'sofa', name: 'Black Chesterfield Two-Seater', finish: 'Black leatherette, deep buttoning, chrome legs' },
  { n: 29, cat: 'sofa', name: 'Tan Reception Sofa', finish: 'Orange-tan leatherette, chrome side frame' },
  { n: 32, cat: 'sofa', name: 'Blush Three-Seater', finish: 'Dusty pink fabric, loose cushion back' }
];

PRODUCTS.forEach(p => {
  if (p.sample) return;
  p.id = 'LMT-' + String(p.n).padStart(2, '0');
  p.img = 'img/products/chair-' + String(p.n).padStart(2, '0') + '.webp?v=23';
  p.thumb = 'img/products/chair-' + String(p.n).padStart(2, '0') + '-sm.webp?v=23';
});

/* New designs: representative photos (Unsplash licence) until workshop photos are uploaded. Replace img/thumb and delete sample:true. */
PRODUCTS.push(
  { id: 'LMT-N01', cat: 'new', name: "Swivel Lounge Chair", finish: "Grey fabric shell, oak cross base, swivel", img: 'img/new/new-00.webp', thumb: 'img/new/new-00-sm.webp', sample: true, credit: "https://unsplash.com/photos/brown-wooden-framed-gray-padded-chair-NLlWwR4d3qU" },
  { id: 'LMT-N02', cat: 'new', name: "Tufted Ivory Accent Chair", finish: "Ivory button-tufted upholstery, white legs", img: 'img/new/new-05.webp', thumb: 'img/new/new-05-sm.webp', sample: true, credit: "https://unsplash.com/photos/tufted-white-leather-sofa-chair-1P6AnKDw6S8" },
  { id: 'LMT-N03', cat: 'new', name: "Powder Blue Armchair", finish: "Powder blue fabric, slim tapered legs", img: 'img/new/new-06.webp', thumb: 'img/new/new-06-sm.webp', sample: true, credit: "https://unsplash.com/photos/a-blue-chair-and-a-yellow-lamp-in-a-white-room-hE0nmTffKtM" },
  { id: 'LMT-N04', cat: 'new', name: "Grey Wing Dining Chair", finish: "Grey fabric wing back, natural wood legs", img: 'img/new/new-08.webp', thumb: 'img/new/new-08-sm.webp', sample: true, credit: "https://unsplash.com/photos/gray-and-white-padded-chair-kvmdsTrGOBM" },
  { id: 'LMT-N05', cat: 'new', name: "Black Moulded Caf\u00e9 Chair", finish: "Black moulded seat, beech wood legs", img: 'img/new/new-12.webp', thumb: 'img/new/new-12-sm.webp', sample: true, credit: "https://unsplash.com/photos/black-chair-with-wooden-legs-ljRiZl00n18" },
  { id: 'LMT-N06', cat: 'new', name: "Mustard Lounge Armchair", finish: "Mustard fabric, wooden frame, cushioned seat", img: 'img/new/new-13.webp', thumb: 'img/new/new-13-sm.webp', sample: true, credit: "https://unsplash.com/photos/brown-wooden-framed-yellow-padded-chair-_HqHX3LBN18" },
  { id: 'LMT-N07', cat: 'new', name: "Natural Wood Bar Stool", finish: "Natural wood, footrest rail, counter height", img: 'img/new/new-15.webp', thumb: 'img/new/new-15-sm.webp', sample: true, credit: "https://unsplash.com/photos/beige-wooden-bar-stool-4kTbAMRAHtQ" },
  { id: 'LMT-N08', cat: 'new', name: "Tan Leather Task Chair", finish: "Tan stitched leather, five-star castor base", img: 'img/new/new-16.webp', thumb: 'img/new/new-16-sm.webp', sample: true, credit: "https://unsplash.com/photos/brown-and-black-rolling-chair-beside-green-plant-Pvse_0mSm6Y" },
  { id: 'LMT-N09', cat: 'new', name: "Blush Button-Back Chair", finish: "Blush pink button back, dark legs", img: 'img/new/new-19.webp', thumb: 'img/new/new-19-sm.webp', sample: true, credit: "https://unsplash.com/photos/white-padded-armchair-with-black-wooden-frame-1JJJIHh7-Mk" },
  { id: 'LMT-N10', cat: 'new', name: "Director's Chair", finish: "Black canvas, folding wood frame", img: 'img/new/new-28.webp', thumb: 'img/new/new-28-sm.webp', sample: true, credit: "https://unsplash.com/photos/a-black-directors-chair-on-a-white-background-lmpwNdCEIVI" },
  { id: 'LMT-N11', cat: 'new', name: "White Mesh Ergonomic", finish: "White frame, grey mesh, adjustable headrest", img: 'img/new/new-29.webp', thumb: 'img/new/new-29-sm.webp', sample: true, credit: "https://unsplash.com/photos/an-office-chair-sitting-on-top-of-a-wooden-desk-TIOGOV5ZQzA" },
  { id: 'LMT-N12', cat: 'new', name: "Yellow Mesh Task Chair", finish: "Yellow seat, black mesh back, lumbar support", img: 'img/new/new-33.webp', thumb: 'img/new/new-33-sm.webp', sample: true, credit: "https://unsplash.com/photos/modern-office-chair-with-yellow-seat-and-mesh-back-144LTaRYmo8" },
  { id: 'LMT-N13', cat: 'new', name: "Black Swivel Lounge", finish: "Black upholstered shell, swivel star base", img: 'img/new/new-35.webp', thumb: 'img/new/new-35-sm.webp', sample: true, credit: "https://unsplash.com/photos/modern-armchair-and-plant-by-a-large-window-4pWMzaiw4ek" },
  { id: 'LMT-N14', cat: 'new', name: "Heritage Brown Armchair", finish: "Brown leather, carved wood arms", img: 'img/new/new-38.webp', thumb: 'img/new/new-38-sm.webp', sample: true, credit: "https://unsplash.com/photos/brown-leather-armchair-beside-pink-roses-nZnVdtlJvbw" },
  { id: 'LMT-N15', cat: 'new', name: "Mustard Wing-Back", finish: "Mustard velvet wing back, wooden legs", img: 'img/new/new-41.webp', thumb: 'img/new/new-41-sm.webp', sample: true, credit: "https://unsplash.com/photos/a-yellow-chair-with-a-pillow-on-top-of-it-HUnrPHgMHsA" },
  { id: 'LMT-N16', cat: 'new', name: "Cantilever Relax Chair", finish: "Black cushion, bent-wood cantilever frame", img: 'img/new/new-45.webp', thumb: 'img/new/new-45-sm.webp', sample: true, credit: "https://unsplash.com/photos/black-padded-brown-wooden-armchair-phXwnWWz-BM" },
  { id: 'LMT-N17', cat: 'new', name: "Red Caf\u00e9 Armchair", finish: "Red fabric shell, black metal legs", img: 'img/new/new-47.webp', thumb: 'img/new/new-47-sm.webp', sample: true, credit: "https://unsplash.com/photos/red-and-black-chair-beside-green-wall-kyB2m75M6-M" },
  { id: 'LMT-N18', cat: 'new', name: "Black Bar Stool", finish: "Black moulded seat, wood and metal legs", img: 'img/new/new-04.webp', thumb: 'img/new/new-04-sm.webp', sample: true, credit: "https://unsplash.com/photos/black-chair-on-white-snow-3neSwyntbQ8" },
  { id: 'LMT-N19', cat: 'new', name: "Round Snug Chair", finish: "Round padded tub, loose back cushions", img: 'img/new/new-17.webp', thumb: 'img/new/new-17-sm.webp', sample: true, credit: "https://unsplash.com/photos/a-round-upholstered-armchair-with-pillows-bdRQqJWoAug" },
  { id: 'LMT-N20', cat: 'new', name: "Grey Club Armchair", finish: "Grey fabric, deep seat, wooden legs", img: 'img/new/new-46.webp', thumb: 'img/new/new-46-sm.webp', sample: true, credit: "https://unsplash.com/photos/a-gray-armchair-with-a-cream-blanket-draped-over-it-Onyw32UMHKg" }
);
