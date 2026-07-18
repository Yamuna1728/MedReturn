import React from 'react';
import AppLayout from '@/components/AppLayout';

import BatchTable from './components/BatchTable';
import InventoryStats from './components/InventoryStats';

export default function InventoryManagementPage() {
  return (
    <AppLayout
      pageTitle="Inventory Management"
      pageSubtitle="Batch lifecycle tracking · RFID/QR registration · Health scoring"
    >
      <InventoryStats />
      <div className="mt-5">
        <BatchTable />
      </div>
    </AppLayout>
  );
}