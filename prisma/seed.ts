import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.product.count();
  if (existing > 0) return;

  await prisma.product.createMany({
    data: [
      // Electronics
      {
        name: 'Wireless Ergonomic Mouse',
        description: 'Precision wireless mouse with ergonomic grip and adjustable DPI.',
        price: 799,
        inventory: 25,
        imageUrl: 'https://images.unsplash.com/photo-1540426258336-9499ec5da85d?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'RGB Mechanical Keyboard',
        description: 'Compact mechanical keyboard with tactile switches and RGB backlight.',
        price: 3499,
        inventory: 12,
        imageUrl: 'https://images.unsplash.com/photo-1596464615068-9b6b8f1a7a9b?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'GaN USB-C Charger 65W',
        description: 'Ultra‑compact GaN charger with USB‑C PD for laptops and phones.',
        price: 2199,
        inventory: 18,
        imageUrl: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Premium Over‑Ear Headphones',
        description: 'Active noise cancelling over‑ear headphones with deep bass.',
        price: 9999,
        inventory: 8,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Aluminium Laptop Stand',
        description: 'Adjustable aluminium stand for better posture and airflow.',
        price: 1499,
        inventory: 20,
        imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Smart Hydration Tracker Bottle',
        description: 'Smart water bottle that tracks intake and glows to remind you.',
        price: 2799,
        inventory: 10,
        imageUrl: 'https://images.unsplash.com/photo-1540426258336-9499ec5da85d?w=400&h=300&fit=crop&crop=center'
      },
      // Home Essentials
      {
        name: 'Ceramic Plant Pot Set',
        description: 'Set of 3 handcrafted ceramic pots with drainage trays.',
        price: 899,
        inventory: 15,
        imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Bamboo Cutting Board',
        description: 'Eco‑friendly large bamboo cutting board with juice groove.',
        price: 599,
        inventory: 22,
        imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Stainless Steel Water Kettle',
        description: '1.7L cordless electric kettle with auto shut‑off.',
        price: 1299,
        inventory: 18,
        imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Aromatherapy Diffuser',
        description: 'Ultrasonic essential oil diffuser with LED mood lighting.',
        price: 1799,
        inventory: 12,
        imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Microfiber Bed Sheet Set',
        description: 'Soft wrinkle‑free microfiber queen bed sheet set (4 pcs).',
        price: 1499,
        inventory: 20,
        imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&crop=center'
      },
      // Fruits
      {
        name: 'Fresh Apples (1kg)',
        description: 'Crisp and sweet red apples, locally sourced.',
        price: 199,
        inventory: 50,
        imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Organic Bananas (1kg)',
        description: 'Ripe organic bananas, perfect for snacking.',
        price: 89,
        inventory: 60,
        imageUrl: 'https://images.unsplash.com/photo-1543286986-7421036e3f43?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Juicy Oranges (1kg)',
        description: 'Seedless navel oranges, rich in vitamin C.',
        price: 149,
        inventory: 45,
        imageUrl: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Sweet Mangoes (1kg)',
        description: 'Premium Alphonso mangoes, sweet and fragrant.',
        price: 399,
        inventory: 30,
        imageUrl: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Fresh Strawberries (250g)',
        description: 'Plump, sweet strawberries, ideal for desserts.',
        price: 249,
        inventory: 25,
        imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=300&fit=crop&crop=center'
      },
      // Sports
      {
        name: 'Yoga Mat Non‑Slip',
        description: 'Extra thick TPE yoga mat with alignment markers.',
        price: 999,
        inventory: 30,
        imageUrl: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Resistance Bands Set',
        description: '5‑piece latex resistance bands for full‑body workouts.',
        price: 699,
        inventory: 35,
        imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Foam Roller',
        description: 'High‑density EVA foam roller for muscle recovery.',
        price: 799,
        inventory: 22,
        imageUrl: 'https://images.unsplash.com/photo-1599901860904-17e61970baf9?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Running Shoes',
        description: 'Lightweight breathable running shoes with cushioned sole.',
        price: 2999,
        inventory: 15,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Dumbbells Set (2kg–10kg)',
        description: 'Adjustable neoprene dumbbell set with rack.',
        price: 4999,
        inventory: 8,
        imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef0a7d9f07?w=400&h=300&fit=crop&crop=center'
      },
      // Fashion & Accessories
      {
        name: 'Classic Cotton T‑Shirt',
        description: 'Soft cotton crewneck t‑shirt in multiple colors.',
        price: 499,
        inventory: 40,
        imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Denim Jeans Slim Fit',
        description: 'Comfortable stretch denim slim fit jeans.',
        price: 1499,
        inventory: 25,
        imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Canvas Backpack',
        description: 'Durable canvas backpack with laptop sleeve.',
        price: 1199,
        inventory: 30,
        imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Minimalist Watch',
        description: 'Slim analog watch with leather strap.',
        price: 2499,
        inventory: 12,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Polarized Sunglasses',
        description: 'UV400 polarized aviator sunglasses.',
        price: 899,
        inventory: 20,
        imageUrl: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=300&fit=crop&crop=center'
      },
      // Books & Stationery
      {
        name: 'Lined Notebook Set',
        description: 'Set of 3 softcover lined notebooks (A5).',
        price: 399,
        inventory: 45,
        imageUrl: 'https://images.unsplash.com/photo-1596495578516-5e5b8659a3b5?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Gel Pen Pack (12 pcs)',
        description: 'Assorted color smooth‑write gel pens.',
        price: 299,
        inventory: 60,
        imageUrl: 'https://images.unsplash.com/photo-1615461066159-fea0960485d5?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: '2025 Daily Planner',
        description: 'Hardcover 2025 daily planner with bookmarks.',
        price: 699,
        inventory: 22,
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Desk Organizer Caddy',
        description: 'Bamboo desk organizer with multiple compartments.',
        price: 799,
        inventory: 18,
        imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&crop=center'
      },
      {
        name: 'Sticky Notes Cube',
        description: 'Colorful self‑adhesive sticky notes cube (500 sheets).',
        price: 199,
        inventory: 50,
        imageUrl: 'https://images.unsplash.com/photo-1602890391523-0e67e62d8c06?w=400&h=300&fit=crop&crop=center'
      }
    ]
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
