import { getPrisma } from "@/lib/db";
import type { InquiryMode, InquiryStatus } from "@prisma/client";

export interface CreateSubmissionInput {
  fullName: string;
  email: string;
  phone?: string;
  service?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
  mode: "contact" | "appointment";
}

export async function createSubmission(input: CreateSubmissionInput) {
  const prisma = getPrisma();
  if (!prisma) {
    return null;
  }

  const modeEnum: InquiryMode =
    input.mode === "appointment" ? "APPOINTMENT" : "CONTACT";

  return prisma.contactSubmission.create({
    data: {
      fullName: input.fullName,
      email: input.email,
      phone: input.phone || null,
      service: input.service || null,
      preferredDate: input.preferredDate || null,
      preferredTime: input.preferredTime || null,
      message: input.message || null,
      mode: modeEnum,
      status: "NEW",
      emailSent: false,
    },
  });
}

export async function markSubmissionEmailSent(id: string) {
  const prisma = getPrisma();
  if (!prisma) return;

  try {
    await prisma.contactSubmission.update({
      where: { id },
      data: { emailSent: true },
    });
  } catch (err) {
    console.error("Failed to mark submission emailSent:", err);
  }
}

export async function getSubmissionsAdmin(statusFilter?: string) {
  const prisma = getPrisma();
  if (!prisma) return [];

  const validStatuses: InquiryStatus[] = [
    "NEW",
    "CONTACTED",
    "SCHEDULED",
    "ARCHIVED",
  ];
  const where =
    statusFilter && validStatuses.includes(statusFilter as InquiryStatus)
      ? { status: statusFilter as InquiryStatus }
      : {};

  return prisma.contactSubmission.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
}

export async function getDashboardStats() {
  const prisma = getPrisma();
  if (!prisma) {
    return {
      dbConnected: false,
      totalSubmissions: 0,
      newSubmissions: 0,
      totalBlogs: 0,
      publishedBlogs: 0,
    };
  }

  try {
    const [totalSubmissions, newSubmissions, totalBlogs, publishedBlogs] =
      await Promise.all([
        prisma.contactSubmission.count(),
        prisma.contactSubmission.count({ where: { status: "NEW" } }),
        prisma.blogPost.count(),
        prisma.blogPost.count({ where: { published: true } }),
      ]);

    return {
      dbConnected: true,
      totalSubmissions,
      newSubmissions,
      totalBlogs,
      publishedBlogs,
    };
  } catch {
    return {
      dbConnected: false,
      totalSubmissions: 0,
      newSubmissions: 0,
      totalBlogs: 0,
      publishedBlogs: 0,
    };
  }
}
