'use client';

import React, { useState, useEffect } from 'react';
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuSeparator,
} from '@/components/ui';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { ConfirmDeleteModal } from '@/components/ui/confirm-delete-modal';
import {
  Plus,
  Key,
  Copy,
  MoreVertical,
  Edit2,
  RefreshCw,
  Trash2,
  Loader2,
} from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';
import { Card, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

interface ApiKey {
  id: string;
  name: string;
  keyPrefix: string;
  lastUsed: string | null;
  expiresAt: string | null;
  active: boolean;
  created: string;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
}

function formatRelative(iso: string | null): string {
  if (!iso) return 'Never';
  const date = new Date(iso);
  const diffMins = Math.floor((Date.now() - date.getTime()) / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 2) return 'Yesterday';
  return `${diffDays} days ago`;
}

export const ApiKeysTab: React.FC = () => {
  const [activeKeys, setActiveKeys] = useState<ApiKey[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newKey, setNewKey] = useState<{ id: string; keyPrefix: string; fullKey: string } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const [modalState, setModalState] = React.useState<{ isOpen: boolean, type: 'revoke' | 'regenerate' | null, keyId: string | null }>({
    isOpen: false,
    type: null,
    keyId: null
  });

  useEffect(() => {
    let cancelled = false;
    fetch(API_ENDPOINTS.apiKeys)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled) setActiveKeys(data || []);
      })
      .catch(() => {
        if (!cancelled) setActiveKeys([]);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch(API_ENDPOINTS.apiKeys, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'New API Key' }),
      });
      if (!res.ok) throw new Error('Failed to generate key');
      const data = await res.json();
      setActiveKeys((prev) => [data.key as ApiKey, ...prev]);
      setNewKey({ id: data.key.id, keyPrefix: data.key.keyPrefix, fullKey: data.fullKey });
      toast.success('API Key generated successfully.');
    } catch {
      toast.error('Could not generate an API key.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard.');
    } catch {
      toast.error('Could not copy to clipboard.');
    }
  };

  const handleActionConfirm = async () => {
    if (!modalState.keyId) return;
    const keyId = modalState.keyId;
    try {
      if (modalState.type === 'revoke') {
        const res = await fetch(API_ENDPOINTS.apiKeys + `/${keyId}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to revoke key');
        setActiveKeys((prev) => prev.filter((k) => k.id !== keyId));
        toast.success('API Key revoked successfully.');
      } else {
        const key = activeKeys.find((k) => k.id === keyId);
        const res = await fetch(API_ENDPOINTS.apiKeys + `/${keyId}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to regenerate key');
        setActiveKeys((prev) => prev.filter((k) => k.id !== keyId));
        const created = await fetch(API_ENDPOINTS.apiKeys, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: key?.name || 'API Key' }),
        });
        const data = await created.json();
        setActiveKeys((prev) => [data.key as ApiKey, ...prev]);
        setNewKey({ id: data.key.id, keyPrefix: data.key.keyPrefix, fullKey: data.fullKey });
        toast.success('API Key regenerated successfully.');
      }
    } catch {
      toast.error('Could not complete the action.');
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
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium w-full sm:w-auto" onClick={handleGenerate} disabled={isGenerating}>
          {isGenerating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
          Generate New Key
        </Button>
      </div>

      {newKey && (
        <div className="mx-8 mt-6 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex flex-col gap-2">
          <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
            Save this key — it will only be shown once
          </p>
          <div className="flex items-center justify-between gap-3">
            <code className="text-sm text-foreground font-mono break-all">{newKey.fullKey}</code>
            <Button
              variant="outline"
              size="sm"
              className="shrink-0"
              onClick={() => copyToClipboard(newKey.fullKey)}
            >
              <Copy className="w-3.5 h-3.5 mr-2" />
              Copy
            </Button>
          </div>
        </div>
      )}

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
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="px-8 py-12">
                  <div className="flex items-center justify-center">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground/50" />
                  </div>
                </TableCell>
              </TableRow>
            ) : activeKeys.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="p-0">
                  <EmptyState
                    icon={Key}
                    title="No API keys"
                    description="Generate your first API key to authenticate requests."
                  />
                </TableCell>
              </TableRow>
            ) : (
              activeKeys.map((item, index) => (
                <TableRow key={item.id} className={index !== activeKeys.length - 1 ? "border-b border-border" : ""}>
                  <TableCell className="px-8 py-5">
                    <span className="text-14 font-semibold text-foreground">{item.name}</span>
                  </TableCell>
                  <TableCell className="px-8 py-5">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono bg-muted/30 px-3 py-1.5 rounded-md w-fit border border-border">
                      <Key className="w-3.5 h-3.5 text-muted-foreground" />
                      {item.keyPrefix}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 ml-2 text-muted-foreground hover:text-foreground"
                        onClick={() => copyToClipboard(item.keyPrefix)}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell className="px-8 py-5">
                    <span className="text-14 font-medium text-muted-foreground">{formatDate(item.created)}</span>
                  </TableCell>
                  <TableCell className="px-8 py-5">
                    <span className="text-14 font-medium text-muted-foreground">{formatRelative(item.lastUsed)}</span>
                  </TableCell>
                  <TableCell className="px-8 py-5 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem className="cursor-pointer gap-2 focus:bg-muted" onClick={() => copyToClipboard(item.id)}>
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
              ))
            )}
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
