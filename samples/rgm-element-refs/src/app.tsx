/**
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */
// [START maps_rgm_element_refs]
import React, { useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { MapsSetup, MapsLibraryLoader } from '@googlemaps/react';
const API_KEY = 'GOOGLE_MAPS_API_KEY';
const INITIAL_CENTER = { lat: 37.4220656, lng: -122.0840897 };
const INITIAL_ZOOM = 10;
function MapContent() {
    const [markerPosition, setMarkerPosition] =
        useState<google.maps.LatLngLiteral | null>(null);
    // Use refs to access the underlying Web Components (<gmp-map> and <gmp-advanced-marker>).
    // [START maps_rgm_element_refs_marker_ref]
    const markerRef = useRef<google.maps.marker.AdvancedMarkerElement>(null);
    // [END maps_rgm_element_refs_marker_ref]
    // [START maps_rgm_element_refs_map_ref]
    const mapRef = useRef<google.maps.MapElement>(null);
    const [map, setMap] = useState<google.maps.Map | null>(null);
    // [END maps_rgm_element_refs_map_ref]
    // [START maps_rgm_element_refs_extract_inner_map]
    // Extract the map instance once and save it to state.
    useEffect(() => {
        if (mapRef.current) {
            setMap(mapRef.current.innerMap);
        }
    }, []);
    // [END maps_rgm_element_refs_extract_inner_map]
    // [START maps_rgm_element_refs_handle_map_click]
    // Set a map click listener; gmp-map does not expose a native web component click event.
    useEffect(() => {
        if (!map) return;
        const clickListener = map.addListener(
            'click',
            (e: google.maps.MapMouseEvent) => {
                const latLng = e.latLng;
                if (!latLng) return;
                // Update the marker's position.
                setMarkerPosition(latLng.toJSON());
                // Pan the map using the map instance.
                map.panTo(latLng);
            }
        );
        return () => {
            google.maps.event.removeListener(clickListener);
        };
    }, [map]);
    // [END maps_rgm_element_refs_handle_map_click]
    // [START maps_rgm_element_refs_marker_click]
    const handleMarkerClick = () => {
        if (map) {
            // Imperatively zoom in when the marker itself is explicitly clicked.
            map.setZoom(14);
        }
    };
    // [END maps_rgm_element_refs_marker_click]
    return (
        <gmp-map
            ref={mapRef}
            center={INITIAL_CENTER}
            zoom={INITIAL_ZOOM}
            mapId="DEMO_MAP_ID">
            {/* Set gmpClickable={true} to intercept clicks and fire ongmp-click. */}
            {/* [START maps_rgm_element_refs_marker] */}
            {markerPosition && (
                <gmp-advanced-marker
                    ref={markerRef}
                    position={markerPosition}
                    title="Click me to zoom in!"
                    gmpClickable={true}
                    ongmp-click={handleMarkerClick}></gmp-advanced-marker>
            )}
            {/* [END maps_rgm_element_refs_marker] */}
        </gmp-map>
    );
}
// [START maps_rgm_element_refs_app]
function ViewWithAMap() {
    // Render <MapContent /> inside <MapsLibraryLoader> so its useRef and
    // useEffect hooks execute only after Suspense resolves and <gmp-map> mounts.
    return (
        <MapsLibraryLoader
            libraries={['maps', 'marker']}
            fallback={<div>Loading Map...</div>}>
            <MapContent />
        </MapsLibraryLoader>
    );
}

export default function App() {
    return (
        <>
            <MapsSetup options={{ key: API_KEY }} />
            <ViewWithAMap />
        </>
    );
}
// [END maps_rgm_element_refs_app]
export function renderToDom(container: HTMLElement) {
    const root = createRoot(container);
    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}
// [END maps_rgm_element_refs]
