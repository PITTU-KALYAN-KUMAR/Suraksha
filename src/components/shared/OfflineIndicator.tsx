"use client";

import { useState, useEffect } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { WifiOff, Wifi } from "lucide-react";

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true);
  const [showOfflineAlert, setShowOfflineAlert] = useState(false);

  useEffect(() => {
    const updateOnlineStatus = () => {
      const online = navigator.onLine;
      setIsOnline(online);
      
      if (!online) {
        setShowOfflineAlert(true);
      } else if (showOfflineAlert) {
        // Show reconnected message briefly
        setTimeout(() => setShowOfflineAlert(false), 3000);
      }
    };

    // Set initial status
    updateOnlineStatus();

    // Listen for online/offline events
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, [showOfflineAlert]);

  if (!showOfflineAlert) return null;

  return (
    <Alert 
      className={`fixed top-4 left-4 right-4 z-50 mx-auto max-w-md ${
        isOnline ? 'border-green-500 bg-green-50' : 'border-yellow-500 bg-yellow-50'
      }`}
    >
      {isOnline ? (
        <Wifi className="h-4 w-4 text-green-600" />
      ) : (
        <WifiOff className="h-4 w-4 text-yellow-600" />
      )}
      <AlertDescription className={isOnline ? 'text-green-700' : 'text-yellow-700'}>
        {isOnline 
          ? "You're back online! Emergency features are fully available."
          : "You're offline. Some features may be limited, but emergency functions still work."
        }
      </AlertDescription>
    </Alert>
  );
}