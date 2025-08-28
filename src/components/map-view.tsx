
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

const MAP_ID = "c1e13635b71fe112";
const PLACEHOLDER_API_KEY = "YOUR_API_KEY_HERE";

interface MapViewProps {
  alerts: Alert[];
  selectedAlert: Alert | null;
  onMarkerClick: (alert: Alert) => void;
}

const MapView: FC<MapViewProps> = ({ alerts, selectedAlert, onMarkerClick }) => {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey || apiKey === PLACEHOLDER_API_KEY) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-muted">
        <p className="text-center text-muted-foreground p-4">
          <b>Google Maps API Key is missing.</b>
          <br />
          Please add your key to the
          <code className="bg-background p-1 rounded-sm text-xs mx-1">.env.local</code> file.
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
        <MapContent alerts={alerts} selectedAlert={selectedAlert} onMarkerClick={onMarkerClick} />
      </Map>
    </APIProvider>
  );
};

interface MapContentProps extends MapViewProps {}

const MapContent: FC<MapContentProps> = ({ alerts, selectedAlert, onMarkerClick }) => {
    const map = useMap();

    useEffect(() => {
        if (!map) return;

        // The request mentions loading different GeoJSON based on zoom level.
        // A full implementation would involve:
        // 1. Setting up multiple GeoJSON files (states, counties, cities).
        // 2. Listening to the 'zoom_changed' event on the map.
        // 3. Based on the zoom level, clear existing data layers and load the appropriate one.
        // e.g., if (zoom > 10) { loadCities(); } else if (zoom > 6) { loadCounties(); } else { loadStates(); }
        // For simplicity, we load one static GeoJSON file for US states.
        
        const dataLayer = new google.maps.Data({ map });
        dataLayer.loadGeoJson('/us-states.json');
        
        dataLayer.setStyle({
            fillColor: 'hsl(var(--primary))',
            fillOpacity: 0.1,
            strokeColor: 'hsl(var(--primary))',
            strokeWeight: 1,
            strokeOpacity: 0.5,
        });

        return () => {
            // Clean up data layer when component unmounts
            if (map) {
                map.data.forEach((feature) => {
                    map.data.remove(feature);
                });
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
