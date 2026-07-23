'use client';

import React from 'react';
import { 
  DropdownMenu, 
  DropdownMenuItem, 
  DropdownMenuTrigger, 
  DropdownMenuContent, 
  DropdownMenuSeparator 
} from '@/components/ui';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { ConfirmDeleteModal } from '@/components/ui/confirm-delete-modal';
import { Plus, Key, Copy, MoreVertical, Edit2, RefreshCw, Trash2 } from 'lucide-react';
import { Card, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui';

export const ApiKeysTab: React.FC = () => {
  const activeKeys = [
    { id: 1, name: 'Production API Key', key: 'lm_live_xxxxxxxxxxxx4829', created: 'Oct 12, 2023', lastUsed: 'Just now' },
    { id: 2, name: 'Development API Key', key: 'lm_test_xxxxxxxxxxxx9183', created: 'Oct 10, 2023', lastUsed: '2 days ago' },
  ];
  
  const [modalState, setModalState] = React.useState<{ isOpen: boolean, type: 'revoke' | 'regenerate' | null, keyId: number | null }>({
    isOpen: false,
    type: null,
    keyId: null
  });

  const handleActionConfirm = () => {
    if (modalState.type === 'revoke') {
      toast.success('API Key revoked successfully.');
    } else {
      toast.success('API Key regenerated successfully.');
    }
    setModalState({ isOpen: false, type: null, keyId: null });
  };

  return (
    <Card className="flex flex-col bg-card border-border overflow-hidden gap-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-8 border-b border-border gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground mb-1">API Keys</h2>
          <p className="text-sm text-muted-foreground">Manage your API keys for authenticating requests.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Generate New Key
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table className="w-full text-left border-collapse">
          <TableHeader>
            <TableRow className="border-b border-border bg-muted">
              <TableHead className="px-8 py-4 text-2xs font-bold text-muted-foreground uppercase tracking-wider w-30p">Name</TableHead>
              <TableHead className="px-8 py-4 text-2xs font-bold text-muted-foreground uppercase tracking-wider w-35p">Key</TableHead>
              <TableHead className="px-8 py-4 text-2xs font-bold text-muted-foreground uppercase tracking-wider w-15p">Created</TableHead>
              <TableHead className="px-8 py-4 text-2xs font-bold text-muted-foreground uppercase tracking-wider w-15p">Last Used</TableHead>
              <TableHead className="px-8 py-4 text-2xs font-bold text-muted-foreground uppercase tracking-wider w-5p text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeKeys.map((item, index) => (
              <TableRow key={item.id} className={index !== activeKeys.length - 1 ? "border-b border-border" : ""}>
                <TableCell className="px-8 py-5">
                  <span className="text-14 font-semibold text-foreground">{item.name}</span>
                </TableCell>
                <TableCell className="px-8 py-5">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono bg-muted/30 px-3 py-1.5 rounded-md w-fit border border-border">
                    <Key className="w-3.5 h-3.5 text-muted-foreground" />
                    {item.key}
                    <Button variant="ghost" size="icon" className="h-6 w-6 ml-2 text-muted-foreground hover:text-foreground">
                      <Copy className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell className="px-8 py-5">
                  <span className="text-14 font-medium text-muted-foreground">{item.created}</span>
                </TableCell>
                <TableCell className="px-8 py-5">
                  <span className="text-14 font-medium text-muted-foreground">{item.lastUsed}</span>
                </TableCell>
                <TableCell className="px-8 py-5 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem className="cursor-pointer gap-2 focus:bg-muted">
                        <Copy className="w-4 h-4 text-muted-foreground" />
                        Copy Key ID
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer gap-2 focus:bg-muted">
                        <Edit2 className="w-4 h-4 text-muted-foreground" />
                        Edit Name
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        className="cursor-pointer gap-2 focus:bg-muted"
                        onClick={() => setModalState({ isOpen: true, type: 'regenerate', keyId: item.id })}
                      >
                        <RefreshCw className="w-4 h-4 text-muted-foreground" />
                        Regenerate Key
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        className="cursor-pointer gap-2 text-destructive focus:bg-destructive/10 focus:text-destructive"
                        onClick={() => setModalState({ isOpen: true, type: 'revoke', keyId: item.id })}
                      >
                        <Trash2 className="w-4 h-4" />
                        Revoke Key
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ConfirmDeleteModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ ...modalState, isOpen: false })}
        onConfirm={handleActionConfirm}
        title={modalState.type === 'revoke' ? 'Revoke API Key' : 'Regenerate API Key'}
        message={modalState.type === 'revoke' 
          ? 'Are you sure you want to revoke this API key? Applications using this key will immediately lose access. This action cannot be undone.'
          : 'Are you sure you want to regenerate this API key? The old key will be permanently invalidated and applications using it will lose access.'
        }
        confirmText={modalState.type === 'revoke' ? 'Revoke' : 'Regenerate'}
      />
    </Card>
  );
};
