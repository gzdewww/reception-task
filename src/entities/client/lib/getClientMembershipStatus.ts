import type { Client, MembershipStatus } from "../model/types";
import { formatDate } from "@/shared/lib/date";

export function getClientMembershipStatus(
  client: Client,
  now: Date | string = new Date(),
): MembershipStatus {
  if (!client.membership) return "no membership";
  if (
    client.membership.visitsLeft !== null &&
    client.membership.visitsLeft <= 0
  ) {
    return "no visits";
  }

  const today = typeof now === "string" ? now : formatDate(now);
  return client.membership.endDate < today ? "expired" : "active";
}
