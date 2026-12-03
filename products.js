// 1. तुमचा WhatsApp नंबर (91 सहित)
const SELLER_WHATSAPP = "919322466302";

// 2. पिनकोड व्हॅलिडेशन — अंतिम डिलिव्हरी चार्ज WhatsApp वर कन्फर्म होईल
function getDeliveryCharge(pincode) {
  const cleanPin = String(pincode || "").replace(/\D/g, "").slice(0, 6);
  if (!/^\d{6}$/.test(cleanPin)) return null;

  return {
    charge: 0,
    label: "Final delivery charge confirmed on WhatsApp"
  };
}

// 3. colourcast_26 साठी प्रॉडक्ट्स (id 1 ते id 9)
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
    price: 89,
    mrp: 100,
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
    price: 179,
    mrp: 250,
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
    title: "Bal Krishna DIY Painting Kit with magnet",
    category: "DIY Painting Kits",
    price: 90,
    mrp: 150,
    rating: "4.6",
    reviews: 52,
    images: [
      "images/photo5-a.jpg",
      "images/photo5-b.jpg",
      "images/photo5-c.jpg",
      "images/photo5-d.jpg"
    ],
    whatsInside: [
      "1 Paintable Bal Krishna Figurine with magnet",
      "6 Paint Pots",
      "1 Brush",
      "1 magnet"
    ],
    customerReviews: []
  },
  {
    id: 6,
    title: "Personalized Alphabet DIY Painting Kit (Custom A-Z Available)",
    category: "DIY Painting Kits",
    price: 39,
    mrp: 80,
    rating: "4.8",
    reviews: 1,
    images: [
      "images/photo6.jpg"
    ],
    whatsInside: [
      "1 Paintable Alphabet Cutout (Personalized A-Z alphabets available on request)",
      "3 Paint Pots (White, Yellow, Red)",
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
    price: 150,
    mrp: 200,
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
    price: 89,
    mrp: 100,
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
  },
  {
    id: 10,
    title: "Cute Animals DIY Painting Kit (3 Figures + Paints & Brush)",
    category: "DIY Painting Kits",
    price: 89,
    mrp: 100,
    rating: "4.8",
    reviews: 1,
    images: [
      "images/photo10.jpg"
    ],
    whatsInside: [
      "3 Paintable Animal Figures (Lion, Teddy Bear & Hippo)",
      "3 Paint Pots (White, Yellow & Red)",
      "1 Painting Brush"
    ],
    customerReviews: []
  },
  {
    id: 11,
    title: "Cozy House & Tree Car DIY Painting Kit (4 Figures + Paints & Brush)",
    category: "DIY Painting Kits",
    price: 100,
    mrp: 150,
    rating: "4.8",
    reviews: 1,
    images: [
      "images/photo11.jpg"
    ],
    whatsInside: [
      "4 Paintable Figures (Cottage, Car with Tree & 2 Pine Trees)",
      "3 Paint Pots (Green, Blue & Black)",
      "1 Painting Brush"
    ],
    customerReviews: []
  },
  {
    id: 12,
    title: "New Art & Craft Kit",
    category: "DIY Painting Kits",
    price: 139,
    mrp: 190,
    rating: "4.8",
    reviews: 1,
    images: [
      "images/photo12.jpg"
    ],
    whatsInside: [
      "6 paintable figures",
      "Paints & Brush"
    ],
    customerReviews: []
  }
];