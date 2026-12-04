import React from "react";
import { listClients } from "@/lib/clients-repository";
import { ClientsManagerClient } from "@/components/admin/ClientsManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminClientsPage() {
  const clients = await listClients(false);
  return <ClientsManagerClient initialClients={clients} />;
}
