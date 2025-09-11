/* Seed a sample booking into the SQLite database */
const { PrismaClient } = require("@prisma/client");

async function main() {
  const prisma = new PrismaClient();
  try {
    const booking = await prisma.booking.create({
      data: {
        name: "Alice Example",
        email: "alice@example.com",
        date: new Date().toISOString(),
        time: "10:00 AM",
        message: "First seed booking",
      },
    });
    console.log("Seeded booking:", booking);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
