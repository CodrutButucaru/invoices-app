const { PrismaClient, Prisma } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  const password = bcrypt.hashSync('password123', 10);

  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: { email: 'test@example.com', password, name: 'Test User' },
  });

  const vendors = ['Acme', 'Globex', 'Soylent', 'Initech', 'Umbrella', 'Stark', 'Wayne'];

  const data = Array.from({ length: 10 }).map((_, i) => ({
    vendorName: vendors[i % vendors.length],
    amount: new Prisma.Decimal((Math.random() * 900 + 100).toFixed(2)),
    dueDate: new Date(Date.now() + (i - 3) * 86400000),
    description: `Invoice #${i + 1}`,
    paid: i % 3 === 0,
    userId: user.id,
  }));

  await prisma.invoice.createMany({ data });
  console.log('Seed OK. Login: test@example.com / password123');
}

main().catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
