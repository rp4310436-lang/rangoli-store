// 1. तुमचा WhatsApp नंबर (91 सहित)
const SELLER_WHATSAPP = "919332466302";

// 2. लोकेशननुसार डिलिव्हरी चार्जेस (पिनकोड 443103 - मोताळा / बुलढाणा वरून पाठवल्यास)
function calculateShippingByPincode(pincode) {
  if (!/^\d{6}$/.test(pincode)) return null;

  const prefix2 = parseInt(pincode.substring(0, 2), 10);
  const prefix3 = pincode.substring(0, 3);

  if (pincode === "443103") {
    return { charge: 35, label: "Motala Local Delivery (₹35)" };
  }
  if (prefix3 === "443" || prefix3 === "444") {
    return { charge: 50, label: "Buldhana / Nearby Area Delivery (₹50)" };
  }
  if (prefix2 >= 40 && prefix2 <= 44) {
    return { charge: 65, label: "Maharashtra State Delivery (₹65)" };
  }
  if (
    (prefix2 >= 45 && prefix2 <= 49) ||
    prefix2 === 50 ||
    (prefix2 >= 36 && prefix2 <= 39)
  ) {
    return { charge: 85, label: "Neighbouring State Delivery (₹85)" };
  }
  if (prefix2 === 18 || prefix2 === 19 || prefix2 === 78 || prefix2 === 79) {
    return { charge: 130, label: "North-East / J&K Delivery (₹130)" };
  }
  return { charge: 105, label: "Rest of India Delivery (₹105)" };
}

// 3. colourcast_26 साठी प्रॉडक्ट्स (id 1 ते id 5)
const PRODUCTS = [
  {
    id: 1,
    title: "Swastik Special Ready Rangoli Set",
    category: "Ready Rangoli",
    price: 149,
    mrp: 220,
    rating: "4.8",
    reviews: 28,
    images: [
      "images/photo1.jpg"
    ],
    whatsInside: [
      "1 Ready-to-use Swastik Rangoli Design",
      "Vibrant Festive Colours & Detailing",
      "Easy Placement for Home & Pooja"
    ],
    customerReviews: []
  },
  {
    id: 2,
    title: "Cozy Cottage DIY Painting Kit",
    category: "DIY Painting Kits",
    price: 149,
    mrp: 210,
    rating: "4.7",
    reviews: 19,
    images: [
      "images/photo2.jpg"
    ],
    whatsInside: [
      "1 Paintable Cozy Cottage Base",
      "Paint Pots",
      "1 Painting Brush"
    ],
    customerReviews: []
  },
  {
    id: 3,
    title: "Cute Animals DIY Painting Kit",
    category: "DIY Painting Kits",
    price: 149,
    mrp: 210,
    rating: "4.8",
    reviews: 24,
    images: [
      "images/photo3.jpg"
    ],
    whatsInside: [
      "Paintable Cute Animal Figurines",
      "Paint Pots",
      "1 Painting Brush"
    ],
    customerReviews: []
  },
  {
    id: 4,
    title: "Vatsavitri Special Ready Rangoli Design",
    category: "Ready Rangoli",
    price: 200,
    mrp: 300,
    rating: "4.6",
    reviews: 115,
    images: [
      "images/photo4-a.jpg",
      "images/photo4-b.jpg",
      "images/photo4-c.jpg"
    ],
    whatsInside: [
      "1 Woman in Traditional Look",
      "1 Tree of Vat",
      "Marathi Text (San Saubhagyacha)"
    ],
    customerReviews: []
  },
  {
    id: 5,
    title: "Bal Krishna DIY Painting Kit",
    category: "DIY Painting Kits",
    price: 149,
    mrp: 200,
    rating: "4.6",
    reviews: 52,
    images: [
      "images/photo5-a.jpg",
      "images/photo5-b.jpg",
      "images/photo5-c.jpg",
      "images/photo5-d.jpg"
    ],
    whatsInside: [
      "1 Paintable Bal Krishna Figurine",
      "6 Paint Pots",
      "1 Brush"
    ],
    customerReviews: []
  }, 
  {
    id: 6,
    title: "Personalized Alphabet DIY Painting Kit (Custom A-Z Available)",
    category: "DIY Painting Kits",
    price: 50,
    mrp: 100,
    rating: "4.8",
    reviews: 1,
    images: [
      "images/photo6.jpg"
    ],
    whatsInside: [
      "1 Paintable Alphabet Cutout (Personalized A-Z alphabets available on request)",
      "3  Paint Pots (White, Yellow, Red)",
      "1 Painting Brush"
    ],
    customerReviews: []
  },
  {
    id: 7,
    title: "Customized Name DIY Painting Letters (Custom Name Available)",
    category: "DIY Painting Kits",
    price: 150,
    mrp: 200,
    rating: "4.8",
    reviews: 1,
    images: [
      "images/photo7-a.jpg",
      "images/photo7-b.jpg",
      "images/photo7-c.jpg",
      "images/photo7-d.jpg"
    ],
    whatsInside: [
      "Paintable Alphabet Letters Set (Customized name available on order)",
      "Ideal for DIY Painting, Room Decor & Gifting"
    ],
    customerReviews: []
  },
  {
    id: 8,
    title: "RAM DIY Painting Letters Set with Paints & Brush",
    category: "DIY Painting Kits",
    price:150,
    mrp:200,
    rating: "4.8",
    reviews: 1,
    images: [
      "images/photo8-a.jpg",
      "images/photo8-b.jpg",
      "images/photo8-c.jpg"
    ],
    whatsInside: [
      "RAM Alphabet Letters Set",
      "3 Paint Pots (Green, Blue, Black)",
      "1 Painting Brush"
    ],
    customerReviews: []
  },
  {
    id: 9,
    title: "Cute Animals 3-Figurine DIY Painting Kit (Turtle, Panda & Monkey)",
    category: "DIY Painting Kits",
    price:80,
    mrp: 150,
    rating: "4.8",
    reviews: 1,
    images: [
      "images/photo9.jpg"
    ],
    whatsInside: [
      "3 Paintable Figurines (Turtle, Panda & Monkey)",
      "3 Paint Pots (White, Yellow, Red)",
      "1 Painting Brush"
    ],
    customerReviews: []
  }
  
];