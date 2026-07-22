import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const distributor = await prisma.distributor.upsert({
    where: { code: 'DIST-001' },
    update: {},
    create: {
      code: 'DIST-001',
      name: 'Default Distributor',
      email: 'distributor@example.com'
    }
  });

  const questionnaire = await prisma.questionnaire.create({
    data: {
      title: 'Initial Profiling Questionnaire',
      description: 'Bootstrap questionnaire for initial setup',
      version: 1
    }
  });

  await prisma.master.createMany({
    data: [
      {
        category: 'DISTRIBUTOR_TIER',
        key: 'TIER_1',
        value: 'Tier 1'
      },
      {
        category: 'DISTRIBUTOR_TIER',
        key: 'TIER_2',
        value: 'Tier 2'
      }
    ],
    skipDuplicates: true
  });

  await prisma.response.create({
    data: {
      distributorId: distributor.id,
      questionnaireId: questionnaire.id,
      payload: {
        status: 'seeded',
        notes: 'Initial seeded response record'
      }
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error: unknown) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
