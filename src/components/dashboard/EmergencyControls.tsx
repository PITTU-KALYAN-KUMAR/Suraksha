
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Siren, ShieldCheck, Phone } from "lucide-react";
import { useUIText } from "@/lib/language-context";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import Link from "next/link";

export function EmergencyControls() {
    const { toast } = useToast();
    const uiText = useUIText();

    const updateUserStatus = async (status: "Safe" | "Emergency") => {
        const userEmail = typeof window !== 'undefined' ? localStorage.getItem('userEmail') : null;
        if (!userEmail) {
            toast({
                variant: "destructive",
                title: uiText.notAuthenticated,
                description: uiText.mustBeLoggedIn,
            });
            return false;
        }

        try {
            const userDocRef = doc(db, "users", userEmail);
            const updateData: any = { 
                status: status,
                lastKnownLocation: status === "Emergency" ? "Unknown (SOS Triggered)" : "Safe",
            };
            if (status === "Emergency") {
                updateData.sosTimestamp = serverTimestamp();
            }
            await updateDoc(userDocRef, updateData);
            return true;
        } catch (error) {
            console.error("Error updating status:", error);
            toast({
                variant: "destructive",
                title: uiText.statusUpdateFailed,
                description: uiText.couldNotUpdateStatus,
            });
            return false;
        }
    };

    const handleSafe = async () => {
        const success = await updateUserStatus("Safe");
        if (success) {
            toast({
                title: uiText.statusUpdated,
                description: uiText.markedAsSafe,
                variant: "default",
            });
        }
    }

    const handleSOS = async () => {
        const success = await updateUserStatus("Emergency");
        if (success) {
            toast({
                title: uiText.sosSignalSent,
                description: uiText.locationSentToEmergency,
                variant: "destructive",
            });
        }
    }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">{uiText.emergencyControls}</CardTitle>
        <CardDescription>{uiText.useButtonsToReport}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="lg" className="w-full sm:w-auto flex-1 whitespace-nowrap">
                <Siren className="mr-2 h-5 w-5" />
                {uiText.sosButton}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{uiText.confirmSOS}</AlertDialogTitle>
                <AlertDialogDescription>
                  {uiText.sendLocationToOfficials}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{uiText.cancel}</AlertDialogCancel>
                <AlertDialogAction onClick={handleSOS} className="bg-destructive hover:bg-destructive/90">
                  {uiText.confirmSOS}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <Button size="lg" className="w-full sm:w-auto flex-1 bg-green-600 hover:bg-green-700 whitespace-nowrap" onClick={handleSafe}>
            <ShieldCheck className="mr-2 h-5 w-5" />
            {uiText.iAmSafe}
          </Button>

          <Button variant="destructive" size="lg" className="w-full sm:w-auto flex-1 bg-red-700 hover:bg-red-800 whitespace-nowrap" asChild>
            <Link href="/contacts">
              <Phone className="mr-2 h-5 w-5" />
              {uiText.contacts}
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
