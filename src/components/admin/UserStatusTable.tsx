"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, doc, updateDoc, deleteDoc } from "firebase/firestore";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Users, Loader2, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUIText } from "@/lib/language-context";

interface User {
  id: string;
  name: string;
  status: string;
  phone: string;
  lastKnownLocation: string;
  email: string;
  address: string;
}

export function UserStatusTable() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const { toast } = useToast();
  const uiText = useUIText();

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, "users"),
      (snapshot) => {
        const usersData: User[] = snapshot.docs.map(doc => ({ 
          id: doc.id, 
          ...doc.data() 
        } as User));
        setUsers(usersData);
        setIsLoading(false);
      },
      (error) => {
        console.error("Error fetching users:", error);
        setIsLoading(false);
        toast({
          variant: "destructive",
          title: uiText.errorLoadingUsers,
          description: uiText.couldNotLoadUserData,
        });
      }
    );

    return () => unsub();
  }, [toast]);

  const handleMarkAsSafe = async (userId: string) => {
    setActionLoading(userId);
    try {
      await updateDoc(doc(db, "users", userId), { status: "Safe" });
      toast({
        title: uiText.userStatusUpdated,
        description: uiText.markedAsSafe,
      });
    } catch (error) {
      console.error("Error updating user status:", error);
      toast({
        variant: "destructive",
        title: uiText.updateFailed,
        description: uiText.couldNotUpdateStatus,
      });
    } finally {
      setActionLoading(null);
    }
  };

  const handleRemoveUser = async (userId: string) => {
    if (!confirm(uiText.confirmRemoveUser)) {
      return;
    }
    
    setActionLoading(userId);
    try {
      await deleteDoc(doc(db, "users", userId));
      toast({
        title: uiText.userRemoved,
        description: uiText.userRemovedSuccessfully,
      });
    } catch (error) {
      console.error("Error removing user:", error);
      toast({
        variant: "destructive",
        title: uiText.removeFailed,
        description: uiText.couldNotRemoveUser,
      });
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const normalized = (typeof status === "string" ? status.trim().toLowerCase() : "unknown");
    switch (normalized) {
      case "safe":
        return <Badge variant="default" className="bg-green-500 hover:bg-green-600 text-white">Safe</Badge>;
      case "emergency":
        return <Badge variant="destructive">{uiText.emergency}</Badge>;
      case "rescued":
        return <Badge className="bg-blue-500 hover:bg-blue-600 text-white">{uiText.rescued}</Badge>;
      case "missing":
        return <Badge className="bg-yellow-500 hover:bg-yellow-600 text-white">Missing</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  if (isLoading) {
    return (
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5"/>
            {uiText.userStatusOverview}
          </CardTitle>
          <CardDescription>{uiText.manageUsersDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center items-center h-40">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5"/>
          {uiText.userStatusOverview}
        </CardTitle>
        <CardDescription>
          {uiText.manageUsersDescription}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {users.length === 0 ? (
          <div className="flex justify-center items-center h-40">
            <p className="text-muted-foreground">{uiText.noUsersRegistered}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{uiText.name}</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>{uiText.contact}</TableHead>
                  <TableHead>{uiText.address}</TableHead>
                  <TableHead className="text-right">{uiText.actions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">
                      {user.name || 'Unknown User'}
                    </TableCell>
                    <TableCell>{getStatusBadge(user.status)}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {user.phone && <div className="text-sm">{user.phone}</div>}
                        {user.email && <div className="text-xs text-muted-foreground">{user.email}</div>}
                        {!user.phone && !user.email && <div className="text-sm text-muted-foreground">{uiText.noContactInfo}</div>}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-xs truncate" title={user.address || user.lastKnownLocation}>
                        {user.address || user.lastKnownLocation || uiText.notSpecified}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        {user.status?.toLowerCase() === "emergency" && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleMarkAsSafe(user.id)}
                            disabled={actionLoading === user.id}
                          >
                            {actionLoading === user.id ? (
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                              <Check className="mr-2 h-4 w-4" />
                            )}
                            {uiText.markAsSafe}
                          </Button>
                        )}
                        <Button 
                          variant="destructive" 
                          size="sm" 
                          onClick={() => handleRemoveUser(user.id)}
                          disabled={actionLoading === user.id}
                        >
                          {actionLoading === user.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}