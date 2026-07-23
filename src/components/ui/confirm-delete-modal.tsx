import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/Button';
import { Trash2, AlertTriangle } from 'lucide-react';

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  isDeleting?: boolean;
  confirmText?: string;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Deletion',
  message = 'Are you sure you want to delete this item? This action cannot be undone.',
  isDeleting = false,
  confirmText = 'Delete',
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent 
        className="sm:max-w-md bg-modal-bg border-modal-border rounded-2xl shadow-2xl p-6 sm:p-8 overflow-hidden" 
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:gap-6 sm:items-start">
          <div className="mx-auto sm:mx-0 shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-destructive/10 ring-8 ring-destructive/5">
            <AlertTriangle className="w-6 h-6 text-destructive" />
          </div>
          
          <DialogHeader className="mb-2 text-center sm:text-left flex-1 space-y-2 mt-1 sm:mt-0">
            <DialogTitle className="text-foreground text-lg font-semibold tracking-tight">
              {title}
            </DialogTitle>
            <DialogDescription className="text-14 text-muted-foreground/90 leading-relaxed">
              {message}
            </DialogDescription>
          </DialogHeader>
        </div>

        <DialogFooter className="sm:justify-end gap-3 pt-6 mt-4 border-t border-border/60">
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            disabled={isDeleting}
            className="text-muted-foreground hover:text-foreground hover:bg-muted/50 px-4 font-medium transition-colors"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={onConfirm}
            disabled={isDeleting}
            className="rounded-lg bg-destructive hover:bg-destructive/90 text-destructive-foreground px-6 font-medium gap-2 shadow-sm shadow-destructive/20 transition-all hover:shadow-md hover:shadow-destructive/30"
          >
            {isDeleting ? `${confirmText.replace(/e$/, '')}ing...` : confirmText}
            {!isDeleting && <Trash2 className="w-4 h-4 opacity-70" />}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
