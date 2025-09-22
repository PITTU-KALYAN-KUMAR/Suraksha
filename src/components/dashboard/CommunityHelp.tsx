"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Handshake, HandHeart, MapPinned, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { useState, useEffect } from "react";
import CommunityMapModal from "./CommunityMapModal";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, query, orderBy, onSnapshot } from "firebase/firestore";
import { useUIText } from "@/lib/language-context";

function CommunityHelp() {
  const { toast } = useToast();
  const uiText = useUIText();
  const [message, setMessage] = useState("");
  const [type, setType] = useState<"offer" | "request" | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [helpList, setHelpList] = useState<any[]>([]);
  const [mapOpen, setMapOpen] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "communityHelp"), orderBy("timestamp", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setHelpList(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const handleSubmit = async () => {
    if (!type || !message.trim()) return;
    setSubmitting(true);
    try {
      await addDoc(collection(db, "communityHelp"), {
        type,
        message,
        timestamp: serverTimestamp(),
        // Optionally add user info here
      });
      toast({ title: type === "offer" ? uiText.helpOffered : uiText.requestSent, description: uiText.postVisibleToCommunity });
      setMessage("");
      setType(null);
    } catch (e) {
      toast({ variant: "destructive", title: uiText.error, description: uiText.couldNotSubmit });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Handshake className="h-5 w-5" />
          {uiText.communityHelp}
        </CardTitle>
        <CardDescription>{uiText.communityHelpDescription}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2 mb-2">
          <Button variant={type === "offer" ? "default" : "outline"} onClick={() => setType("offer")}>
            <HandHeart className="h-5 w-5 mr-1 text-green-500" /> {uiText.iCanHelp}
          </Button>
          <Button variant={type === "request" ? "default" : "outline"} onClick={() => setType("request")}>
            <Handshake className="h-5 w-5 mr-1 text-blue-500" /> {uiText.iNeedHelp}
          </Button>
        </div>
        {type && (
          <div className="flex flex-col gap-2">
            <textarea
              className="border rounded p-2 w-full min-h-[60px]"
              placeholder={type === "offer" ? uiText.describeHowHelp : uiText.describeWhatHelp}
              value={message}
              onChange={e => setMessage(e.target.value)}
              maxLength={200}
            />
            <Button onClick={handleSubmit} disabled={submitting || !message.trim()}>
              {submitting ? uiText.posting : type === "offer" ? uiText.postOffer : uiText.postRequest}
            </Button>
          </div>
        )}
        <div className="mt-4">
          <h4 className="font-semibold mb-2 text-sm text-gray-700">{uiText.recentCommunityPosts}</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {helpList.length === 0 && <div className="text-xs text-gray-400">{uiText.noPostsYet}</div>}
            {helpList.map((item) => (
              <div key={item.id} className="flex items-start gap-2 p-2 rounded border bg-gray-50">
                <div className="pt-1">
                  {item.type === "offer" ? <HandHeart className="h-4 w-4 text-green-500" /> : <Handshake className="h-4 w-4 text-blue-500" />}
                </div>
                <div className="flex-1">
                  <div className="text-xs text-gray-700 mb-1">{item.type === "offer" ? uiText.offerToHelp : uiText.requestForHelp}</div>
                  <div className="text-sm text-gray-900">{item.message}</div>
                  <div className="text-[10px] text-gray-400 mt-1">{item.timestamp?.toDate?.().toLocaleString?.() || uiText.justNow}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative aspect-video w-full rounded-md overflow-hidden border mt-4">
          <Image src="https://picsum.photos/seed/map/400/225" alt="Map of help requests" fill style={{objectFit: 'cover'}} data-ai-hint="map satellite" />
          <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
            <Button variant="secondary" onClick={() => setMapOpen(true)}>
              <MapPinned className="mr-2 h-4 w-4" />
              {uiText.openMapView}
            </Button>
          </div>
          <CommunityMapModal open={mapOpen} onClose={() => setMapOpen(false)} />
        </div>
      </CardContent>
    </Card>
  );
}

export default CommunityHelp;
