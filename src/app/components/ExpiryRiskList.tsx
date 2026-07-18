import React from 'react';
import ExpiryRiskListClient from './ExpiryRiskListClient';

// Backend integration: GET /ai/expiry-risk → returns ranked list with AI risk scores
export const EXPIRY_RISK_DATA = [
  {
    id: 'risk-batch-ins2847',
    batchId: 'BATCH-INS-2847',
    medicine: 'Insulin Glargine 100U/mL',
    category: 'Biologics',
    riskScore: 94,
    daysRemaining: 4,
    quantity: 120,
    unit: 'vials',
    facility: 'Apollo City Hospital',
    aiSummary: 'High usage rate + cold chain breach detected — immediate redistribution advised',
    trend: 'rising' as const,
  },
  {
    id: 'risk-batch-vac1093',
    batchId: 'BATCH-VAC-1093',
    medicine: 'Hepatitis B Vaccine',
    category: 'Vaccine',
    riskScore: 87,
    daysRemaining: 9,
    quantity: 240,
    unit: 'doses',
    facility: 'Sunrise NGO Clinic',
    aiSummary: 'Usage rate below forecast — 180 doses likely to expire without intervention',
    trend: 'rising' as const,
  },
  {
    id: 'risk-batch-par5521',
    batchId: 'BATCH-PAR-5521',
    medicine: 'Paracetamol IV 1g/100mL',
    category: 'Analgesics',
    riskScore: 71,
    daysRemaining: 18,
    quantity: 800,
    unit: 'bags',
    facility: 'City Warehouse',
    aiSummary: 'Seasonal demand drop — 600 bags at risk, redistribution to 3 NGOs possible',
    trend: 'stable' as const,
  },
  {
    id: 'risk-batch-met3301',
    batchId: 'BATCH-MET-3301',
    medicine: 'Metformin 500mg Tablets',
    category: 'Antidiabetics',
    riskScore: 58,
    daysRemaining: 26,
    quantity: 5000,
    unit: 'tablets',
    facility: 'HealthFirst Pharmacy',
    aiSummary: 'Moderate risk — demand forecast stable, monitor weekly',
    trend: 'stable' as const,
  },
  {
    id: 'risk-batch-amx4412',
    batchId: 'BATCH-AMX-4412',
    medicine: 'Amoxicillin 250mg/5mL',
    category: 'Antibiotics',
    riskScore: 43,
    daysRemaining: 34,
    quantity: 350,
    unit: 'bottles',
    facility: 'Apollo City Hospital',
    aiSummary: 'Low risk — demand on track, no action required this week',
    trend: 'falling' as const,
  },
];

export default function ExpiryRiskList() {
  return <ExpiryRiskListClient data={EXPIRY_RISK_DATA} />;
}