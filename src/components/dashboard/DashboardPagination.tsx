import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import type { Pagination } from "../../types/admin";

interface DashboardPaginationProps {
    pagination: Pagination;
    disabled?: boolean;
    onPageChange: (page: number) => void;
}

export default function DashboardPagination({ pagination, disabled = false, onPageChange }: DashboardPaginationProps) {
    const { page, limit, totalItems, totalPages } = pagination;
    const firstItem = totalItems === 0 ? 0 : (page - 1) * limit + 1;
    const lastItem = Math.min(page * limit, totalItems);

    return (
        <div className="flex flex-col gap-4 border-t px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm text-muted-foreground">Showing {firstItem}–{lastItem} of {totalItems} results</p>
            <nav aria-label="Table pagination" className="flex items-center gap-3">
                <Button variant="outline" size="icon" disabled={disabled || page <= 1} onClick={() => onPageChange(page - 1)} aria-label="Previous page">
                    <ChevronLeft className="size-4" />
                </Button>
                <span className="text-sm font-medium">Page {page} of {Math.max(totalPages, 1)}</span>
                <Button variant="outline" size="icon" disabled={disabled || page >= totalPages} onClick={() => onPageChange(page + 1)} aria-label="Next page">
                    <ChevronRight className="size-4" />
                </Button>
            </nav>
        </div>
    );
}