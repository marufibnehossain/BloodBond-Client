import { UsersRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Badge } from "../../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import UserActions from "./UserActions";
import type { AdminUser, UserManagementAction } from "../../../types/admin";

interface UsersTableProps {
    users: AdminUser[];
    currentUserId: string;
    disabled?: boolean;
    onAction: (action: UserManagementAction) => void;
}

export default function UsersTable({ users, currentUserId, disabled = false, onAction }: UsersTableProps) {
    if (users.length === 0) {
        return (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-muted">
                    <UsersRound className="size-7 text-muted-foreground" />
                </div>
                <h3 className="font-semibold">No users found</h3>
                <p className="text-sm text-muted-foreground">No registered users match the selected filter.</p>
            </div>
        );
    }

    return (
        <Table className="min-w-180">
            <TableHeader className="bg-muted/60">
                <TableRow>
                    <TableHead className="pl-6">User</TableHead>
                    <TableHead>Blood Group</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {users.map(user => {
                    const initials = user.name.trim().split(/\s+/).slice(0, 2).map(name => name.charAt(0).toUpperCase()).join("");
                    return (
                        <TableRow key={user.id}>
                            <TableCell className="py-4 pl-6">
                                <div className="flex items-center gap-3">
                                    <Avatar className="size-10 shrink-0">
                                        <AvatarImage src={user.image || undefined} alt={user.name} />
                                        <AvatarFallback className="bg-accent font-medium text-primary">{initials || "U"}</AvatarFallback>
                                    </Avatar>
                                    <div className="min-w-0">
                                        <p className="max-w-64 truncate font-medium" title={user.name}>{user.name}</p>
                                        <p className="max-w-64 truncate text-xs text-muted-foreground" title={user.email}>{user.email}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell className="font-medium text-primary">{user.bloodGroup}</TableCell>
                            <TableCell>
                                <Badge variant="outline" className={`capitalize ${user.role === "admin" ? "border-primary/20 bg-accent text-primary" : user.role === "volunteer" ? "border-info/20 bg-info/10 text-info" : ""}`}>{user.role}</Badge>
                            </TableCell>
                            <TableCell>
                                <Badge variant="outline" className={user.status === "active" ? "border-success/20 bg-success/10 text-success" : "border-destructive/20 bg-destructive/10 text-destructive"}>
                                    <span className="size-1.5 rounded-full bg-current" />
                                    {user.status === "active" ? "Active" : "Blocked"}
                                </Badge>
                            </TableCell>
                            <TableCell className="pr-6 text-right">
                                <UserActions user={user} currentUserId={currentUserId} disabled={disabled} onAction={onAction} />
                            </TableCell>
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
    );
}