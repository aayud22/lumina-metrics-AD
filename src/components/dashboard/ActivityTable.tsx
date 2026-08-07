'use client';

import { useState } from 'react';
import {
  Undo2,
  Filter,
  FilterX,
  Download,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MoreHorizontal,
  Activity,
} from 'lucide-react';
import {
  Badge,
  Avatar,
  Button,
  EmptyState,
  DropdownMenu,
  AvatarFallback,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui';
import { TransactionItem } from '@/types';
import { ConfirmDeleteModal } from '@/components/ui/confirm-delete-modal';
import toast from 'react-hot-toast';

interface ActivityTableProps {
  transactions: TransactionItem[];
}

export const ActivityTable = ({ transactions }: ActivityTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [refundModalState, setRefundModalState] = useState<{ isOpen: boolean, txId: string | null }>({ isOpen: false, txId: null });
  const [statusFilter, setStatusFilter] = useState<string[]>([
    'Successful',
    'Pending',
    'Failed',
  ]);
  const [planFilter, setPlanFilter] = useState<string[]>([
    'Enterprise',
    'Pro',
    'Starter',
  ]);

  const ITEMS_PER_PAGE = 4;

  const toggleStatusFilter = (status: string) => {
    setStatusFilter((prev) => {
      const next = prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status];
      setCurrentPage(1); // Reset to first page when filtering
      return next;
    });
  };

  const togglePlanFilter = (plan: string) => {
    setPlanFilter((prev) => {
      const next = prev.includes(plan)
        ? prev.filter((p) => p !== plan)
        : [...prev, plan];
      setCurrentPage(1); // Reset to first page when filtering
      return next;
    });
  };

  const filteredTransactions = transactions.filter(
    (tx) => statusFilter.includes(tx.status) && planFilter.includes(tx.plan)
  );

  const totalPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE);
  const visibleTransactions = filteredTransactions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  const handleRefundConfirm = () => {
    toast.success('Transaction refunded successfully.');
    setRefundModalState({ isOpen: false, txId: null });
  };

  return (
    <div className="bg-card text-card-foreground rounded-2xl shadow-sm border border-border overflow-hidden h-full flex flex-col">
      <div className="p-5 lg:p-6 border-b border-border flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-base sm:text-lg tracking-tight">
            Recent Transactions
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time update of subscription activities
          </p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 rounded-lg text-muted-foreground h-9"
            >
              <Filter className="w-4 h-4" />
              Filter
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={statusFilter.includes('Successful')}
              onCheckedChange={() => toggleStatusFilter('Successful')}
            >
              Successful
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={statusFilter.includes('Pending')}
              onCheckedChange={() => toggleStatusFilter('Pending')}
            >
              Pending
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={statusFilter.includes('Failed')}
              onCheckedChange={() => toggleStatusFilter('Failed')}
            >
              Failed
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Filter by Plan</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={planFilter.includes('Enterprise')}
              onCheckedChange={() => togglePlanFilter('Enterprise')}
            >
              Enterprise
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={planFilter.includes('Pro')}
              onCheckedChange={() => togglePlanFilter('Pro')}
            >
              Pro
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={planFilter.includes('Starter')}
              onCheckedChange={() => togglePlanFilter('Starter')}
            >
              Starter
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="overflow-x-auto flex-1">
        <Table className="w-full text-left text-sm whitespace-nowrap">
          <TableHeader className="bg-muted/30 text-muted-foreground border-b border-border">
            <TableRow>
              <TableHead className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider uppercase">
                Customer
              </TableHead>
              <TableHead className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider uppercase">
                Plan
              </TableHead>
              <TableHead className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider uppercase">
                Amount
              </TableHead>
              <TableHead className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider uppercase">
                Date
              </TableHead>
              <TableHead className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider uppercase">
                Status
              </TableHead>
              <TableHead className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider uppercase">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border">
            {visibleTransactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="p-0">
                  <EmptyState
                    icon={transactions.length === 0 ? Activity : FilterX}
                    title={
                      transactions.length === 0
                        ? 'No transactions yet'
                        : 'No transactions found'
                    }
                    description={
                      transactions.length === 0
                        ? 'Subscription transactions will appear here once activity is recorded.'
                        : 'No transactions match the selected filters. Try adjusting your filter criteria.'
                    }
                  />
                </TableCell>
              </TableRow>
            ) : (
              visibleTransactions.map((tx, i) => (
                <TableRow key={i} className="hover:bg-muted/30 transition-colors">
                  <TableCell className="px-5 lg:px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8 rounded-full bg-primary/20 text-primary border border-primary/20">
                        <AvatarFallback className="text-xs font-semibold">
                          {tx.customer.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-semibold text-foreground text-13">
                          {tx.customer.name}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {tx.customer.email}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-5 lg:px-6 py-4">
                    <Badge
                      variant="secondary"
                      className="bg-muted/50 text-muted-foreground hover:bg-muted/50 font-medium rounded-lg"
                    >
                      {tx.plan}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-5 lg:px-6 py-4 font-medium text-13">
                    {tx.amount}
                  </TableCell>
                  <TableCell className="px-5 lg:px-6 py-4 text-muted-foreground text-13">
                    {tx.date}
                  </TableCell>
                  <TableCell className="px-5 lg:px-6 py-4">
                    <div className="flex items-center gap-2 text-13 font-medium">
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          tx.status === 'Successful'
                            ? 'bg-emerald-500'
                            : tx.status === 'Pending'
                              ? 'bg-amber-500'
                              : 'bg-destructive'
                        }`}
                      />
                      <span
                        className={
                          tx.status === 'Successful'
                            ? 'text-emerald-500'
                            : tx.status === 'Pending'
                              ? 'text-amber-500'
                              : 'text-destructive'
                        }
                      >
                        {tx.status}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="px-5 lg:px-6 py-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem className="cursor-pointer gap-2 focus:bg-muted">
                          <ExternalLink className="w-4 h-4 text-muted-foreground" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer gap-2 focus:bg-muted">
                          <Download className="w-4 h-4 text-muted-foreground" />
                          Download Receipt
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          className="cursor-pointer gap-2 text-destructive focus:bg-destructive/10 focus:text-destructive"
                          onClick={() => setRefundModalState({ isOpen: true, txId: tx.id })}
                        >
                          <Undo2 className="w-4 h-4" />
                          Refund Transaction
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
      <div className="p-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Showing {visibleTransactions.length} of {filteredTransactions.length}{' '}
          transactions {totalPages > 1 && `(Page ${currentPage})`}
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-md cursor-pointer"
            disabled={currentPage <= 1}
            onClick={handlePrevPage}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-md cursor-pointer"
            disabled={currentPage >= totalPages || totalPages === 0}
            onClick={handleNextPage}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <ConfirmDeleteModal
        confirmText="Refund"
        title="Refund Transaction"
        onConfirm={handleRefundConfirm}
        isOpen={refundModalState.isOpen}
        onClose={() => setRefundModalState({ ...refundModalState, isOpen: false })}
        message="Are you sure you want to refund this transaction? This action cannot be undone."
      />
    </div>
  );
};
