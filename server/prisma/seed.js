const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding data...');

  // Create Users
  const user1 = await prisma.user.create({
    data: {
      name: 'Alice Founder',
      username: 'alicefounder',
      email: 'alice@example.com',
      passwordHash: 'hashed_password_123',
      role: 'FOUNDER',
      virtualCreditBalance: 1000,
      profile: {
        create: {
          bio: 'Serial entrepreneur and tech enthusiast.',
          skills: ['Leadership', 'Marketing'],
          interests: ['AI', 'SaaS'],
        },
      },
    },
  });

  const user2 = await prisma.user.create({
    data: {
      name: 'Bob Investor',
      username: 'bobinvestor',
      email: 'bob@example.com',
      passwordHash: 'hashed_password_456',
      role: 'USER',
      virtualCreditBalance: 5000,
      profile: {
        create: {
          bio: 'Angel investor looking for the next big thing.',
          skills: ['Finance', 'Strategy'],
          interests: ['Fintech', 'Marketplaces'],
        },
      },
    },
  });

  const user3 = await prisma.user.create({
    data: {
      name: 'Charlie Dev',
      username: 'charliedev',
      email: 'charlie@example.com',
      passwordHash: 'hashed_password_789',
      role: 'USER',
      virtualCreditBalance: 200,
    },
  });

  // Create Startup
  const startup1 = await prisma.startup.create({
    data: {
      founderId: user1.id,
      title: 'AI Validation Platform',
      tagline: 'Validate your AI ideas instantly.',
      problemStatement: 'Founders waste time building AI tools nobody wants.',
      solution: 'A community driven validation platform with predictive metrics.',
      targetAudience: 'Indie hackers, startup founders.',
      category: 'SaaS',
      businessModel: 'Freemium',
      competitors: 'Product Hunt, BetaList',
      uniqueSellingProposition: 'Predictive scoring using community feedback.',
      mvpDescription: 'A simple web app to post ideas and get upvotes.',
      status: 'LIVE',
    },
  });

  // Tags
  const aiTag = await prisma.tag.create({ data: { name: 'AI' } });
  const saasTag = await prisma.tag.create({ data: { name: 'SaaS' } });

  await prisma.startupTag.createMany({
    data: [
      { startupId: startup1.id, tagId: aiTag.id },
      { startupId: startup1.id, tagId: saasTag.id },
    ],
  });

  // Vote
  await prisma.vote.create({
    data: {
      userId: user2.id,
      startupId: startup1.id,
      type: 'UPVOTE',
    },
  });

  // Investment
  await prisma.investment.create({
    data: {
      investorId: user2.id,
      startupId: startup1.id,
      amount: 1000,
    },
  });

  // Transaction
  await prisma.transaction.create({
    data: {
      userId: user2.id,
      amount: 1000,
      type: 'INVESTMENT',
      reference: startup1.id,
    },
  });

  // Feedback
  await prisma.feedback.create({
    data: {
      userId: user3.id,
      startupId: startup1.id,
      rating: 5,
      category: 'PRODUCT',
      comment: 'This looks very promising! Consider adding more details about the scoring mechanism.',
    },
  });

  // Comments
  const comment = await prisma.comment.create({
    data: {
      userId: user2.id,
      startupId: startup1.id,
      content: 'I love the predictive scoring idea.',
    },
  });

  await prisma.commentLike.create({
    data: {
      userId: user1.id,
      commentId: comment.id,
    },
  });

  // Follow
  await prisma.follow.create({
    data: {
      userId: user3.id,
      startupId: startup1.id,
    },
  });

  // Team Request
  await prisma.teamRequest.create({
    data: {
      userId: user3.id,
      startupId: startup1.id,
      requestedRole: 'Developer',
      skills: 'React, Node.js',
      message: 'I would love to help build the MVP.',
    },
  });

  // Notification
  await prisma.notification.create({
    data: {
      recipientId: user1.id,
      type: 'INFO',
      title: 'New Upvote',
      message: 'Your startup just got an upvote from bobinvestor!',
      relatedStartupId: startup1.id,
    },
  });

  // Startup Metric
  await prisma.startupMetric.create({
    data: {
      startupId: startup1.id,
      views: 100,
      votes: 1,
      virtualInvestment: 1000,
      investors: 1,
      followers: 1,
      comments: 1,
      feedbackCount: 1,
      validationScore: 85.5,
    },
  });

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
