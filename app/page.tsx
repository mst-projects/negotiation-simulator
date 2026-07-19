import { AccessGate } from "@/components/access-gate";
import { NegotiationApp } from "@/components/negotiation-app";
import { hasDemoAccess } from "@/lib/access-control";

export const dynamic = "force-dynamic";

export default async function Home() {
  if (!(await hasDemoAccess())) return <AccessGate />;
  return <NegotiationApp />;
}
