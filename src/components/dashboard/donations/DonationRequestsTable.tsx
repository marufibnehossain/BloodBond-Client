import { ClipboardList } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import DonationStatusBadge from "./DonationStatusBadge";
import DonationActions from "./DonationActions";
import { getDistrictName, getUpazilaName } from "../../../lib/locations";
import { formatDonationDate, formatDonationTime } from "../../../lib/donation-date";
import type { DonationRequest, DonationManagementAction } from "../../../types/donation";
import type { UserRole } from "../../../types/user";

interface DonationRequestsTableProps {
    requests: DonationRequest[];
    role: UserRole;
    disabled?: boolean;
    onAction: (action: DonationManagementAction) => void;
}

export default function DonationRequestsTable({ requests, role, disabled = false, onAction }: DonationRequestsTableProps) {
    if (!requests.length) {
        return (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-muted">
                    <ClipboardList className="size-7 text-muted-foreground" />
                </div>
                <h3 className="font-semibold">No donation requests found</h3>
                <p className="text-sm text-muted-foreground">There are no requests matching the selected filter.</p>
            </div>
        );
    }

    return (
        <Table className="min-w-225">
            <TableHeader className="bg-muted/60">
                <TableRow>
                    <TableHead className="pl-6">Recipient</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Blood Group</TableHead>
                    <TableHead>Donation Schedule</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Assigned Donor</TableHead>
                    <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {requests.map(request => (
                    <TableRow key={request.id}>
                        <TableCell className="py-4 pl-6">
                            <p className="max-w-48 truncate font-medium" title={request.recipientName}>{request.recipientName}</p>
                            {role !== "donor" && <p className="mt-1 max-w-48 truncate text-xs text-muted-foreground">By {request.requesterName}</p>}
                        </TableCell>
                        <TableCell>
                            <p>{getUpazilaName(request.recipientUpazila)}</p>
                            <p className="text-xs text-muted-foreground">{getDistrictName(request.recipientDistrict)}</p>
                        </TableCell>
                        <TableCell className="font-semibold text-primary">{request.bloodGroup}</TableCell>
                        <TableCell>
                            <p>{formatDonationDate(request.donationDate)}</p>
                            <p className="text-xs text-muted-foreground">{formatDonationTime(request.donationTime)}</p>
                        </TableCell>
                        <TableCell><DonationStatusBadge status={request.status} /></TableCell>
                        <TableCell>
                            {request.donor ? (
                                <>
                                    <p className="font-medium">{request.donor.name}</p>
                                    <p className="text-xs text-muted-foreground">{request.donor.email}</p>
                                </>
                            ) : <span className="text-xs text-muted-foreground">Not assigned</span>}
                        </TableCell>
                        <TableCell className="pr-6 text-right">
                            <DonationActions request={request} role={role} disabled={disabled} onAction={onAction} />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}