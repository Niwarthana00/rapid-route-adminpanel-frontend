import React from 'react';
import { CheckIcon, FileTextIcon, XIcon } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { DriverDocument } from '../../types/core';
import { daysUntil, shortDate } from '../../utils/format';
import { expiryLabel, expiryTone } from '../../utils/status';

export interface DocumentReviewModalProps {
  open?: boolean;
  onClose: () => void;
  document?: DriverDocument | null;
  doc?: DriverDocument | null;
  onVerify?: (id: string) => void;
  onReject?: (id: string) => void;
}

export function DocumentReviewModal({
  open = true,
  onClose,
  document,
  doc,
  onVerify,
  onReject,
}: DocumentReviewModalProps) {
  const currentDoc = document || doc;
  if (!currentDoc) return null;
  const days = daysUntil(currentDoc.expiresAt);

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={`${currentDoc.docType?.replace(/_/g, ' ')} — ${currentDoc.driverName}`}
      description={`Document ${currentDoc.id} · uploaded to core.driver_documents`}
      footer={
        <>
          <Button onClick={onClose}>Close</Button>
          <Button
            variant="danger"
            onClick={() => {
              if (onReject) onReject(currentDoc.id);
              onClose();
            }}>
            <XIcon className="h-4 w-4" />
            Reject document
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              if (onVerify) onVerify(currentDoc.id);
              onClose();
            }}>
            <CheckIcon className="h-4 w-4" />
            Verify & approve
          </Button>
        </>
      }>
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
              <FileTextIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {currentDoc.docType?.replace(/_/g, ' ')}
              </p>
              <p className="text-xs text-slate-500">Document #{currentDoc.docNo}</p>
            </div>
          </div>
          <StatusBadge label={currentDoc.verification} />
        </div>

        <dl className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <dt className="text-slate-500">Driver ID</dt>
            <dd className="font-semibold text-slate-900 dark:text-slate-100">
              {currentDoc.driverId}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Driver name</dt>
            <dd className="font-semibold text-slate-900 dark:text-slate-100">
              {currentDoc.driverName}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Issued at</dt>
            <dd className="font-semibold text-slate-900 dark:text-slate-100">
              {shortDate(currentDoc.issuedAt)}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Expires at</dt>
            <dd className="font-semibold text-slate-900 dark:text-slate-100">
              {shortDate(currentDoc.expiresAt)} (
              <span className={`text-${expiryTone(days)}-600 font-bold`}>
                {expiryLabel(days)}
              </span>
              )
            </dd>
          </div>
        </dl>
      </div>
    </Modal>
  );
}