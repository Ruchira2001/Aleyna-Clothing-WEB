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
    productCount: 12
  },
  {
    name: 'Dresses',
    description: 'Flowing maxi dresses, fitted midis, effortless minis.',
    status: 'Active',
    displayOrder: '02',
    productCount: 12
  },
  {
    name: 'Mini Dresses',
    description: 'Flirty silhouettes, fitted minis, soft fabrics.',
    status: 'Active',
    displayOrder: '03',
    productCount: 12
  },
  {
    name: 'Pants',
    description: 'Tailored trousers, wide-leg pants, relaxed fits.',
    status: 'Active',
    displayOrder: '04',
    productCount: 12
  },
  {
    name: 'Shorts',
    description: 'Tailored shorts, relaxed linen styles, high-waisted fits.',
    status: 'Active',
    displayOrder: '05',
    productCount: 12
  },
  {
    name: 'Skirts',
    description: 'Mini skirts, flowing midis, tailored silhouettes.',
    status: 'Active',
    displayOrder: '06',
    productCount: 12
  }
];

const collections = [
  {
    name: 'New Arrivals',
    description: 'The latest seasonal drops featuring newly arrived fabrics',
    status: 'Active',
    productCount: 28
  },
  {
    name: 'Workwear',
    description: 'Structured blazers, custom waistcoats, and elegant trousers',
    status: 'Active',
    productCount: 28
  },
  {
    name: 'Summer 26',
    description: 'Preview collection containing luxury satin slip gowns',
    status: 'Drafts',
    productCount: 28
  },
  {
    name: 'Essentials',
    description: 'Timeless, foundation layer pieces designed with ecological linen',
    status: 'Active',
    productCount: 34
  },
  {
    name: '207 Summer Mood',
    description: 'Summer moods and radiant holiday attire',
    status: 'Active',
    productCount: 15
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
    cost: 1600,
    discount: 0,
    status: 'Published',
    inventory: 25,
    isBestseller: true,
    isNewArrival: false,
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
    care: 'Wash: Machine wash cold. Do not tumble dry. Reshape while damp.',
    shipping: 'Delivery in 3-5 Days islandwide.',
    tags: ['Tank', 'Ribbed', 'Basics', 'Summer']
  },
  {
    name: 'Tie Up Mini Skirt',
    code: 'AYN-10024/S',
    category: 'SKIRTS',
    collectionName: 'Essentials',
    price: 3800,
    cost: 2100,
    discount: 0,
    status: 'Published',
    inventory: 16,
    isBestseller: true,
    isNewArrival: false,
    description: 'Playful wrap-effect silhouette with self-tie ribbon waist closure. Soft natural drape that moves with you gracefully.',
    sizes: ['XS', 'S', 'M'],
    colors: [
      { name: 'Olive Green', hex: '#556b2f' },
      { name: 'Sand Taupe', hex: '#c2b280' }
    ],
    details: {
      productCode: 'AYN-10024/S',
      material: '80% Rayon, 20% Linen',
      weight: '175g',
      fit: 'High-Waist Wrap Fit',
      modelInfo: 'Our Model is 175 cm Tall and Wears size S',
      delivery: 'Rs.350'
    },
    care: 'Wash: Hand wash or dry clean recommended.',
    shipping: 'Delivery in 3-5 Days.',
    tags: ['Skirt', 'Mini', 'Linen', 'Wrap']
  },
  {
    name: 'Pleated Mini Skirt',
    code: 'AYN-10025/S',
    category: 'SKIRTS',
    collectionName: 'Workwear',
    price: 3800,
    cost: 2200,
    discount: 0,
    status: 'Published',
    inventory: 12,
    isBestseller: false,
    isNewArrival: true,
    description: 'Crisply pressed knife pleats with invisible side zip closure. A quintessential tennis-chic design elevated with premium suiting fabric.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Oatmeal Heather', hex: '#d6c6b2' },
      { name: 'Classic Black', hex: '#111111' }
    ],
    details: {
      productCode: 'AYN-10025/S',
      material: 'Polyester Suiting Blend with Anti-Wrinkle Finish',
      weight: '210g',
      fit: 'Mid-Rise Structured Waist',
      modelInfo: 'Our Model is 173 cm Tall and Wears size S',
      delivery: 'Rs.350'
    },
    care: 'Dry clean recommended to preserve pleats.',
    shipping: 'Delivery in 3-5 Days.',
    tags: ['Pleated', 'Skirt', 'Workwear']
  },
  {
    name: 'Black Satin Lace-up Crop Top',
    code: 'ALY-TOP-0001',
    category: 'TOPS',
    collectionName: '207 Summer Mood',
    price: 6500,
    cost: 3200,
    discount: 0,
    status: 'Published',
    inventory: 12,
    isBestseller: true,
    isNewArrival: true,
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
        price: 6500
      },
      {
        name: 'Yellow Tie-Up Dress',
        code: 'AYN-10022/D',
        size: 'M',
        color: 'Yellow',
        quantity: 1,
        price: 5900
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
        price: 3150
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
        price: 3300
      },
      {
        name: 'Tie Up Mini Skirt',
        code: 'AYN-10024/S',
        size: 'S',
        color: 'Sand Taupe',
        quantity: 1,
        price: 3800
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
        price: 6500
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
        price: 3800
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

