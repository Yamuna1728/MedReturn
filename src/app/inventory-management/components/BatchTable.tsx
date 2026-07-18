'use client';

import React, { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown, ChevronsUpDown, Eye, ArrowRight, Trash2, QrCode, Download, Plus, CheckSquare, Square,  } from 'lucide-react';
import HealthScoreBar from '@/components/ui/HealthScoreBar';
import StatusBadge from '@/components/ui/StatusBadge';
import BatchDetailDrawer from './BatchDetailDrawer';
import { toast } from 'sonner';

// Backend integration: GET /inventory → returns paginated batch list
const BATCH_DATA = [
  {
    id: 'batch-ins-2847',
    batchId: 'BATCH-INS-2847',
    medicine: 'Insulin Glargine 100U/mL',
    brandName: 'Lantus',
    manufacturer: 'Sanofi India',
    category: 'Biologics',
    expiryDate: '2026-07-22',
    daysRemaining: 4,
    quantity: 120,
    unit: 'vials',
    healthScore: 43,
    storageTemp: '2–8°C',
    rfidTag: 'RF-A1F3-2847',
    qrCode: 'QR-INS-2847',
    status: 'expiring' as const,
    facility: 'Apollo City Hospital',
    coldChain: true,
    manufactureDate: '2024-07-22',
  },
  {
    id: 'batch-vac-1093',
    batchId: 'BATCH-VAC-1093',
    medicine: 'Hepatitis B Vaccine',
    brandName: 'Engerix-B',
    manufacturer: 'GSK India',
    category: 'Vaccine',
    expiryDate: '2026-07-27',
    daysRemaining: 9,
    quantity: 240,
    unit: 'doses',
    healthScore: 61,
    storageTemp: '2–8°C',
    rfidTag: 'RF-B2E7-1093',
    qrCode: 'QR-VAC-1093',
    status: 'expiring' as const,
    facility: 'Sunrise NGO Clinic',
    coldChain: true,
    manufactureDate: '2024-01-15',
  },
  {
    id: 'batch-par-5521',
    batchId: 'BATCH-PAR-5521',
    medicine: 'Paracetamol IV 1g/100mL',
    brandName: 'Perfalgan',
    manufacturer: 'Bristol-Myers Squibb',
    category: 'Analgesics',
    expiryDate: '2026-08-05',
    daysRemaining: 18,
    quantity: 800,
    unit: 'bags',
    healthScore: 78,
    storageTemp: '15–25°C',
    rfidTag: 'RF-C3D9-5521',
    qrCode: 'QR-PAR-5521',
    status: 'active' as const,
    facility: 'City Warehouse',
    coldChain: false,
    manufactureDate: '2024-08-05',
  },
  {
    id: 'batch-met-3301',
    batchId: 'BATCH-MET-3301',
    medicine: 'Metformin 500mg Tablets',
    brandName: 'Glycomet',
    manufacturer: 'USV Ltd',
    category: 'Antidiabetics',
    expiryDate: '2026-08-13',
    daysRemaining: 26,
    quantity: 5000,
    unit: 'tablets',
    healthScore: 84,
    storageTemp: '15–30°C',
    rfidTag: 'RF-D4F1-3301',
    qrCode: 'QR-MET-3301',
    status: 'active' as const,
    facility: 'HealthFirst Pharmacy',
    coldChain: false,
    manufactureDate: '2024-08-13',
  },
  {
    id: 'batch-amx-4412',
    batchId: 'BATCH-AMX-4412',
    medicine: 'Amoxicillin 250mg/5mL',
    brandName: 'Mox',
    manufacturer: 'Ranbaxy Labs',
    category: 'Antibiotics',
    expiryDate: '2026-08-21',
    daysRemaining: 34,
    quantity: 350,
    unit: 'bottles',
    healthScore: 91,
    storageTemp: '2–8°C (reconstituted)',
    rfidTag: 'RF-E5G2-4412',
    qrCode: 'QR-AMX-4412',
    status: 'active' as const,
    facility: 'Apollo City Hospital',
    coldChain: false,
    manufactureDate: '2024-08-21',
  },
  {
    id: 'batch-ond-7723',
    batchId: 'BATCH-OND-7723',
    medicine: 'Ondansetron 4mg Tablets',
    brandName: 'Emeset',
    manufacturer: 'Cipla Ltd',
    category: 'Antiemetics',
    expiryDate: '2026-09-10',
    daysRemaining: 54,
    quantity: 12,
    unit: 'strips',
    healthScore: 67,
    storageTemp: '15–30°C',
    rfidTag: 'RF-F6H3-7723',
    qrCode: 'QR-OND-7723',
    status: 'critical' as const,
    facility: 'Sunrise NGO Clinic',
    coldChain: false,
    manufactureDate: '2024-09-10',
  },
  {
    id: 'batch-azi-8834',
    batchId: 'BATCH-AZI-8834',
    medicine: 'Azithromycin 500mg',
    brandName: 'Azithral',
    manufacturer: 'Alembic Pharma',
    category: 'Antibiotics',
    expiryDate: '2026-10-05',
    daysRemaining: 79,
    quantity: 2400,
    unit: 'tablets',
    healthScore: 88,
    storageTemp: '15–30°C',
    rfidTag: 'RF-G7I4-8834',
    qrCode: 'QR-AZI-8834',
    status: 'active' as const,
    facility: 'Apollo City Hospital',
    coldChain: false,
    manufactureDate: '2024-10-05',
  },
  {
    id: 'batch-dex-9945',
    batchId: 'BATCH-DEX-9945',
    medicine: 'Dexamethasone 4mg/mL Inj',
    brandName: 'Decadron',
    manufacturer: 'Organon India',
    category: 'Corticosteroids',
    expiryDate: '2026-11-20',
    daysRemaining: 125,
    quantity: 180,
    unit: 'ampoules',
    healthScore: 95,
    storageTemp: '15–30°C',
    rfidTag: 'RF-H8J5-9945',
    qrCode: 'QR-DEX-9945',
    status: 'active' as const,
    facility: 'City Warehouse',
    coldChain: false,
    manufactureDate: '2023-11-20',
  },
  {
    id: 'batch-sal-1156',
    batchId: 'BATCH-SAL-1156',
    medicine: 'Salbutamol Inhaler 100mcg',
    brandName: 'Asthalin',
    manufacturer: 'Cipla Ltd',
    category: 'Bronchodilators',
    expiryDate: '2027-02-14',
    daysRemaining: 211,
    quantity: 96,
    unit: 'inhalers',
    healthScore: 82,
    storageTemp: '15–25°C',
    rfidTag: 'RF-I9K6-1156',
    qrCode: 'QR-SAL-1156',
    status: 'active' as const,
    facility: 'HealthFirst Pharmacy',
    coldChain: false,
    manufactureDate: '2024-02-14',
  },
  {
    id: 'batch-oms-2267',
    batchId: 'BATCH-OMS-2267',
    medicine: 'Omeprazole 20mg Capsules',
    brandName: 'Omez',
    manufacturer: 'Dr. Reddy\'s Labs',
    category: 'Gastro',
    expiryDate: '2027-03-30',
    daysRemaining: 255,
    quantity: 8000,
    unit: 'capsules',
    healthScore: 97,
    storageTemp: '15–30°C',
    rfidTag: 'RF-J0L7-2267',
    qrCode: 'QR-OMS-2267',
    status: 'active' as const,
    facility: 'Apollo City Hospital',
    coldChain: false,
    manufactureDate: '2025-03-30',
  },
  {
    id: 'batch-lip-3378',
    batchId: 'BATCH-LIP-3378',
    medicine: 'Lisinopril 10mg Tablets',
    brandName: 'Listril',
    manufacturer: 'Torrent Pharma',
    category: 'Antihypertensives',
    expiryDate: '2027-05-15',
    daysRemaining: 301,
    quantity: 3600,
    unit: 'tablets',
    healthScore: 93,
    storageTemp: '15–30°C',
    rfidTag: 'RF-K1M8-3378',
    qrCode: 'QR-LIP-3378',
    status: 'transferred' as const,
    facility: 'Sunrise NGO Clinic',
    coldChain: false,
    manufactureDate: '2025-05-15',
  },
  {
    id: 'batch-cef-4489',
    batchId: 'BATCH-CEF-4489',
    medicine: 'Ceftriaxone 1g Inj',
    brandName: 'Monocef',
    manufacturer: 'Aristo Pharma',
    category: 'Antibiotics',
    expiryDate: '2026-07-20',
    daysRemaining: 2,
    quantity: 60,
    unit: 'vials',
    healthScore: 22,
    storageTemp: '2–8°C',
    rfidTag: 'RF-L2N9-4489',
    qrCode: 'QR-CEF-4489',
    status: 'critical' as const,
    facility: 'Apollo City Hospital',
    coldChain: true,
    manufactureDate: '2024-01-20',
  },
];

type SortKey = 'medicine' | 'expiryDate' | 'daysRemaining' | 'quantity' | 'healthScore';
type SortDir = 'asc' | 'desc';
type FilterTab = 'all' | 'active' | 'expiring' | 'critical' | 'transferred';

const STATUS_BADGE_MAP: Record<string, { variant: 'active' | 'warning' | 'danger' | 'info' | 'muted'; label: string }> = {
  active: { variant: 'active', label: 'Active' },
  expiring: { variant: 'warning', label: 'Expiring' },
  critical: { variant: 'danger', label: 'Critical' },
  transferred: { variant: 'info', label: 'Transferred' },
  discarded: { variant: 'muted', label: 'Discarded' },
};

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Batches' },
  { id: 'active', label: 'Active' },
  { id: 'expiring', label: 'Expiring' },
  { id: 'critical', label: 'Critical' },
  { id: 'transferred', label: 'Transferred' },
];

const ITEMS_PER_PAGE_OPTIONS = [10, 25, 50];

export default function BatchTable() {
  const [search, setSearch] = useState('');
  const [filterTab, setFilterTab] = useState<FilterTab>('all');
  const [sortKey, setSortKey] = useState<SortKey>('daysRemaining');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [drawerBatch, setDrawerBatch] = useState<(typeof BATCH_DATA)[0] | null>(null);

  const filtered = useMemo(() => {
    let data = BATCH_DATA;
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        (b) =>
          b.medicine.toLowerCase().includes(q) ||
          b.batchId.toLowerCase().includes(q) ||
          b.manufacturer.toLowerCase().includes(q) ||
          b.rfidTag.toLowerCase().includes(q) ||
          b.facility.toLowerCase().includes(q)
      );
    }
    if (filterTab !== 'all') {
      data = data.filter((b) => b.status === filterTab);
    }
    data = [...data].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'number' && typeof bv === 'number') {
        return sortDir === 'asc' ? av - bv : bv - av;
      }
      return sortDir === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
    return data;
  }, [search, filterTab, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const allSelected = paginated.length > 0 && paginated.every((b) => selectedIds.has(b.id));

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const toggleSelect = (id: string) => {
    const next = new Set(selectedIds);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelectedIds(next);
  };

  const toggleAll = () => {
    if (allSelected) {
      const next = new Set(selectedIds);
      paginated.forEach((b) => next.delete(b.id));
      setSelectedIds(next);
    } else {
      const next = new Set(selectedIds);
      paginated.forEach((b) => next.add(b.id));
      setSelectedIds(next);
    }
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ChevronsUpDown size={12} className="text-muted-foreground ml-1" />;
    return sortDir === 'asc' ? <ChevronUp size={12} className="text-primary ml-1" /> : <ChevronDown size={12} className="text-primary ml-1" />;
  };

  const handleBulkDelete = () => {
    toast.error(`${selectedIds.size} batch(es) marked for discard — pending approval`, { duration: 4000 });
    setSelectedIds(new Set());
  };

  const handleBulkTransfer = () => {
    toast.success(`${selectedIds.size} batch(es) queued for redistribution search`, { duration: 3000 });
    setSelectedIds(new Set());
  };

  return (
    <div className="card overflow-hidden">
      {/* Toolbar */}
      <div className="p-4 border-b border-border space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          {/* Search */}
          <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2 flex-1 min-w-[200px] max-w-sm border border-transparent focus-within:border-primary focus-within:bg-card transition-all">
            <Search size={14} className="text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              placeholder="Search by name, batch ID, RFID, facility..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              className="btn-secondary text-xs py-2"
              onClick={() => toast.info('Export initiated — CSV download starting', { duration: 2000 })}
            >
              <Download size={13} />
              Export
            </button>
            <button
              className="btn-primary text-xs py-2"
              onClick={() => toast.info('Batch registration form — connect to POST /batch', { duration: 2000 })}
            >
              <Plus size={13} />
              Register Batch
            </button>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-1 flex-wrap">
          {FILTER_TABS.map((tab) => {
            const count = tab.id === 'all' ? BATCH_DATA.length : BATCH_DATA.filter((b) => b.status === tab.id).length;
            return (
              <button
                key={`filter-tab-${tab.id}`}
                onClick={() => { setFilterTab(tab.id); setPage(1); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150 ${
                  filterTab === tab.id
                    ? 'bg-primary text-white border-primary' :'bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
                }`}
              >
                {tab.label}
                <span className={`px-1.5 py-0.5 rounded-full text-xs ${filterTab === tab.id ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bulk Action Bar */}
      {selectedIds.size > 0 && (
        <div className="px-4 py-2.5 bg-primary/8 border-b border-primary/20 flex items-center gap-3 slide-up">
          <span className="text-sm font-semibold text-primary">{selectedIds.size} batch(es) selected</span>
          <div className="flex items-center gap-2 ml-auto">
            <button onClick={handleBulkTransfer} className="btn-secondary text-xs py-1.5">
              <ArrowRight size={12} />
              Initiate Transfer
            </button>
            <button onClick={handleBulkDelete} className="btn-danger text-xs py-1.5">
              <Trash2 size={12} />
              Mark Discard
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[1100px]">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="px-4 py-3 text-left w-10">
                <button onClick={toggleAll} className="text-muted-foreground hover:text-foreground transition-colors">
                  {allSelected ? <CheckSquare size={15} className="text-primary" /> : <Square size={15} />}
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('medicine')}
                  className="flex items-center text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-foreground transition-colors"
                >
                  Medicine / Batch <SortIcon col="medicine" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Manufacturer</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('expiryDate')}
                  className="flex items-center text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-foreground transition-colors"
                >
                  Expiry <SortIcon col="expiryDate" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('quantity')}
                  className="flex items-center text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-foreground transition-colors"
                >
                  Qty <SortIcon col="quantity" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('healthScore')}
                  className="flex items-center text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-foreground transition-colors"
                >
                  Health Score <SortIcon col="healthScore" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Storage</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">RFID Tag</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={11} className="px-4 py-16 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                      <Search size={20} className="text-muted-foreground" />
                    </div>
                    <p className="text-sm font-semibold text-foreground">No batches found</p>
                    <p className="text-xs text-muted-foreground">Try adjusting your search or filter criteria</p>
                  </div>
                </td>
              </tr>
            ) : (
              paginated.map((batch) => {
                const statusCfg = STATUS_BADGE_MAP[batch.status];
                const isSelected = selectedIds.has(batch.id);
                const daysBadge =
                  batch.daysRemaining <= 7
                    ? 'text-danger font-bold'
                    : batch.daysRemaining <= 30
                    ? 'text-warning-foreground font-semibold'
                    : 'text-muted-foreground';

                return (
                  <tr
                    key={batch.id}
                    className={`row-hover transition-colors ${isSelected ? 'bg-primary/5' : ''}`}
                  >
                    <td className="px-4 py-3">
                      <button onClick={() => toggleSelect(batch.id)} className="text-muted-foreground hover:text-foreground transition-colors">
                        {isSelected ? <CheckSquare size={15} className="text-primary" /> : <Square size={15} />}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-semibold text-foreground leading-tight">{batch.medicine}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="font-mono text-xs text-muted-foreground">{batch.batchId}</span>
                        {batch.coldChain && (
                          <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-info-bg text-info-foreground">❄ Cold</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-foreground">{batch.manufacturer}</p>
                      <p className="text-xs text-muted-foreground">{batch.brandName}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge-muted text-xs">{batch.category}</span>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-foreground tabular-nums">{batch.expiryDate}</p>
                      <p className={`text-xs tabular-nums ${daysBadge}`}>{batch.daysRemaining}d remaining</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-semibold tabular-nums text-foreground">{batch.quantity.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{batch.unit}</p>
                    </td>
                    <td className="px-4 py-3 min-w-[120px]">
                      <HealthScoreBar score={batch.healthScore} size="sm" />
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs font-mono text-foreground">{batch.storageTemp}</p>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <QrCode size={11} className="text-muted-foreground" />
                        <span className="font-mono text-xs text-muted-foreground">{batch.rfidTag}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge variant={statusCfg.variant} label={statusCfg.label} dot />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setDrawerBatch(batch)}
                          className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors scale-press"
                          title="View batch details"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => toast.success(`Transfer initiated for ${batch.batchId}`, { duration: 2000 })}
                          className="p-1.5 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors scale-press"
                          title="Initiate transfer"
                        >
                          <ArrowRight size={14} />
                        </button>
                        <button
                          onClick={() => toast.error(`Discard request for ${batch.batchId} — pending approval`, { duration: 3000 })}
                          className="p-1.5 rounded-lg hover:bg-danger-bg text-muted-foreground hover:text-danger transition-colors scale-press"
                          title="Mark for discard — requires approval"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      {/* Show actions always for accessibility */}
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setDrawerBatch(batch)}
                          className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors scale-press"
                          title="View batch details"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => toast.success(`Transfer initiated for ${batch.batchId}`, { duration: 2000 })}
                          className="p-1.5 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors scale-press"
                          title="Initiate transfer"
                        >
                          <ArrowRight size={14} />
                        </button>
                        <button
                          onClick={() => toast.error(`Discard request for ${batch.batchId} — pending approval`, { duration: 3000 })}
                          className="p-1.5 rounded-lg hover:bg-danger-bg text-muted-foreground hover:text-danger transition-colors scale-press"
                          title="Mark for discard — requires approval"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-4 py-3 border-t border-border flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">
            Showing {Math.min((page - 1) * itemsPerPage + 1, filtered.length)}–{Math.min(page * itemsPerPage, filtered.length)} of {filtered.length} batches
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-muted-foreground">Per page:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => { setItemsPerPage(Number(e.target.value)); setPage(1); }}
              className="text-xs border border-border rounded-md px-2 py-1 bg-card text-foreground outline-none focus:border-primary"
            >
              {ITEMS_PER_PAGE_OPTIONS.map((opt) => (
                <option key={`ipp-${opt}`} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(1)}
            disabled={page === 1}
            className="px-2 py-1.5 rounded-lg text-xs font-medium border border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            «
          </button>
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            ‹
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
            .reduce<(number | string)[]>((acc, p, idx, arr) => {
              if (idx > 0 && typeof arr[idx - 1] === 'number' && (p as number) - (arr[idx - 1] as number) > 1) acc.push('...');
              acc.push(p);
              return acc;
            }, [])
            .map((p, idx) =>
              p === '...' ? (
                <span key={`ellipsis-${idx}`} className="px-1.5 text-xs text-muted-foreground">…</span>
              ) : (
                <button
                  key={`page-${p}`}
                  onClick={() => setPage(p as number)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    page === p
                      ? 'bg-primary text-white border-primary' :'border-border hover:bg-muted text-foreground'
                  }`}
                >
                  {p}
                </button>
              )
            )}
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            ›
          </button>
          <button
            onClick={() => setPage(totalPages)}
            disabled={page === totalPages}
            className="px-2 py-1.5 rounded-lg text-xs font-medium border border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            »
          </button>
        </div>
      </div>

      {/* Batch Detail Drawer */}
      {drawerBatch && (
        <BatchDetailDrawer batch={drawerBatch} onClose={() => setDrawerBatch(null)} />
      )}
    </div>
  );
}