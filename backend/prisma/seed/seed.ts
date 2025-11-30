import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const salt = await bcrypt.genSalt();
  const hashedPassword = await bcrypt.hash('password123', salt);

  await prisma.admin.create({
    data: {
      firstName: 'Admin',
      lastName: 'Admin',
      email: 'admin@example.com',
      birthDate: '1980-01-01T00:00:00Z',
      gender: 'Male',
      password: hashedPassword,
    },
  });

  await prisma.employee.createMany({
    data: [
      {
        firstName: 'Ani',
        lastName: 'Nuraini',
        email: 'ani.nuraini@example.com',
        phoneNumber: '1234567890',
        address: 'Sukabumi, Jawa Barat',
        gender: 'Female',
      },
      {
        firstName: 'Budi',
        lastName: 'Syahbudi',
        email: 'budi.syahbudi@example.com',
        phoneNumber: '1234567890',
        address: 'Cirebon, Jawa Barat',
        gender: 'Male',
      },
      {
        firstName: 'Cecep',
        lastName: 'Surecep',
        email: 'cecep.surecep@example.com',
        phoneNumber: '1234567890',
        address: 'Bandung, Jawa Barat',
        gender: 'Male',
      },
    ]
  });

  console.log('Seeding completed.');
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });