import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Admin user
  const adminPassword = await bcrypt.hash("admin123", 12);
  const admin = await db.user.upsert({
    where: { email: "noorullahmasih1098@gmail.com@gmail.com" },
    update: {},
    create: {
      name: "AMS Star Admin",
      email: "noorullahmasih1098@gmail.com",
      phone: "8050195311",
      password: adminPassword,
      role: "ADMIN",
      isActive: true,
    },
  });
  console.log("Admin created:", admin.email);

  // Default categories
  const categories = [
    { name: "Refrigerators", slug: "refrigerators", sortOrder: 1 },
    { name: "Washing Machines", slug: "washing-machines", sortOrder: 2 },
    { name: "Microwave Ovens", slug: "microwave-ovens", sortOrder: 3 },
    { name: "Spare Parts", slug: "spare-parts", sortOrder: 4 },
    { name: "Accessories", slug: "accessories", sortOrder: 5 },
  ];

  for (const cat of categories) {
    await db.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: { ...cat, isActive: true },
    });
  }
  console.log("Categories seeded");

  // Default settings
  const defaultSettings = [
    { key: "businessName", value: "AMS Star Home Appliances" },
    { key: "businessPhone", value: "8050195311" },
    { key: "businessWhatsApp", value: "+918050195311" },
    { key: "businessEmail", value: "noorullahmasih1098@gmail.com" },
    { key: "businessAddress", value: "Bengaluru, Karnataka - 560001" },
    { key: "tagline", value: "Bengaluru's Trusted Appliance Repair Specialists"
},
    { key: "serviceChargeRefrigerator", value: "300" },
    { key: "serviceChargeWashingMachine", value: "350" },
    { key: "serviceChargeMicrowaveOven", value: "250" },
  ];

  for (const setting of defaultSettings) {
    await db.setting.upsert({
      where: { key: setting.key },
      update: {},
      create: setting,
    });
  }
  console.log("Settings seeded");

  console.log("Seeding complete!");
  console.log("Admin login: noorullahmasih1098@gmail.com / admin123");
}

main()
  .catch(console.error)
  .finally(() => db.$disconnect());
