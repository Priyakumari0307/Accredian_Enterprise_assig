import { EnquirySubmission } from "@/types";

// Keep submissions in a global variable to persist across hot reloads in development
const globalForDb = globalThis as unknown as {
  submissions: EnquirySubmission[];
};

export const submissions: EnquirySubmission[] = globalForDb.submissions || [];

if (process.env.NODE_ENV !== "production") {
  globalForDb.submissions = submissions;
}

// Helper methods
export function addSubmission(submission: Omit<EnquirySubmission, "id" | "createdAt">): EnquirySubmission {
  const newSubmission: EnquirySubmission = {
    ...submission,
    id: Math.random().toString(36).substring(2, 9),
    createdAt: new Date().toISOString(),
  };
  submissions.push(newSubmission);
  return newSubmission;
}

export function getSubmissions(): EnquirySubmission[] {
  // Return sorted by date descending (latest first)
  return [...submissions].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
