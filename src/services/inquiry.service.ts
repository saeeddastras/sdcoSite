import { prisma } from "@/lib/prisma";
import type { Inquiry, Prisma } from "@prisma/client";
import type { z } from "zod";
import type { inquiryCreateSchema, inquiryUpdateSchema } from "@/lib/validators";

export async function createInquiry(
  data: z.infer<typeof inquiryCreateSchema>
): Promise<Inquiry> {
  return prisma.inquiry.create({
    data: {
      name: data.name,
      contactInfo: data.contactInfo,
      projectType: data.projectType,
      budget: data.budget,
      message: data.message,
      ...(data.estimatorData ? { estimatorData: data.estimatorData as Prisma.InputJsonValue } : {}),
      status: "NEW",
      isRead: false,
    },
  });
}

export async function getInquiriesAdmin(limit?: number): Promise<Inquiry[]> {
  try {
    return await prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
      ...(limit ? { take: limit } : {}),
    });
  } catch {
    return [];
  }
}

export async function updateInquiry(
  id: number,
  data: z.infer<typeof inquiryUpdateSchema>
): Promise<Inquiry> {
  return prisma.inquiry.update({
    where: { id },
    data: {
      ...(data.status !== undefined ? { status: data.status } : {}),
      ...(data.isRead !== undefined ? { isRead: data.isRead } : {}),
    },
  });
}

export async function deleteInquiry(id: number): Promise<void> {
  await prisma.inquiry.delete({ where: { id } });
}

export async function countUnreadInquiries(): Promise<number> {
  try {
    return await prisma.inquiry.count({ where: { isRead: false } });
  } catch {
    return 0;
  }
}
