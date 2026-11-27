import pkg from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const { PrismaClient } = pkg;

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding SQLite database...");

  // Seed Customer User
  await prisma.user.upsert({
    where: { email: "user@malix.com" },
    update: {},
    create: {
      name: "Ali Ahmed",
      email: "user@malix.com",
      phone: "03001234567",
      password: "password123",
      role: "CUSTOMER",
      isActive: true,
    },
  });

  // Seed Admin User
  await prisma.user.upsert({
    where: { email: "admin@malix.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@malix.com",
      phone: "03009999999",
      password: "admin123",
      role: "ADMIN",
      isActive: true,
    },
  });

  // Seed Seller User
  const sellerUser = await prisma.user.upsert({
    where: { email: "seller@malix.com" },
    update: {},
    create: {
      name: "Malix Official Seller",
      email: "seller@malix.com",
      phone: "03008888888",
      password: "seller123",
      role: "SELLER",
      isActive: true,
    },
  });

  // Seed Seller Profile
  const sellerProfile = await prisma.seller.upsert({
    where: { userId: sellerUser.id },
    update: {},
    create: {
      userId: sellerUser.id,
      storeName: "MALIX Store",
      description: "Official store on MALIX MART",
      isApproved: true,
    },
  });

  // Seed Sample Products
  const sampleProducts = [
    {
      name: "Samsung Galaxy S24 Ultra",
      description: "Flagship smartphone with S-Pen, 200MP camera and AI features.",
      price: 349999,
      originalPrice: 389999,
      category: "Electronics",
      imageUrl: "/electronics.png",
      stock: 20,
      isApproved: true,
      sellerId: sellerProfile.id,
    },
    {
      name: "iPhone 15 Pro Max 256GB",
      description: "Titanium design, A17 Pro chip, Action button.",
      price: 449999,
      originalPrice: 489999,
      category: "Electronics",
      imageUrl: "/electronics.png",
      stock: 15,
      isApproved: true,
      sellerId: sellerProfile.id,
    },
    {
      name: "Nike Air Max 270 Sneakers",
      description: "Premium sports and lifestyle sneakers.",
      price: 24999,
      originalPrice: 29999,
      category: "Fashion",
      imageUrl: "/fashion.png",
      stock: 30,
      isApproved: true,
      sellerId: sellerProfile.id,
    },
    {
      name: "Sony WH-1000XM5 Headphones",
      description: "Industry-leading noise cancelling wireless headphones.",
      price: 89999,
      originalPrice: 104999,
      category: "Electronics",
      imageUrl: "/electronics.png",
      stock: 25,
      isApproved: true,
      sellerId: sellerProfile.id,
    },
    {
      name: "Philips XXL Digital Air Fryer",
      description: "Healthier cooking with Rapid Air technology.",
      price: 34999,
      originalPrice: 41999,
      category: "Home & Kitchen",
      imageUrl: "/home-kitchen.png",
      stock: 18,
      isApproved: true,
      sellerId: sellerProfile.id,
    },
    {
      name: "PlayStation 5 Console Digital",
      description: "Lightning fast loading with an ultra-high speed SSD.",
      price: 144999,
      originalPrice: 159999,
      category: "Gaming",
      imageUrl: "/gaming.png",
      stock: 10,
      isApproved: true,
      sellerId: sellerProfile.id,
    },
  ];

  for (const prod of sampleProducts) {
    const existing = await prisma.product.findFirst({ where: { name: prod.name } });
    if (!existing) {
      await prisma.product.create({ data: prod });
    }
  }

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
