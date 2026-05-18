import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 开始添加测试账号...');

  // 6个测试账号（5个普通用户 + 1个管理员）
  const users = [
    {
      email: 'zhang@example.com',
      nickname: '用户张',
      password: 'pass123',
      role: 'user',
    },
    {
      email: 'li@example.com',
      nickname: '用户李',
      password: 'pass456',
      role: 'user',
    },
    {
      email: 'chen@example.com',
      nickname: '用户陈',
      password: 'pass789',
      role: 'user',
    },
    {
      email: 'wang@example.com',
      nickname: '用户王',
      password: 'pass111',
      role: 'user',
    },
    {
      email: 'zhao@example.com',
      nickname: '用户赵',
      password: 'pass222',
      role: 'user',
    },
    {
      email: 'admin@example.com',
      nickname: '管理员',
      password: 'admin888',
      role: 'admin',
    },
  ];

  for (const userData of users) {
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {
        nickname: userData.nickname,
        password: userData.password,
        role: userData.role,
      },
      create: userData,
    });
    console.log(`✅ 创建用户: ${user.nickname} (${user.email})`);
  }

  console.log('\n📋 测试账号信息：');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('👤 普通用户账号 (5个)');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('1️⃣  用户张');
  console.log('   邮箱: zhang@example.com');
  console.log('   密码: pass123');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('2️⃣  用户李');
  console.log('   邮箱: li@example.com');
  console.log('   密码: pass456');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('3️⃣  用户陈');
  console.log('   邮箱: chen@example.com');
  console.log('   密码: pass789');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('4️⃣  用户王');
  console.log('   邮箱: wang@example.com');
  console.log('   密码: pass111');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('5️⃣  用户赵');
  console.log('   邮箱: zhao@example.com');
  console.log('   密码: pass222');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('👑 管理员账号 (1个)');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('6️⃣  管理员');
  console.log('   邮箱: admin@example.com');
  console.log('   密码: admin888');
  console.log('   权限: 管理教案、查看评分细则');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
