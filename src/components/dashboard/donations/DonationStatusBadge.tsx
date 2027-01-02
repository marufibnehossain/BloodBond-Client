import { Badge } from "../../ui/badge";
import { DONATION_STATUS_LABELS, DONATION_STATUS_STYLES } from "../../../constants/donation";
import type { DonationStatus } from "../../../types/donation";

interface DonationStatusBadgeProps {
    status: DonationStatus;
}

export default function DonationStatusBadge({ status }: DonationStatusBadgeProps) {
    return (
        <Badge variant="outline" className={DONATION_STATUS_STYLES[status]}>
            <span className="size-1.5 rounded-full bg-current" />
            {DONATION_STATUS_LABELS[status]}
        </Badge>
    );
}