import { prisma } from "@/prisma";

async function seed() {
  await prisma.user.createMany({
    data: [
      {
        name: "Cristiano Ronaldo",
        email: "cr7@gmail.com",
      },
      {
        name: "Lionel Messi",
        email: "messi@gmail.com",
      },
      {
        name: "Rogério Ceni",
        email: "ceni@gmail.com",
      },
    ],
  });
}

seed().then(() => {
  console.log("Database Seeded!");
  prisma.$disconnect();
});
