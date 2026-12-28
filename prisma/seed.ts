import { PrismaClient, UserRole, ArticleStatus, InquiryStatus } from "@prisma/client";
import bcrypt from "bcryptjs";
import { SAMPLE_ARTICLES, SAMPLE_CATEGORIES } from "../src/lib/sample-data";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = (process.env.SEED_ADMIN_EMAIL || "admin@nikamarticles.in").toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "ChangeMe@2026";
  const adminName = process.env.SEED_ADMIN_NAME || "CA Rohan Nikam";

  const adminHash = await bcrypt.hash(adminPassword, 10);
  const demoUserHash = await bcrypt.hash("Reader@2026", 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: adminName, role: UserRole.ADMIN },
    create: {
      name: adminName,
      email: adminEmail,
      passwordHash: adminHash,
      role: UserRole.ADMIN,
      designation: "FCA, Managing Partner — Taxation & Assurance",
      bio: "Fellow Chartered Accountant advising mid-market enterprises, founders, and finance teams on direct tax strategy, GST compliance, statutory audits, and Ind AS transition.",
    },
  });

  await prisma.user.upsert({
    where: { email: "reader@nikamarticles.in" },
    update: {},
    create: {
      name: "Ananya Deshmukh",
      email: "reader@nikamarticles.in",
      passwordHash: demoUserHash,
      role: UserRole.USER,
      designation: "Finance Controller",
      bio: "Chartered Accountant and regular reader focused on corporate tax and financial reporting.",
    },
  });

  const categoryMap = new Map<string, string>();
  for (const cat of SAMPLE_CATEGORIES) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        accentColor: cat.accentColor,
        displayOrder: cat.displayOrder,
      },
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        accentColor: cat.accentColor,
        displayOrder: cat.displayOrder,
      },
    });
    categoryMap.set(cat.slug, record.id);
  }

  for (const article of SAMPLE_ARTICLES) {
    const categoryId = categoryMap.get(article.category.slug);
    if (!categoryId) continue;

    const tagConnects = [];
    for (const tag of article.tags) {
      const savedTag = await prisma.tag.upsert({
        where: { slug: tag.slug },
        update: { name: tag.name },
        create: { name: tag.name, slug: tag.slug },
      });
      tagConnects.push({ id: savedTag.id });
    }

    await prisma.article.upsert({
      where: { slug: article.slug },
      update: {},
      create: {
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        content: article.content,
        coverImage: article.coverImage,
        status: ArticleStatus.PUBLISHED,
        featured: article.featured,
        readingTimeMinutes: article.readingTimeMinutes,
        viewsCount: article.viewsCount,
        publishedAt: article.publishedAt ? new Date(article.publishedAt) : new Date(),
        authorId: admin.id,
        categoryId,
        tags: { connect: tagConnects },
      },
    });
  }

  await prisma.newsletterSubscriber.upsert({
    where: { email: "cfo.brief@example.in" },
    update: {},
    create: {
      email: "cfo.brief@example.in",
      name: "Vikram Kulkarni",
      active: true,
    },
  });

  const existingInquiries = await prisma.contactInquiry.count();
  if (existingInquiries === 0) {
    await prisma.contactInquiry.create({
      data: {
        name: "Priya Nair",
        email: "priya.nair@example.in",
        subject: "GST Annual Return (GSTR-9/9C) Review Inquiry",
        message:
          "We would like to request a consultation for our FY GST reconciliation and GSTR-9C certification before the filing deadline.",
        status: InquiryStatus.NEW,
      },
    });
  }

  console.log(`Seed complete! Admin login: ${adminEmail}`);
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
