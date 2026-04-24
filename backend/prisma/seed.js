const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('Admin@123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@powerbackup.com' },
    update: {},
    create: {
      email: 'admin@powerbackup.com',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN',
      isVerified: true,
    },
  });

  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'mini-ups' },
      update: {},
      create: { name: 'Mini UPS', slug: 'mini-ups', icon: '🔋' },
    }),
    prisma.category.upsert({
      where: { slug: 'desktop-ups' },
      update: {},
      create: { name: 'Desktop UPS', slug: 'desktop-ups', icon: '🖥️' },
    }),
    prisma.category.upsert({
      where: { slug: 'accessories' },
      update: {},
      create: { name: 'Accessories', slug: 'accessories', icon: '🔌' },
    }),
  ]);

  const miniUps = categories[0];
  const desktopUps = categories[1];
  const accessories = categories[2];

  await prisma.product.upsert({
    where: { slug: 'routerguard-mini-8800mah' },
    update: {},
    create: {
      name: 'RouterGuard Mini 8800mAh',
      slug: 'routerguard-mini-8800mah',
      description:
        'Compact 8800mAh power backup for routers and ONT devices. Keep your internet running during power cuts for up to 6 hours. Supports 12V/2A, 9V/2A, 5V/2A outputs.',
      price: 29.99,
      comparePrice: 39.99,
      images: [
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600',
        'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600',
      ],
      specs: {
        capacity: '8800mAh',
        outputs: '12V/2A, 9V/2A, 5V/2A USB',
        backupTime: 'Up to 6 hours',
        chargingTime: '4-5 hours',
        dimensions: '145 x 72 x 28mm',
        weight: '210g',
        compatibility: 'TP-Link, Netgear, D-Link, PTCL routers',
      },
      stock: 50,
      categoryId: miniUps.id,
    },
  });

  await prisma.product.upsert({
    where: { slug: 'routerguard-pro-10400mah' },
    update: {},
    create: {
      name: 'RouterGuard Pro 10400mAh',
      slug: 'routerguard-pro-10400mah',
      description:
        'Professional-grade 10400mAh router UPS with automatic switching. Zero downtime during power failures. Supports multiple router models with universal 12V/9V/5V outputs.',
      price: 49.99,
      comparePrice: 64.99,
      images: [
        'https://images.unsplash.com/photo-1605464315542-bda3e2f4e605?w=600',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600',
      ],
      specs: {
        capacity: '10400mAh',
        outputs: '12V/2A x2, 9V/2A, 5V/2.4A USB x2',
        backupTime: 'Up to 8 hours',
        chargingTime: '5-6 hours',
        dimensions: '162 x 80 x 32mm',
        weight: '265g',
        compatibility: 'Universal — all routers up to 24W',
      },
      stock: 35,
      categoryId: miniUps.id,
    },
  });

  await prisma.product.upsert({
    where: { slug: 'netpower-desktop-600va' },
    update: {},
    create: {
      name: 'NetPower Desktop 600VA',
      slug: 'netpower-desktop-600va',
      description:
        '600VA desktop UPS designed specifically for routers, modems, and network switches. Line-interactive topology with AVR for stable power output.',
      price: 89.99,
      comparePrice: 119.99,
      images: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
      ],
      specs: {
        capacity: '600VA / 360W',
        outputs: '4x IEC outlets, 2x USB 5V/2A',
        backupTime: 'Up to 4 hours (router load)',
        chargingTime: '6-8 hours',
        dimensions: '260 x 100 x 145mm',
        weight: '3.2kg',
        compatibility: 'All routers, modems, network switches',
      },
      stock: 20,
      categoryId: desktopUps.id,
    },
  });

  await prisma.product.upsert({
    where: { slug: 'dc-cable-pack-5' },
    update: {},
    create: {
      name: 'Universal DC Cable Pack (5 tips)',
      slug: 'dc-cable-pack-5',
      description:
        'Set of 5 universal DC adapter tips compatible with all RouterGuard power backup units. Fits barrel connectors 3.5mm, 4.0mm, 4.8mm, 5.5mm, and USB-C.',
      price: 9.99,
      images: [
        'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600',
      ],
      specs: {
        tips: '5 types included',
        compatibility: 'RouterGuard Mini & Pro series',
        cableLength: '1.2m',
        material: 'Copper core, PVC jacket',
      },
      stock: 100,
      categoryId: accessories.id,
    },
  });

  console.log('Seed complete. Admin:', admin.email);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
