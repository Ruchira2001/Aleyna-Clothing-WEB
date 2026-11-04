import imgCard1 from '../assets/5f2708abded80f0ceaf3faf5aa06391ac5f53ab0.png';
import imgCard2 from '../assets/c9d17948e21b1ef789e0e70f08cef14a5b5ad34c.png';
import imgCard3 from '../assets/d5173723af181338cd32456aa5ed6c9d81ca8177.png';
import imgCard4 from '../assets/dd6c58ce6fb4a54a25e77360ad88e78971b87fd7.png';
import imgCard5 from '../assets/adfd034fbf26ab4c252909694d39d359abd861fd.png';
import imgCard6 from '../assets/8dca9479a96155536a4d404053012d7145b8baf2.png';
import imgCard7 from '../assets/a456b251672cba4a315e8739ce7a6c65303b764b.png';
import imgCard8 from '../assets/b225eb4e59f8ea30bf0f314b7f77e992f1771f5b.png';
import imgCropBack from '../assets/black-satin-crop-back.png';
import imgCropFront from '../assets/black-satin-crop-front.png';

export const products = [
  {
    id: 'prod-1',
    code: 'AYN-10021/T',
    name: 'Long Sleeves Shirts',
    category: 'TOPS',
    price: 3150,
    formattedPrice: 'LKR 3,150',
    rating: 4.9,
    reviewsCount: 28,
    isBestseller: true,
    isNew: true,
    description: 'Crisp, contemporary silhouette tailored with a relaxed cut. Features classic mother-of-pearl buttons, a sharp collar, and premium breathable poplin fabric.',
    images: [
      imgCard1
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Sky Blue', hex: '#87ceeb' },
      { name: 'Crisp White', hex: '#ffffff' }
    ],
    details: {
      productCode: 'AYN-10021/T',
      material: '100% Cotton Poplin',
      weight: '160g',
      fit: 'Relaxed Tailored Fit',
      modelInfo: 'Our Model is 172 cm Tall and Wears size S'
    },
    care: 'Wash: Machine wash cold on gentle cycle. Warm iron or steam for a crisp finish.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days of delivery (must be unworn with tags). All Products are Quality Checked Before Dispatch.'
  },
  {
    id: 'prod-2',
    code: 'AYN-10022/D',
    name: 'Ruffle Detail Mini Dress',
    category: 'MINI DRESSES',
    price: 4750,
    formattedPrice: 'LKR 4,750',
    rating: 4.8,
    reviewsCount: 34,
    isBestseller: true,
    isNew: false,
    description: 'An effortless summer staple crafted with delicate tiered ruffles, adjustable slender straps, and a flattering sweetheart plunge neckline.',
    images: [
      imgCard2
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Noir Black', hex: '#111111' },
      { name: 'Champagne Cream', hex: '#f4efe6' }
    ],
    details: {
      productCode: 'AYN-10022/D',
      material: 'Lightweight Chiffon Blend with Silk Touch',
      weight: '190g',
      fit: 'A-Line Flared Silhouette',
      modelInfo: 'Our Model is 170 cm Tall and Wears size S'
    },
    care: 'Wash: Hand wash cold or gentle machine wash inside a garment bag. Line dry in shade.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days of delivery (must be unworn with tags). All Products are Quality Checked Before Dispatch.'
  },
  {
    id: 'prod-3',
    code: 'AYN-10023/T',
    name: 'Basic Fitted Tank Top',
    category: 'TOPS',
    price: 3300,
    formattedPrice: 'LKR 3,300',
    rating: 4.9,
    reviewsCount: 52,
    isBestseller: true,
    isNew: false,
    description: 'Sculpting high-neck ribbed knit tank designed to contour the body with superior stretch and shape retention. Ideal for layering or standalone minimalist styling.',
    images: [
      imgCard3
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Espresso Brown', hex: '#3d2b1f' },
      { name: 'Pure White', hex: '#ffffff' }
    ],
    details: {
      productCode: 'AYN-10023/T',
      material: '92% Ribbed Viscose, 8% Elastane',
      weight: '140g',
      fit: 'Bodycon Second-Skin Fit',
      modelInfo: 'Our Model is 172 cm Tall and Wears size S'
    },
    care: 'Wash: Machine wash cold. Do not tumble dry. Reshape while damp.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days of delivery (must be unworn with tags). All Products are Quality Checked Before Dispatch.'
  },
  {
    id: 'prod-4',
    code: 'AYN-10024/T',
    name: 'Front Crop Blouse',
    category: 'TOPS',
    price: 3150,
    formattedPrice: 'LKR 3,150',
    rating: 4.7,
    reviewsCount: 19,
    isBestseller: true,
    isNew: true,
    description: 'Sleek waistcoat-inspired cropped silhouette with tonal horn buttons, tailored front seams, and a v-neckline. Pairs seamlessly with high-waist pants or skirts.',
    images: [
      imgCard4
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Ivory White', hex: '#fdfbf7' },
      { name: 'Onyx Black', hex: '#0f0f0f' }
    ],
    details: {
      productCode: 'AYN-10024/T',
      material: '65% Rayon, 35% Linen Blend',
      weight: '180g',
      fit: 'Structured Cropped Fit',
      modelInfo: 'Our Model is 172 cm Tall and Wears size S'
    },
    care: 'Wash: Dry clean recommended or gentle hand wash in cold water.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days of delivery (must be unworn with tags). All Products are Quality Checked Before Dispatch.'
  },
  {
    id: 'prod-5',
    code: 'AYN-10027/S',
    name: 'Black Satin Mini Skirt',
    category: 'SKIRTS',
    price: 3700,
    formattedPrice: 'LKR 3,700',
    rating: 4.9,
    reviewsCount: 38,
    isBestseller: true,
    isNew: true,
    description: 'Chic high-waisted lustrous satin mini skirt cut with a subtle side slit for movement and elegance. Concealed side zipper closure.',
    images: [
      imgCard5
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Midnight Black', hex: '#0d0d0d' }
    ],
    details: {
      productCode: 'AYN-10027/S',
      material: '100% Silk-Touch Polyester Satin',
      weight: '160g',
      fit: 'High-Waist Tailored Mini Fit',
      modelInfo: 'Our Model is 170 cm Tall and Wears size S'
    },
    care: 'Wash: Hand wash cold or gentle cycle in mesh bag. Cool iron on reverse.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days of delivery (must be unworn with tags). All Products are Quality Checked Before Dispatch.'
  },
  {
    id: 'prod-6',
    code: 'AYN-10031/T',
    name: 'The Front Crop Blouse',
    category: 'TOPS',
    price: 4500,
    formattedPrice: 'LKR 4,500',
    rating: 4.8,
    reviewsCount: 24,
    isBestseller: true,
    isNew: true,
    description: 'Delicate textured cotton crop blouse with front eyelet lace-up ties, relaxed sleeves, and subtle cuff details. An essential pairing with coordinating bottoms.',
    images: [
      imgCard6
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Chalk White', hex: '#f7f7f7' }
    ],
    details: {
      productCode: 'AYN-10031/T',
      material: '100% Textured Cotton Slub',
      weight: '165g',
      fit: 'Boxy Cropped',
      modelInfo: 'Our Model is 170 cm Tall and Wears size S'
    },
    care: 'Wash: Hand wash cold. Line dry in shade.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days of delivery (must be unworn with tags). All Products are Quality Checked Before Dispatch.'
  },
  {
    id: 'prod-7',
    code: 'AYN-10029/D',
    name: 'Yellow Tie Up A-Line Dress',
    category: 'DRESSES',
    price: 5500,
    formattedPrice: 'LKR 5,500',
    rating: 5.0,
    reviewsCount: 46,
    isBestseller: true,
    isNew: true,
    description: 'Sun-drenched buttercup yellow maxi dress with gathered empire waist, tie-front detail, and flowing multi-tier skirt that moves with every stride.',
    images: [
      imgCard7
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Butter Yellow', hex: '#fff4a3' }
    ],
    details: {
      productCode: 'AYN-10029/D',
      material: '100% Breathable Cotton Voile',
      weight: '210g',
      fit: 'Relaxed Tiered Maxi',
      modelInfo: 'Our Model is 172 cm Tall and Wears size S'
    },
    care: 'Wash: Hand wash cold. Dry in shade. Warm iron if necessary.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days of delivery (must be unworn with tags). All Products are Quality Checked Before Dispatch.'
  },
  {
    id: 'prod-8',
    code: 'ANA-10033/T',
    name: 'Black Satin Lace-Up Crop Top',
    category: 'TOPS',
    price: 2850,
    formattedPrice: 'LKR 2,850.00',
    rating: 5.0,
    reviewsCount: 42,
    isBestseller: true,
    isNew: true,
    description: 'Elevate your look with our Black Satin Lace-Up Crop Top. Made from smooth, high-shine satin, it features a flattering deep V-neckline and elegant lace-up detail. A chic statement piece, perfect for nights out and special occasions.',
    images: [
      imgCard8,
      imgCropBack,
      imgCropFront
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'MidNight Black', hex: '#000000' },
      { name: 'Midnight Blue', hex: '#0a194f' }
    ],
    details: {
      productCode: 'ANA-10033/T',
      material: '100% Premium Polyester Satin',
      weight: '110g',
      fit: 'Cropped Tailored Fit',
      modelInfo: 'Our Model is 170 cm Tall and Wears size M'
    },
    care: 'Wash: Hand wash cold or machine wash cold on a Gentle/Delicate cycle. We strongly recommend using a mesh laundry bag to prevent the long satin ties from tangling or catching.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 days. Returns accepted within 7 days of delivery.must be unworn with tags. All Products are Quality Checked Before Dispatch'
  },
  {
    id: 'prod-9',
    code: 'AYN-10028/S',
    name: 'Mermaid Maxi Skirt',
    category: 'SKIRTS',
    price: 3950,
    formattedPrice: 'LKR 3,950',
    rating: 4.9,
    reviewsCount: 31,
    isBestseller: false,
    isNew: false,
    description: 'Graceful floor-grazing mermaid silhouette fitted through the hips with a gentle flare at the hem.',
    images: [
      imgCard5
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Deep Mocha', hex: '#382218' },
      { name: 'Classic Black', hex: '#111111' }
    ],
    details: {
      productCode: 'AYN-10028/S',
      material: 'Heavyweight Ribbed Jersey',
      weight: '240g',
      fit: 'Contour Mermaid Cut',
      modelInfo: 'Our Model is 174 cm Tall and Wears size S'
    },
    care: 'Wash: Machine wash cold. Lay flat to dry.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days.'
  },
  {
    id: 'prod-10',
    code: 'AYN-10032/S',
    name: 'Pleated Linen Midi Skirt',
    category: 'SKIRTS',
    price: 4350,
    formattedPrice: 'LKR 4,350',
    rating: 4.9,
    reviewsCount: 22,
    isBestseller: false,
    isNew: true,
    description: 'Breezy high-waist A-line pleated midi skirt woven from natural pure linen with button details and invisible back zipper.',
    images: [
      imgCard5
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Sand Beige', hex: '#dfd7c5' },
      { name: 'Pure White', hex: '#ffffff' }
    ],
    details: {
      productCode: 'AYN-10032/S',
      material: '100% Organic European Linen',
      weight: '210g',
      fit: 'High-Waist Pleated A-Line',
      modelInfo: 'Our Model is 173 cm Tall and Wears size S'
    },
    care: 'Wash: Hand wash cold or gentle machine wash. Hang dry in shade.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days.'
  },
  {
    id: 'prod-11',
    code: 'AYN-10033/S',
    name: 'Classic Satin Midi Column Skirt',
    category: 'SKIRTS',
    price: 4600,
    formattedPrice: 'LKR 4,600',
    rating: 4.8,
    reviewsCount: 19,
    isBestseller: false,
    isNew: false,
    description: 'Sleek architectural wrap-front column skirt designed to accentuate the waistline with a subtle side overlap slit.',
    images: [
      imgCard5
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Onyx Black', hex: '#111111' },
      { name: 'Olive Green', hex: '#4b5320' }
    ],
    details: {
      productCode: 'AYN-10033/S',
      material: 'Structured Tailored Suiting Crepe',
      weight: '250g',
      fit: 'Tailored Wrap Column Fit',
      modelInfo: 'Our Model is 175 cm Tall and Wears size S'
    },
    care: 'Wash: Dry clean recommended.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days.'
  },
  {
    id: 'prod-12',
    code: 'AYN-10030/P',
    name: 'Pleated Wide Leg Trousers',
    category: 'PANTS',
    price: 5200,
    formattedPrice: 'LKR 5,200',
    rating: 4.9,
    reviewsCount: 45,
    isBestseller: false,
    isNew: false,
    description: 'High-waisted trousers with razor-sharp front pleats and fluid wide-leg draping.',
    images: [
      imgCard8
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Onyx Black', hex: '#0f0f0f' },
      { name: 'Ecru Sand', hex: '#e3dcce' }
    ],
    details: {
      productCode: 'AYN-10030/P',
      material: 'Tailored Crepe Suiting',
      weight: '260g',
      fit: 'High-Waist Wide Leg',
      modelInfo: 'Our Model is 175 cm Tall and Wears size S'
    },
    care: 'Wash: Dry clean recommended or machine wash cold gentle.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days.'
  }
];

export const allCategories = [
  'All',
  'TOPS',
  'DRESSES',
  'MINI DRESSES',
  'SKIRTS',
  'PANTS'
];
