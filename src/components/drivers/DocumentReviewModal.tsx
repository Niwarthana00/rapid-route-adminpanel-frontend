import React from 'react';
import { CheckIcon, FileTextIcon, XIcon } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { DriverDocument } from '../../types/core';
import { daysUntil, shortDate } from '../../utils/format';
import { expiryLabel, expiryTone } from '../../utils/status';

interface DocumentReviewModalProps {
  open: boolean;
  onClose: () => void;
  document: DriverDocument | null;
  onVerify: (id: string) => void;
  onReject: (id: string) => void;
}

export function DocumentReviewModal({
  open,
  onClose,
  document,
  onVerify,
  onReject
}: DocumentReviewModalProps) {
  if (!document) return null;
  const days = daysUntil(document.expiresAt);

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={`${document.docType.replace(/_/g, ' ')} — ${document.driverName}`}
      description={`Document ${document.id} · uploaded to core.driver_documents`}
      footer={
      <>
          <Button onClick={onClose}>Close</Button>
          <Button
          variant="danger"
          onClick={() => {
            onReject(document.id);
            onClose();
          }}>
          
            <XIcon className="h-4 w-4" />
            Reject
          </Button>
          <Button
          variant="primary"
          onClick={() => {
            onVerify(document.id);
            onClose();
          }}>
          
            <CheckIcon className="h-4 w-4" />
            Verify / approve
          </Button>
        </>
      }>
      
      <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
        <div className="flex h-[300px] flex-col items-center justify-center gap-2 rounded border border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50">
          <FileTextIcon className="h-8 w-8 text-slate-400" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            {document.docType.toLowerCase()}-{document.docNo}.pdf
          </p>
          <p className="text-xs text-slate-500">
            Scanned upload · 1 page · 842 KB
          </p>
          <Button className="mt-2">Open full preview</Button>
        </div>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Document number
            </dt>
            <dd className="mt-0.5 font-mono tabular-nums text-slate-900 dark:text-slate-100">
              {document.docNo}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Issued
            </dt>
            <dd className="mt-0.5 tabular-nums text-slate-700 dark:text-slate-300">
              {shortDate(document.issuedAt)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Expires
            </dt>
            <dd className="mt-1 flex flex-wrap items-center gap-2 tabular-nums text-slate-700 dark:text-slate-300">
              {shortDate(document.expiresAt)}
              <StatusBadge label={expiryLabel(days)} tone={expiryTone(days)} />
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Verification
            </dt>
            <dd className="mt-1">
              <StatusBadge label={document.verification} />
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Audit trail
            </dt>
            <dd className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              {document.verifiedBy ?
              `${document.verification === 'VERIFIED' ? 'Approved' : 'Rejected'} by ${document.verifiedBy} on ${shortDate(document.verifiedAt ?? '')}` :
              'Awaiting first review — no audit entry yet.'}
            </dd>
          </div>
        </dl>
      </div>
    </Modal>);

}