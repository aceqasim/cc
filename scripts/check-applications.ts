import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  try {
    console.log('Testing database connection...');
    
    // Test database connection
    await prisma.$connect();
    console.log('✅ Successfully connected to the database');
    
    // Count existing applications
    const count = await prisma.application.count();
    console.log(`📊 Total applications in database: ${count}`);
    
    // List the 5 most recent applications
    if (count > 0) {
      console.log('\n📝 Recent applications:');
      const recentApps = await prisma.application.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          status: true,
          createdAt: true
        }
      });
      
      console.table(recentApps);
    }
    
  } catch (error) {
    console.error('❌ Error connecting to the database:');
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
