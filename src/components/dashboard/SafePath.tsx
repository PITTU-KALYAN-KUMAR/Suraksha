"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { getSafePath, GetSafePathOutput } from "@/ai/flows/dynamic-safe-path-guidance";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Map, Route, Clock, AlertTriangle, Loader2, Pin, LocateFixed } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUIText } from "@/lib/language-context";
import dynamic from "next/dynamic";

const DynamicMap = dynamic(() => import('@/components/dashboard/DynamicMap'), {
  ssr: false,
  loading: () => <div className="aspect-video w-full bg-muted rounded-md flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin"/></div>
});

const formSchema = z.object({
  currentLocation: z.string().min(1, { message: "Location is required." }),
  disasterType: z.string().min(1, { message: "Disaster type is required." }),
  disasterSeverity: z.string().min(1, { message: "Severity is required." }),
});

// Helper: format coords into "12.97° N, 77.59° E"
const formatCoords = (lat: number, lng: number) => {
  const latDir = lat >= 0 ? "N" : "S";
  const lngDir = lng >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
};

// Helper: parse coords back into tuple
const parseCoords = (location: string): [number, number] | null => {
  const parts = location.replace(/°/g, '').split(',');
  if (parts.length !== 2) return null;
  const lat = parseFloat(parts[0].replace('N', '').replace('S', '-').trim());
  const lng = parseFloat(parts[1].replace('E', '').replace('W', '-').trim());
  if (isNaN(lat) || isNaN(lng)) return null;
  return [lat, lng];
};

export function SafePath() {
  const uiText = useUIText();
  const [result, setResult] = useState<GetSafePathOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [helpCentres, setHelpCentres] = useState<any[]>([]);
  const { toast } = useToast();
  // Fetch help centres from Firestore on mount
  useEffect(() => {
    const fetchHelpCentres = async () => {
      try {
        const snap = await getDocs(collection(db, "help_centres"));
        const centres = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setHelpCentres(centres);
      } catch (e) {
        setHelpCentres([]);
      }
    };
    fetchHelpCentres();
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentLocation: "",
      disasterType: "Flood",
      disasterSeverity: "High",
    },
  });

  // Auto-fetch location on mount
  useEffect(() => {
    fetchLocation();
  }, []);

  // Function to fetch geolocation
  const fetchLocation = () => {
    if (!navigator.geolocation) {
      toast({ title: uiText.geolocationNotSupported, description: uiText.browserDoesntSupportLocation, variant: "destructive" });
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = formatCoords(position.coords.latitude, position.coords.longitude);
        form.setValue("currentLocation", coords);
        toast({ title: uiText.locationFetched, description: `${uiText.yourLocation}: ${coords}` });
        setLocLoading(false);
      },
      (error) => {
        console.error(error);
        toast({ title: uiText.locationError, description: uiText.couldNotFetchLocation, variant: "destructive" });
        setLocLoading(false);
      }
    );
  };

  const startCoords = parseCoords(form.getValues("currentLocation"));
  const endCoords = result?.destinationCoords
    ? [result.destinationCoords.lat, result.destinationCoords.lng] as [number, number]
    : null;

  // Helper: Find nearest help centre given user coords and list
  function getDistance(lat1: number, lng1: number, lat2: number, lng2: number) {
    // Haversine formula
    const toRad = (v: number) => (v * Math.PI) / 180;
    const R = 6371; // km
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    const userCoords = parseCoords(values.currentLocation);
    if (!userCoords) {
      toast({ title: uiText.invalidCoordinates, description: uiText.coordinatesFormatMessage, variant: "destructive" });
      setIsLoading(false);
      return;
    }
    // Find nearest help centre
    let nearest = null;
    let minDist = Infinity;
    for (const centre of helpCentres) {
      let lat = centre.lat;
      let lng = centre.lng;
      // If lat/lng not present, try to parse from location string
      if ((lat === undefined || lng === undefined) && centre.location) {
        const coords = parseCoords(centre.location);
        if (coords) {
          lat = coords[0];
          lng = coords[1];
        }
      }
      if (lat !== undefined && lng !== undefined) {
        const dist = getDistance(userCoords[0], userCoords[1], lat, lng);
        if (dist < minDist) {
          minDist = dist;
          nearest = { ...centre, lat, lng };
        }
      }
    }
    if (!nearest) {
      toast({ title: uiText.noHelpCentres, description: uiText.noHelpCentresFound, variant: "destructive" });
      setIsLoading(false);
      return;
    }
    try {
      // Only use the nearest help centre as the destination for the AI
      const res = await getSafePath({
        ...values,
        helpCenters: [nearest], // Only the nearest help centre
      });
      setResult(res);
    } catch (error) {
      console.error("Error getting safe path:", error);
      toast({ title: uiText.aiError, description: uiText.couldNotGenerateSafePath, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Map className="h-5 w-5" />
          {uiText.safePathGuidance}
        </CardTitle>
        <CardDescription>{uiText.aiPoweredEvacuationRoutes}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="currentLocation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center justify-between">
                    {uiText.currentLocation}
                    <Button type="button" size="sm" variant="outline" onClick={fetchLocation} disabled={locLoading}>
                      {locLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />}
                      <span className="ml-2">{uiText.useMyLocation}</span>
                    </Button>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder={uiText.locationPlaceholder} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="disasterType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{uiText.disaster}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder={uiText.selectType} /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Earthquake">{uiText.earthquake}</SelectItem>
                        <SelectItem value="Flood">{uiText.flood}</SelectItem>
                        <SelectItem value="Wildfire">{uiText.wildfire}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="disasterSeverity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{uiText.severity}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder={uiText.selectSeverity} /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Low">{uiText.low}</SelectItem>
                        <SelectItem value="Moderate">{uiText.moderate}</SelectItem>
                        <SelectItem value="High">{uiText.high}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Route className="mr-2 h-4 w-4" />}
              {isLoading ? uiText.generating : uiText.findSafePath}
            </Button>
          </form>
        </Form>

        {/* Loader skeleton */}
        {isLoading && (
          <div className="mt-6 space-y-4 animate-pulse">
            <div className="p-4 bg-secondary/50 rounded-lg space-y-3">
              <div className="h-5 w-3/4 bg-muted rounded-md"></div>
              <div className="h-4 w-1/2 bg-muted rounded-md"></div>
              <div className="h-4 w-3/5 bg-muted rounded-md"></div>
              <div className="h-4 w-2/4 bg-muted rounded-md"></div>
            </div>
            <div className="aspect-video w-full bg-muted rounded-md"></div>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="mt-6 space-y-4">
            <div className="p-4 bg-secondary/50 rounded-lg space-y-3 text-sm">
              <h4 className="font-bold font-headline text-base">{uiText.recommendedEvacuationRoute}</h4>
              <div className="flex items-start gap-3">
                <Pin className="h-5 w-5 text-primary mt-0.5" />
                <p><span className="font-semibold">{uiText.destination}</span> {result.destination}</p>
              </div>
              <div className="flex items-start gap-3">
                <Route className="h-5 w-5 text-primary mt-0.5" />
                <p><span className="font-semibold">{uiText.path}</span> {result.safePath}</p>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <p><span className="font-semibold">{uiText.estimatedTime}</span> {result.estimatedTime}</p>
              </div>
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-primary" />
                <p><span className="font-semibold">{uiText.riskLevel}</span> {result.riskLevel}</p>
              </div>
            </div>
            {startCoords && endCoords && (
              <div className="aspect-video w-full rounded-md overflow-hidden border">
                <DynamicMap start={startCoords} end={endCoords} pathString={result.safePath} />
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
