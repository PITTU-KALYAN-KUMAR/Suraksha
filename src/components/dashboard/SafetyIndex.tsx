"use client"

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, ShieldAlert, ShieldCheck, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useUIText } from "@/lib/language-context";
import { assessSafetyRisk, AssessSafetyRiskOutput } from "@/ai/flows/assess-safety-risk";
import { useToast } from "@/hooks/use-toast";
import { onSnapshot, collection, query, orderBy, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface Alert {
  id: string;
  severity: string;
  title: string;
  timestamp: Timestamp;
}

export function SafetyIndex() {
  const [assessment, setAssessment] = useState<AssessSafetyRiskOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const { toast } = useToast();
  const uiText = useUIText();

  const riskLevels = {
    Low: {
      label: uiText.low,
      icon: <ShieldCheck className="h-6 w-6 text-green-500" />,
      color: "bg-green-500"
    },
    Moderate: {
      label: uiText.moderate,
      icon: <Shield className="h-6 w-6 text-yellow-500" />,
       color: "bg-yellow-500"
    },
    High: {
      label: uiText.high,
      icon: <ShieldAlert className="h-6 w-6 text-orange-500" />,
       color: "bg-orange-500"
    },
    Extreme: {
      label: uiText.critical,
      icon: <ShieldAlert className="h-6 w-6 text-destructive" />,
       color: "bg-destructive"
    },
  };

  useEffect(() => {
    const alertsQuery = query(collection(db, "alerts"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(alertsQuery, (snapshot) => {
      const alertsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      } as Alert));
      setAlerts(alertsData);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const runAssessment = async () => {
      setIsLoading(true);
      try {
        const activeAlerts = alerts.map(({ title, severity }) => ({ title, severity }));
        const res = await assessSafetyRisk({ 
            location: "Central City, USA", // Placeholder location
            activeAlerts: activeAlerts 
        });
        setAssessment(res);
      } catch (error) {
        console.error("Error assessing safety risk:", error);
        toast({ title: uiText.aiError, description: uiText.couldNotAssessSafety, variant: "destructive" });
      } finally {
        setIsLoading(false);
      }
    };

    // Rerun assessment when new alerts come in
    runAssessment();
  }, [alerts, toast]);

  const currentRisk = assessment ? riskLevels[assessment.riskLevel as keyof typeof riskLevels] : null;

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">{uiText.safetyIndex}</CardTitle>
        <CardDescription>{uiText.safetyIndexDescription}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading ? (
            <div className="flex justify-center items-center h-24">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2">{uiText.loading}</span>
            </div>
        ) : assessment && currentRisk ? (
            <>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {currentRisk.icon}
                        <span className="text-lg font-bold">{currentRisk.label}</span>
                    </div>
                    <span className="text-2xl font-bold font-mono">{assessment.safetyScore}%</span>
                </div>
                <Progress value={assessment.safetyScore} className="h-3" />
                <p className="text-sm text-muted-foreground text-center">{assessment.recommendation}</p>
            </>
        ) : (
             <div className="flex justify-center items-center h-24">
                <p className="text-muted-foreground">{uiText.couldNotLoadSafety}</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
