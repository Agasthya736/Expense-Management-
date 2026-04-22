import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create a sample company
  const company = await prisma.company.upsert({
    where: { id: 'default-company' },
    update: {},
    create: {
      id: 'default-company',
      name: 'Acme Corporation',
    },
  });

  console.log('✅ Created company:', company.name);

  // Hash password for all users
  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@acme.com' },
    update: {},
    create: {
      email: 'admin@acme.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN',
      companyId: company.id,
    },
  });

  console.log('✅ Created admin user:', admin.email);

  // Create manager users
  const manager1 = await prisma.user.upsert({
    where: { email: 'manager@acme.com' },
    update: {},
    create: {
      email: 'manager@acme.com',
      password: hashedPassword,
      firstName: 'John',
      lastName: 'Manager',
      role: 'MANAGER',
      companyId: company.id,
    },
  });

  const manager2 = await prisma.user.upsert({
    where: { email: 'sarah.manager@acme.com' },
    update: {},
    create: {
      email: 'sarah.manager@acme.com',
      password: hashedPassword,
      firstName: 'Sarah',
      lastName: 'Johnson',
      role: 'MANAGER',
      companyId: company.id,
    },
  });

  console.log('✅ Created managers:', manager1.email, manager2.email);

  // Create employee users
  const employees = await Promise.all([
    prisma.user.upsert({
      where: { email: 'employee@acme.com' },
      update: {},
      create: {
        email: 'employee@acme.com',
        password: hashedPassword,
        firstName: 'Alice',
        lastName: 'Smith',
        role: 'EMPLOYEE',
        companyId: company.id,
      },
    }),
    prisma.user.upsert({
      where: { email: 'bob.employee@acme.com' },
      update: {},
      create: {
        email: 'bob.employee@acme.com',
        password: hashedPassword,
        firstName: 'Bob',
        lastName: 'Williams',
        role: 'EMPLOYEE',
        companyId: company.id,
      },
    }),
    prisma.user.upsert({
      where: { email: 'charlie.employee@acme.com' },
      update: {},
      create: {
        email: 'charlie.employee@acme.com',
        password: hashedPassword,
        firstName: 'Charlie',
        lastName: 'Davis',
        role: 'EMPLOYEE',
        companyId: company.id,
      },
    }),
  ]);

  console.log('✅ Created employees:', employees.map(e => e.email).join(', '));

  // Create approval rules
  const rules = await Promise.all([
    prisma.approvalRule.create({
      data: {
        name: 'Small Expenses (< $500)',
        minAmount: 0,
        maxAmount: 500,
        approverRole: 'MANAGER',
        requiredApprovals: 1,
        companyId: company.id,
        approverId: manager1.id,
      },
    }),
    prisma.approvalRule.create({
      data: {
        name: 'Medium Expenses ($500 - $2000)',
        minAmount: 500,
        maxAmount: 2000,
        approverRole: 'MANAGER',
        requiredApprovals: 1,
        companyId: company.id,
        approverId: manager2.id,
      },
    }),
    prisma.approvalRule.create({
      data: {
        name: 'Large Expenses (> $2000)',
        minAmount: 2000,
        maxAmount: null,
        approverRole: 'ADMIN',
        requiredApprovals: 1,
        companyId: company.id,
        approverId: admin.id,
      },
    }),
  ]);

  console.log('✅ Created approval rules:', rules.length);

  // Create sample expenses
  const expense1 = await prisma.expense.create({
    data: {
      amount: 250,
      category: 'Office Supplies',
      description: 'Purchased office chairs and desk accessories',
      expenseDate: new Date('2024-01-15'),
      status: 'PENDING',
      submittedAt: new Date(),
      userId: employees[0].id,
      companyId: company.id,
    },
  });

  await prisma.approval.create({
    data: {
      expenseId: expense1.id,
      approverId: manager1.id,
      status: 'PENDING',
    },
  });

  const expense2 = await prisma.expense.create({
    data: {
      amount: 1200,
      category: 'Travel',
      description: 'Business trip to New York - flights and hotel',
      expenseDate: new Date('2024-01-20'),
      status: 'APPROVED',
      submittedAt: new Date('2024-01-21'),
      userId: employees[1].id,
      companyId: company.id,
    },
  });

  await prisma.approval.create({
    data: {
      expenseId: expense2.id,
      approverId: manager2.id,
      status: 'APPROVED',
      approvedAt: new Date('2024-01-22'),
      comments: 'Approved for quarterly business review',
    },
  });

  const expense3 = await prisma.expense.create({
    data: {
      amount: 3500,
      category: 'Equipment',
      description: 'New MacBook Pro for development work',
      expenseDate: new Date('2024-01-25'),
      status: 'PENDING',
      submittedAt: new Date(),
      userId: employees[2].id,
      companyId: company.id,
    },
  });

  await prisma.approval.create({
    data: {
      expenseId: expense3.id,
      approverId: admin.id,
      status: 'PENDING',
    },
  });

  console.log('✅ Created sample expenses: 3');

  console.log('\n🎉 Database seeding completed!');
  console.log('\n📧 Login credentials (all passwords: password123):');
  console.log('   Admin:    admin@acme.com');
  console.log('   Manager:  manager@acme.com');
  console.log('   Employee: employee@acme.com');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
