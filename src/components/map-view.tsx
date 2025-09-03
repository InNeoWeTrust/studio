
"use client";

import { useState, useEffect, type FC } from "react";
import {
  APIProvider,
  Map,
  AdvancedMarker,
  useMap,
} from "@vis.gl/react-google-maps";
import type { Alert } from "@/lib/types";
import { CommunityIcon, OfficialIcon } from "./icons";
import { ALERT_CATEGORIES, type AlertCategory } from "@/lib/data";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const MAP_ID = "c1e13635b71fe112";
const PLACEHOLDER_API_KEY = "YOUR_API_KEY_HERE";

interface MapViewProps {
  alerts: Alert[];
  selectedAlert: Alert | null;
  onMarkerClick: (alert: Alert) => void;
  showFilters?: boolean;
}

const MapView: FC<MapViewProps> = ({ alerts, selectedAlert, onMarkerClick, showFilters = true }) => {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const [filteredAlerts, setFilteredAlerts] = useState(alerts);
  const [selectedCategories, setSelectedCategories] = useState<Set<AlertCategory>>(
    new Set(ALERT_CATEGORIES)
  );
  const [isFilterVisible, setIsFilterVisible] = useState(false);

  const handleCategoryChange = (
    category: AlertCategory,
    isSelected: boolean
  ) => {
    setSelectedCategories((prev) => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(category);
      } else {
        newSet.delete(category);
      }
      return newSet;
    });
  };

  useEffect(() => {
    const newFilteredAlerts = alerts.filter((alert) =>
      selectedCategories.has(alert.category)
    );
    setFilteredAlerts(newFilteredAlerts);
  }, [selectedCategories, alerts]);

  if (!apiKey || apiKey === PLACEHOLDER_API_KEY) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-muted">
        <p className="text-center text-muted-foreground p-4">
          <b>Google Maps API Key is missing or invalid.</b>
          <br />
          Please add your key to the
          <code className="bg-background p-1 rounded-sm text-xs mx-1">.env.local</code> file and ensure billing is enabled for your Google Cloud project.
        </p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={{ lat: 39.8283, lng: -98.5795 }}
        defaultZoom={4}
        gestureHandling={"greedy"}
        disableDefaultUI={true}
        mapId={MAP_ID}
        className="h-full w-full border-none"
      >
        <MapContent alerts={filteredAlerts} selectedAlert={selectedAlert} onMarkerClick={onMarkerClick} />
        {showFilters && (
            <div className="absolute top-4 left-4 bg-background p-4 rounded-lg shadow-lg max-w-xs w-full">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold">Filter Alerts</h3>
                    <Button variant="ghost" size="icon" onClick={() => setIsFilterVisible(!isFilterVisible)} className="h-6 w-6">
                        {isFilterVisible ? <ChevronUp /> : <ChevronDown />}
                    </Button>
                </div>
                {isFilterVisible && (
                    <div className="space-y-2 max-h-[calc(100vh-12rem)] overflow-y-auto">
                        {ALERT_CATEGORIES.map((category) => (
                            <div key={category} className="flex items-center space-x-2">
                            <Checkbox
                                id={category}
                                checked={selectedCategories.has(category)}
                                onCheckedChange={(checked) =>
                                handleCategoryChange(category, !!checked)
                                }
                            />
                            <Label htmlFor={category} className="font-normal text-sm">
                                {category}
                            </Label>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        )}
        <div className="absolute top-4 right-4 bg-background p-3 rounded-lg shadow-lg">
            <h4 className="font-bold text-sm mb-2">Legend</h4>
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center rounded-full size-6 bg-primary">
                        <OfficialIcon className="size-3 text-primary-foreground" />
                    </div>
                    <span className="text-xs">Official</span>
                </div>
                <div className="flex items-center gap-2">
                     <div className="flex items-center justify-center rounded-full size-6 bg-accent">
                        <CommunityIcon className="size-3 text-accent-foreground" />
                    </div>
                    <span className="text-xs">Community</span>
                </div>
            </div>
        </div>
      </Map>
    </APIProvider>
  );
};

interface MapContentProps {
  alerts: Alert[];
  selectedAlert: Alert | null;
  onMarkerClick: (alert: Alert) => void;
}

const MapContent: FC<MapContentProps> = ({ alerts, selectedAlert, onMarkerClick }) => {
    const map = useMap();

    useEffect(() => {
        if (!map) return;
        
        const dataLayer = new google.maps.Data({ map });
        
        // Ensure the path is correct - it should be in the `public` folder
        dataLayer.loadGeoJson('/us-states.json');
        
        dataLayer.setStyle({
            fillColor: 'hsl(var(--primary))',
            fillOpacity: 0.1,
            strokeColor: 'hsl(var(--primary))',
            strokeWeight: 1,
            strokeOpacity: 0.5,
        });

        // Cleanup function to remove layer when component unmounts
        return () => {
            // This check is tricky because map.data is not always available on cleanup
            try {
                 if (map && map.data) {
                    map.data.forEach((feature) => {
                        map.data.remove(feature);
                    });
                }
            } catch (e) {
                console.error("Error cleaning up map data layer:", e);
            }
        };

    }, [map]);


    useEffect(() => {
        if(selectedAlert && map) {
            map.panTo(selectedAlert.location);
            map.setZoom(12);
        }
    }, [selectedAlert, map]);

    return (
        <>
            {alerts.map((alert) => (
                <AdvancedMarker 
                    key={alert.id}
                    position={alert.location}
                    onClick={() => onMarkerClick(alert)}
                >
                    <div className="relative">
                        <div className={`flex items-center justify-center rounded-full size-8 shadow-lg transition-transform
                            ${alert.type === 'official' ? 'bg-primary' : 'bg-accent'}
                            ${selectedAlert?.id === alert.id ? 'scale-125 ring-2 ring-offset-2 ring-primary ring-offset-background' : ''}
                        `}>
                            {alert.type === 'official' 
                                ? <OfficialIcon className="size-4 text-primary-foreground" />
                                : <CommunityIcon className="size-4 text-accent-foreground" />
                            }
                        </div>
                    </div>
                </AdvancedMarker>
            ))}
        </>
    );
}

export default MapView;




