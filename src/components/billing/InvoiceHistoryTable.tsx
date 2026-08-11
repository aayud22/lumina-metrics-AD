import React from 'react';
import { toast } from 'react-hot-toast';
import { Card, Button, Badge, EmptyState, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Tooltip } from '@/components/ui';
import { Download, FileText, Filter } from 'lucide-react';
import { Invoice, InvoiceStatus } from '@/types/billing.types';
import { formatCurrency, formatDate } from '@/utils/billing.utils';

interface InvoiceHistoryTableProps {
  invoices: Invoice[];
}

export const InvoiceHistoryTable: React.FC<InvoiceHistoryTableProps> = ({ invoices }) => {

  const handleExport = () => {
    toast.success('Invoices exported successfully.');
  };

  const getStatusBadge = (status: InvoiceStatus) => {
    switch (status) {
      case InvoiceStatus.PAID:
        return (
          <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/10 text-3xs tracking-wider font-bold px-2 py-0.5 rounded shadow-none uppercase">
            {status}
          </Badge>
        );
      case InvoiceStatus.REFUNDED:
        return (
          <Badge className="bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/10 text-3xs tracking-wider font-bold px-2 py-0.5 rounded shadow-none uppercase">
            {status}
          </Badge>
        );
      case InvoiceStatus.PENDING:
        return (
          <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/10 text-3xs tracking-wider font-bold px-2 py-0.5 rounded shadow-none uppercase">
            {status}
          </Badge>
        );
      default:
        return (
          <Badge className="bg-muted/50 text-muted-foreground border-border hover:bg-muted/50 text-3xs tracking-wider font-bold px-2 py-0.5 rounded shadow-none uppercase">
            {status}
          </Badge>
        );
    }
  };

  return (
    <Card className="flex flex-col bg-card border-border overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 border-b border-border/50 gap-4 sm:gap-0">
        <h3 className="text-lg font-bold text-foreground whitespace-nowrap">Invoice History</h3>
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
          <Tooltip content="No data available to filter" disabled={invoices.length > 0}>
            <Button
              variant="outline"
              disabled={invoices.length === 0}
              className="h-9 bg-transparent border-border/80 text-muted-foreground hover:bg-muted hover:text-foreground whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none"
            >
              <Filter className="w-4 h-4 mr-2" /> Filter
            </Button>
          </Tooltip>
          <Tooltip content="No data available to export" disabled={invoices.length > 0}>
            <Button
              variant="outline"
              onClick={handleExport}
              disabled={invoices.length === 0}
              className="h-9 bg-transparent border-border/80 text-muted-foreground hover:bg-muted hover:text-foreground whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none"
            >
              <Download className="w-4 h-4 mr-2" /> Export CSV
            </Button>
          </Tooltip>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table className="w-full text-left border-collapse whitespace-nowrap">
          <TableHeader>
            <TableRow className="border-b border-border/50">
              <TableHead className="px-6 py-5 text-2xs font-bold text-muted-foreground uppercase tracking-widest w-25p">Invoice</TableHead>
              <TableHead className="px-6 py-5 text-2xs font-bold text-muted-foreground uppercase tracking-widest w-20p">Status</TableHead>
              <TableHead className="px-6 py-5 text-2xs font-bold text-muted-foreground uppercase tracking-widest w-20p">Amount</TableHead>
              <TableHead className="px-6 py-5 text-2xs font-bold text-muted-foreground uppercase tracking-widest w-25p">Billing Date</TableHead>
              <TableHead className="px-6 py-5 text-2xs font-bold text-muted-foreground uppercase tracking-widest w-10p text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="p-0">
                  <EmptyState
                    icon={FileText}
                    title="No invoices yet"
                    description="Invoices will appear here once your first billing cycle completes."
                  />
                </TableCell>
              </TableRow>
            ) : (
              invoices.map((invoice, index) => (
              <TableRow key={invoice.id} className={index !== invoices.length - 1 ? "border-b border-border/50" : ""}>
                <TableCell className="px-6 py-5">
                  <div className="flex items-center gap-2.5 text-15 text-muted-foreground font-medium">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    {invoice.invoiceNumber}
                  </div>
                </TableCell>
                <TableCell className="px-6 py-5">
                  {getStatusBadge(invoice.status)}
                </TableCell>
                <TableCell className="px-6 py-5">
                  <span className="text-15 font-bold text-foreground">
                    {formatCurrency(invoice.amount)}
                  </span>
                </TableCell>
                <TableCell className="px-6 py-5">
                  <span className="text-15 text-muted-foreground">
                    {formatDate(invoice.billingDate)}
                  </span>
                </TableCell>
                <TableCell className="px-6 py-5 text-right">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted">
                    <Download className="w-4.5 h-4.5" />
                  </Button>
                </TableCell>
              </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 border-t border-border/50 gap-4 sm:gap-0">
        <span className="text-15 text-muted-foreground whitespace-nowrap">Showing latest {invoices.length} transactions</span>
        <Button variant="link" className="text-15 text-indigo-300 hover:text-indigo-200 p-0 h-auto font-medium no-underline hover:no-underline whitespace-nowrap self-start sm:self-auto">
          View full history &rarr;
        </Button>
      </div>

    </Card>
  );
};
