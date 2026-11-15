const users = [
  {
    firstName: 'ADMIN',
    lastName: 'ALEYNA',
    email: 'admin@aleyna.com',
    password: 'adminpassword123',
    role: 'Super Administrator',
    phone: '+94 11 234 5678'
  },
  {
    firstName: 'Vinod',
    lastName: 'Canda',
    email: 'vinodchand@gmail.com',
    password: 'customerpassword123',
    role: 'customer',
    phone: '+94 70 232 2222',
    address: {
      country: 'Sri Lanka',
      city: 'Piliyandala',
      street: 'Piliyandala, 14 kanuwe',
      postalCode: '12000',
      isDefault: true
    }
  }
];

const categories = [
  {
    name: 'Tops',
    description: 'Lace-up crop tops, linen shirts, lightweight knits, and silk camisoles.',
    status: 'Active',
    displayOrder: '01',
    productCount: 12,
    image: '/uploads/5f2708abded80f0ceaf3faf5aa06391ac5f53ab0.png'
  },
  {
    name: 'Dresses',
    description: 'Flowing maxi dresses, fitted midis, effortless minis.',
    status: 'Active',
    displayOrder: '02',
    productCount: 12,
    image: '/uploads/a456b251672cba4a315e8739ce7a6c65303b764b.png'
  },
  {
    name: 'Mini Dresses',
    description: 'Flirty silhouettes, fitted minis, soft fabrics.',
    status: 'Active',
    displayOrder: '03',
    productCount: 12,
    image: '/uploads/fc49194681546aa7cacc109422a03630f69fa4ec.jpg'
  },
  {
    name: 'Pants',
    description: 'Tailored trousers, wide-leg pants, relaxed fits.',
    status: 'Active',
    displayOrder: '04',
    productCount: 12,
    image: '/uploads/b225eb4e59f8ea30bf0f314b7f77e992f1771f5b.png'
  },
  {
    name: 'Shorts',
    description: 'Tailored shorts, relaxed linen styles, high-waisted fits.',
    status: 'Active',
    displayOrder: '05',
    productCount: 12,
    image: '/uploads/d5173723af181338cd32456aa5ed6c9d81ca8177.png'
  },
  {
    name: 'Skirts',
    description: 'Mini skirts, flowing midis, tailored silhouettes.',
    status: 'Active',
    displayOrder: '06',
    productCount: 12,
    image: '/uploads/adfd034fbf26ab4c252909694d39d359abd861fd.png'
  }
];

const collections = [
  {
    name: 'New Arrivals',
    description: 'The latest seasonal drops featuring newly arrived fabrics',
    status: 'Active',
    productCount: 28,
    image: '/uploads/c6244399f9c277243b4c959e326dbd836518f19a.jpg'
  },
  {
    name: 'Workwear',
    description: 'Structured blazers, custom waistcoats, and elegant trousers',
    status: 'Active',
    productCount: 28,
    image: '/uploads/4af984d1a0b3ff60c4dff1966332cc23b998a191.jpg'
  },
  {
    name: 'Summer 26',
    description: 'Preview collection containing luxury satin slip gowns',
    status: 'Drafts',
    productCount: 28,
    image: '/uploads/hero section bckground image.jpg'
  },
  {
    name: 'Essentials',
    description: 'Timeless, foundation layer pieces designed with ecological linen',
    status: 'Active',
    productCount: 34,
    image: '/uploads/b225eb4e59f8ea30bf0f314b7f77e992f1771f5b.png'
  },
  {
    name: '207 Summer Mood',
    description: 'Summer moods and radiant holiday attire',
    status: 'Active',
    productCount: 15,
    image: '/uploads/a456b251672cba4a315e8739ce7a6c65303b764b.png'
  }
];

const products = [
  {
    name: 'Long Sleeves Shirts',
    code: 'AYN-10021/T',
    category: 'TOPS',
    collectionName: 'New Arrivals',
    price: 3150,
    cost: 1800,
    discount: 0,
    status: 'Published',
    inventory: 18,
    isBestseller: true,
    isNewArrival: true,
    images: ['/uploads/5f2708abded80f0ceaf3faf5aa06391ac5f53ab0.png'],
    description: 'Crisp, contemporary silhouette tailored with a relaxed cut. Features classic mother-of-pearl buttons, a sharp collar, and premium breathable poplin fabric.',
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
      modelInfo: 'Our Model is 172 cm Tall and Wears size S',
      delivery: 'Rs.350'
    },
    care: 'Wash: Machine wash cold on gentle cycle. Warm iron or steam for a crisp finish.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days. Returns accepted within 7 days.',
    tags: ['Shirts', 'Cotton', 'Poplin', 'Formal', 'Casual']
  },
  {
    name: 'Ruffle Detail Mini Dress',
    code: 'AYN-10022/D',
    category: 'MINI DRESSES',
    collectionName: 'Summer 26',
    price: 4750,
    cost: 2600,
    discount: 0,
    status: 'Published',
    inventory: 14,
    isBestseller: true,
    isNewArrival: false,
    images: ['/uploads/c9d17948e21b1ef789e0e70f08cef14a5b5ad34c.png'],
    description: 'An effortless summer staple crafted with delicate tiered ruffles, adjustable slender straps, and a flattering sweetheart plunge neckline.',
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
      modelInfo: 'Our Model is 170 cm Tall and Wears size S',
      delivery: 'Rs.350'
    },
    care: 'Wash: Hand wash cold or gentle machine wash inside a garment bag. Line dry in shade.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days.',
    tags: ['Mini Dress', 'Chiffon', 'Summer', 'Party']
  },
  {
    name: 'Basic Fitted Tank Top',
    code: 'AYN-10023/T',
    category: 'TOPS',
    collectionName: 'Essentials',
    price: 3300,
    cost: 1700,
    discount: 0,
    status: 'Published',
    inventory: 24,
    isBestseller: true,
    isNewArrival: false,
    images: ['/uploads/d5173723af181338cd32456aa5ed6c9d81ca8177.png'],
    description: 'Sculpting high-neck ribbed knit tank designed to contour the body with superior stretch and shape retention.',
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
      modelInfo: 'Our Model is 172 cm Tall and Wears size S',
      delivery: 'Rs.350'
    },
    care: 'Wash: Machine wash cold. Do not tumble dry.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days.',
    tags: ['Tank', 'Ribbed', 'Basics', 'Summer']
  },
  {
    name: 'Front Crop Blouse',
    code: 'AYN-10024/T',
    category: 'TOPS',
    collectionName: 'Workwear',
    price: 3150,
    cost: 1600,
    discount: 0,
    status: 'Published',
    inventory: 16,
    isBestseller: true,
    isNewArrival: true,
    images: ['/uploads/dd6c58ce6fb4a54a25e77360ad88e78971b87fd7.png'],
    description: 'Sleek waistcoat-inspired cropped silhouette with tonal horn buttons, tailored front seams, and a v-neckline.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Ivory White', hex: '#fdfbf7' },
      { name: 'Onyx Black', hex: '#0f0f0f' }
    ],
    details: {
      productCode: 'AYN-10024/T',
      material: 'Structured Suiting Linen Blend',
      weight: '175g',
      fit: 'Tailored Cropped Waistcoat Fit',
      modelInfo: 'Our Model is 171 cm Tall and Wears size S',
      delivery: 'Rs.350'
    },
    care: 'Wash: Gentle cycle or hand wash cold. Cool iron.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days.',
    tags: ['Blouse', 'Crop', 'Waistcoat', 'Tailored']
  },
  {
    name: 'Tie Up Mini Skirt',
    code: 'AYN-10024/S',
    category: 'SKIRTS',
    collectionName: 'Summer 26',
    price: 3800,
    cost: 2100,
    discount: 0,
    status: 'Published',
    inventory: 19,
    isBestseller: true,
    isNewArrival: false,
    images: ['/uploads/adfd034fbf26ab4c252909694d39d359abd861fd.png'],
    description: 'Feminine wrap-style mini skirt accented with an adjustable self-tie side knot and an asymmetrical flowing hemline.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Sand Taupe', hex: '#c2b29d' },
      { name: 'Midnight Black', hex: '#111111' }
    ],
    details: {
      productCode: 'AYN-10024/S',
      material: '100% Breathable Washed Linen',
      weight: '165g',
      fit: 'High-Rise Wrap Silhouette',
      modelInfo: 'Our Model is 170 cm Tall and Wears size S',
      delivery: 'Rs.350'
    },
    care: 'Wash: Hand wash cold. Hang dry in shade.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days.',
    tags: ['Skirt', 'Mini', 'Linen', 'Tie-up']
  },
  {
    name: 'Pleated Mini Skirt',
    code: 'AYN-10025/S',
    category: 'SKIRTS',
    collectionName: 'New Arrivals',
    price: 3800,
    cost: 2000,
    discount: 0,
    status: 'Published',
    inventory: 15,
    isBestseller: false,
    isNewArrival: true,
    images: ['/uploads/8dca9479a96155536a4d404053012d7145b8baf2.png'],
    description: 'Sharp knife-pleated tennis-style mini skirt cut from a crisp suiting blend with internal lining and clean waistband.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Chalk White', hex: '#f8f8f8' },
      { name: 'Navy Blue', hex: '#000080' }
    ],
    details: {
      productCode: 'AYN-10025/S',
      material: 'Durable Poly-Viscose Pleat Suiting',
      weight: '220g',
      fit: 'High-Waist Knife Pleat Fit',
      modelInfo: 'Our Model is 173 cm Tall and Wears size S',
      delivery: 'Rs.350'
    },
    care: 'Wash: Hand wash cold. Steam lightly to retain knife pleats.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days.',
    tags: ['Skirt', 'Pleated', 'Mini', 'Tennis']
  },
  {
    name: 'Yellow Tie-Up Dress',
    code: 'AYN-10026/D',
    category: 'DRESSES',
    collectionName: 'Summer 26',
    price: 5900,
    cost: 3200,
    discount: 0,
    status: 'Published',
    inventory: 11,
    isBestseller: true,
    isNewArrival: false,
    images: ['/uploads/a456b251672cba4a315e8739ce7a6c65303b764b.png'],
    description: 'Radiant sunshine yellow midi dress featuring delicate shoulder tie accents, a tiered silhouette, and square neckline.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Sun Yellow', hex: '#f5c542' },
      { name: 'Butter Cream', hex: '#fdf6e2' }
    ],
    details: {
      productCode: 'AYN-10026/D',
      material: 'Pure Organic Cotton Voile',
      weight: '185g',
      fit: 'Relaxed Tiered Midi Silhouette',
      modelInfo: 'Our Model is 175 cm Tall and Wears size M',
      delivery: 'Rs.350'
    },
    care: 'Wash: Gentle machine wash cold with like colors. Line dry in shade.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days.',
    tags: ['Dress', 'Midi', 'Summer', 'Yellow']
  },
  {
    name: 'Black Satin Lace-up Crop Top',
    code: 'ALY-TOP-0001',
    category: 'TOPS',
    collectionName: '207 Summer Mood',
    price: 6500,
    cost: 3500,
    discount: 0,
    status: 'Published',
    inventory: 12,
    isBestseller: true,
    isNewArrival: true,
    images: [
      '/uploads/b225eb4e59f8ea30bf0f314b7f77e992f1771f5b.png',
      '/uploads/black-satin-crop-back.png',
      '/uploads/black-satin-crop-front.png'
    ],
    description: 'Statement evening piece crafted in ultra-luxe glossy stretch satin. Features corset-style eyelet lace-up detail across the back and structured boning.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'MidNight Black', hex: '#0a0a0a' },
      { name: 'Navy Blue', hex: '#000080' }
    ],
    details: {
      productCode: 'ALY-TOP-0001',
      material: '95% Satin Silk, 5% Spandex with Cotton Lining',
      weight: '150g',
      fit: 'Fitted Corset Cropped Silhouette',
      modelInfo: 'Model is 175cm wearing S',
      delivery: 'Rs.350'
    },
    care: 'Dry clean or gentle hand wash cold. Cool iron on reverse with pressing cloth.',
    shipping: '1 to 2 day delivery within colombo. 3-5 days islandwide.',
    tags: ['Satin', 'Corset', 'Crop Top', 'Evening']
  },
  {
    name: 'Mermaid Maxi Skirt',
    code: 'AYN-10028/S',
    category: 'SKIRTS',
    collectionName: 'Essentials',
    price: 3950,
    cost: 2200,
    discount: 0,
    status: 'Published',
    inventory: 17,
    isBestseller: false,
    isNewArrival: false,
    images: ['/uploads/adfd034fbf26ab4c252909694d39d359abd861fd.png'],
    description: 'Graceful floor-grazing mermaid silhouette fitted through the hips with a gentle flare at the hem.',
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
      modelInfo: 'Our Model is 174 cm Tall and Wears size S',
      delivery: 'Rs.350'
    },
    care: 'Wash: Machine wash cold. Lay flat to dry.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days.',
    tags: ['Skirt', 'Maxi', 'Mermaid', 'Jersey']
  },
  {
    name: 'Pleated Linen Midi Skirt',
    code: 'AYN-10032/S',
    category: 'SKIRTS',
    collectionName: 'Summer 26',
    price: 4350,
    cost: 2400,
    discount: 0,
    status: 'Published',
    inventory: 14,
    isBestseller: false,
    isNewArrival: true,
    images: ['/uploads/adfd034fbf26ab4c252909694d39d359abd861fd.png'],
    description: 'Breezy high-waist A-line pleated midi skirt woven from natural pure linen with button details and invisible back zipper.',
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
      modelInfo: 'Our Model is 173 cm Tall and Wears size S',
      delivery: 'Rs.350'
    },
    care: 'Wash: Hand wash cold or gentle machine wash. Hang dry in shade.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days.',
    tags: ['Skirt', 'Midi', 'Linen', 'Pleated']
  },
  {
    name: 'Classic Satin Midi Column Skirt',
    code: 'AYN-10033/S',
    category: 'SKIRTS',
    collectionName: 'Workwear',
    price: 4600,
    cost: 2600,
    discount: 0,
    status: 'Published',
    inventory: 12,
    isBestseller: false,
    isNewArrival: false,
    images: ['/uploads/adfd034fbf26ab4c252909694d39d359abd861fd.png'],
    description: 'Sleek architectural wrap-front column skirt designed to accentuate the waistline with a subtle side overlap slit.',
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
      modelInfo: 'Our Model is 175 cm Tall and Wears size S',
      delivery: 'Rs.350'
    },
    care: 'Wash: Dry clean recommended.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days.',
    tags: ['Skirt', 'Column', 'Satin', 'Formal']
  },
  {
    name: 'Pleated Wide Leg Trousers',
    code: 'AYN-10030/P',
    category: 'PANTS',
    collectionName: 'Workwear',
    price: 5200,
    cost: 2900,
    discount: 0,
    status: 'Published',
    inventory: 16,
    isBestseller: false,
    isNewArrival: false,
    images: ['/uploads/b225eb4e59f8ea30bf0f314b7f77e992f1771f5b.png'],
    description: 'High-waisted trousers with razor-sharp front pleats and fluid wide-leg draping.',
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
      modelInfo: 'Our Model is 175 cm Tall and Wears size S',
      delivery: 'Rs.350'
    },
    care: 'Wash: Dry clean recommended or machine wash cold gentle.',
    shipping: 'Free delivery on orders over LKR 25,000. Delivery in 3-5 Days.',
    tags: ['Pants', 'Trousers', 'Wide Leg', 'Workwear']
  }
];

const orders = [
  {
    orderNumber: 'AL11025',
    customer: {
      firstName: 'Vinod',
      lastName: 'Canda',
      name: 'Vinod Canda',
      email: 'vinodchand@gmail.com',
      phone: '+94 70 232 2222'
    },
    shippingAddress: {
      country: 'Sri Lanka',
      city: 'Colombo',
      street: 'colombo 3, SL',
      postalCode: '12000'
    },
    shippingMethod: 'fast',
    shippingCost: 350,
    items: [
      {
        name: 'Black Satin Lace-up Crop Top',
        code: 'ALY-TOP-0001',
        size: 'M',
        color: 'Black',
        quantity: 1,
        price: 6500,
        image: '/uploads/black-satin-crop-front.png'
      },
      {
        name: 'Yellow Tie-Up Dress',
        code: 'AYN-10026/D',
        size: 'M',
        color: 'Yellow',
        quantity: 1,
        price: 5900,
        image: '/uploads/a456b251672cba4a315e8739ce7a6c65303b764b.png'
      }
    ],
    subtotal: 12400,
    totalAmount: 12750,
    payment: {
      method: 'credit',
      status: 'Paid',
      nameOnCard: 'Vinod Canda',
      cardNumber: '**** **** **** 4242'
    },
    status: 'Shipped',
    deliveryTracking: {
      service: 'FDR',
      trackingId: 'LK-9292-FDR'
    }
  },
  {
    orderNumber: 'AL1106',
    customer: {
      firstName: 'Vinod',
      lastName: 'Canda',
      name: 'Vinod Canda',
      email: 'vinodchand@gmail.com',
      phone: '+94 70 232 2222'
    },
    shippingAddress: {
      country: 'Sri Lanka',
      city: 'Colombo',
      street: 'colombo 7',
      postalCode: '12000'
    },
    shippingMethod: 'standard',
    shippingCost: 0,
    items: [
      {
        name: 'Long Sleeves Shirts',
        code: 'AYN-10021/T',
        size: 'L',
        color: 'Sky Blue',
        quantity: 1,
        price: 3150,
        image: '/uploads/5f2708abded80f0ceaf3faf5aa06391ac5f53ab0.png'
      }
    ],
    subtotal: 3150,
    totalAmount: 3150,
    payment: {
      method: 'cod',
      status: 'Unpaid'
    },
    status: 'Pending'
  },
  {
    orderNumber: 'AL11027',
    customer: {
      firstName: 'Vinod',
      lastName: 'Canda',
      name: 'Vinod Canda',
      email: 'vinodchand@gmail.com',
      phone: '+94 70 232 2222'
    },
    shippingAddress: {
      country: 'Sri Lanka',
      city: 'Colombo',
      street: 'colombo 3, SL',
      postalCode: '12000'
    },
    shippingMethod: 'standard',
    shippingCost: 0,
    items: [
      {
        name: 'Basic Fitted Tank Top',
        code: 'AYN-10023/T',
        size: 'S',
        color: 'Espresso Brown',
        quantity: 2,
        price: 3300,
        image: '/uploads/d5173723af181338cd32456aa5ed6c9d81ca8177.png'
      },
      {
        name: 'Tie Up Mini Skirt',
        code: 'AYN-10024/S',
        size: 'S',
        color: 'Sand Taupe',
        quantity: 1,
        price: 3800,
        image: '/uploads/adfd034fbf26ab4c252909694d39d359abd861fd.png'
      }
    ],
    subtotal: 10400,
    totalAmount: 10400,
    payment: {
      method: 'credit',
      status: 'Paid',
      nameOnCard: 'Vinod Canda',
      cardNumber: '**** **** **** 1122'
    },
    status: 'Completed'
  }
];

const returns = [
  {
    returnId: 'RT11025',
    orderId: 'AL11025',
    customer: {
      name: 'Vinod Canda',
      email: 'vinodchand@gmail.com',
      phone: '+94 70 232 2222'
    },
    items: [
      {
        name: 'Black Satin Lace-up Crop Top',
        code: 'ALY-TOP-0001',
        size: 'M',
        color: 'Black',
        quantity: 1,
        price: 6500,
        image: '/uploads/black-satin-crop-front.png'
      }
    ],
    totalRefund: 6500,
    reason: 'Size exchange needed - requesting S instead of M',
    status: 'Awaiting Product'
  },
  {
    returnId: 'RT11027',
    orderId: 'AL11027',
    customer: {
      name: 'Vinod Canda',
      email: 'vinodchand@gmail.com',
      phone: '+94 70 232 2222'
    },
    items: [
      {
        name: 'Tie Up Mini Skirt',
        code: 'AYN-10024/S',
        size: 'S',
        color: 'Sand Taupe',
        quantity: 1,
        price: 3800,
        image: '/uploads/adfd034fbf26ab4c252909694d39d359abd861fd.png'
      }
    ],
    totalRefund: 3800,
    reason: 'Defective zipper seam, return approved',
    status: 'Completed'
  }
];

module.exports = {
  users,
  categories,
  collections,
  products,
  orders,
  returns
};
