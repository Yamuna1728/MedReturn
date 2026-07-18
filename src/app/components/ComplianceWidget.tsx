'use client';

import React, { useState } from 'react';
import { ShieldCheck, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

// Backend integration: POST /compliance/check → returns { allowed, score, reasons[] }
const COMPLIANCE_RESULT = {
  allowed: true,
  score: 91,
  transfer: {
    from: 'Apollo City Hospital',
    to: 'Sunrise NGO Clinic',
    medicine: 'Insulin Glargine 100U/mL',
    batchId: 'BATCH-INS-2847',
    quantity: 500,
    unit: 'vials',
  },
  checks: [
    { id: 'chk-expiry', rule: 'Batch not expired', passed: true, reason: 'Expiry: 2027-03-15 — 605 days remaining' },
    { id: 'chk-cold', rule: 'Cold chain maintained', passed: true, reason: 'All readings within 2–8°C for 72h' },
    { id: 'chk-qty', rule: 'Minimum quantity met', passed: true, reason: '500 vials ≥ minimum 50 vials' },
    { id: 'chk-dest', rule: 'Destination licensed', passed: true, reason: 'Sunrise NGO — Pharmacy License #MH-2024-0891' },
    { id: 'chk-recall', rule: 'No active recall', passed: true, reason: 'No recall orders for this batch' },
    { id: 'chk-quarantine', rule: 'Not in quarantine', passed: false, reason: 'Batch flagged for quality review until 2026-07-20' },
  ],
};

export default function ComplianceWidget() {
  const [isProcessing, setIsProcessing] = useState(false);

  const passedCount = COMPLIANCE_RESULT?.checks?.filter((c) => c?.passed)?.length;
  const totalCount = COMPLIANCE_RESULT?.checks?.length;

  const handleProcess = async () => {
    setIsProcessing(true);
    // Backend integration: POST /transfer → creates transfer request
    await new Promise((r) => setTimeout(r, 1800));
    setIsProcessing(false);
    toast?.warning('Transfer queued for manual review — 1 compliance check failed', {
      duration: 5000,
      icon: '⚠️',
    });
  };

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} className="text-primary" />
          <h2 className="text-base font-semibold text-foreground">Compliance Engine</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold tabular-nums text-foreground">{COMPLIANCE_RESULT?.score}%</span>
          {COMPLIANCE_RESULT?.allowed ? (
            <span className="badge-active">PASS</span>
          ) : (
            <span className="badge-danger">FAIL</span>
          )}
        </div>
      </div>
      {/* Transfer summary */}
      <div className="bg-muted/50 rounded-lg p-3 mb-3 text-xs space-y-1">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Medicine</span>
          <span className="font-semibold text-foreground truncate max-w-[140px]">{COMPLIANCE_RESULT?.transfer?.medicine}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Route</span>
          <span className="font-semibold text-foreground text-right max-w-[150px] truncate">{COMPLIANCE_RESULT?.transfer?.from} → {COMPLIANCE_RESULT?.transfer?.to}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Quantity</span>
          <span className="font-mono font-semibold text-foreground">{COMPLIANCE_RESULT?.transfer?.quantity} {COMPLIANCE_RESULT?.transfer?.unit}</span>
        </div>
      </div>
      {/* Score bar */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-muted-foreground">{passedCount}/{totalCount} checks passed</span>
          <span className="text-xs font-bold text-foreground tabular-nums">{COMPLIANCE_RESULT?.score}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-2 rounded-full transition-all duration-700"
            style={{ width: `${COMPLIANCE_RESULT?.score}%`, background: COMPLIANCE_RESULT?.score >= 80 ? 'var(--success)' : COMPLIANCE_RESULT?.score >= 60 ? 'var(--warning)' : 'var(--danger)' }}
          />
        </div>
      </div>
      {/* Checklist */}
      <div className="space-y-1.5 mb-4">
        {COMPLIANCE_RESULT?.checks?.map((check) => (
          <div key={check?.id} className={`flex items-start gap-2 px-2.5 py-2 rounded-lg text-xs ${check?.passed ? 'bg-success-bg' : 'bg-danger-bg'}`}>
            {check?.passed ? (
              <CheckCircle size={13} className="text-success flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle size={13} className="text-danger flex-shrink-0 mt-0.5" />
            )}
            <div className="min-w-0">
              <p className={`font-semibold leading-tight ${check?.passed ? 'text-success-foreground' : 'text-danger'}`}>{check?.rule}</p>
              <p className="text-muted-foreground leading-tight mt-0.5">{check?.reason}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={handleProcess}
        disabled={isProcessing}
        className="btn-primary w-full justify-center"
      >
        {isProcessing ? (
          <>
            <Loader2 size={14} className="animate-spin" />
            Processing Transfer...
          </>
        ) : (
          <>
            <ShieldCheck size={14} />
            Process Transfer
          </>
        )}
      </button>
    </div>
  );
}