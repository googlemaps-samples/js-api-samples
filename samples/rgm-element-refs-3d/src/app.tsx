/**
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

// [START maps_rgm_element_refs_3d]
import React, { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
    MapsSetup,
    MapsLibraryLoader,
    type LibraryName,
} from '@googlemaps/react';

const API_KEY = 'GOOGLE_MAPS_API_KEY';
const SETUP_OPTIONS = { key: API_KEY };
const LIBRARIES: LibraryName[] = ['maps3d', 'marker'];

const INITIAL_CENTER = { lat: 37.4220656, lng: -122.0840897, altitude: 100 };
const INITIAL_RANGE = 2500;
const INITIAL_TILT = 0;

function MapContent() {
    const [markerPosition, setMarkerPosition] =
        useState<google.maps.LatLngAltitudeLiteral | null>(null);

    // [START maps_rgm_element_refs_3d_refs]
    // Unlike 2D <gmp-map>, <gmp-map-3d> has no .innerMap property;
    // the Map3DElement ref is the map instance directly.
    const mapRef = useRef<google.maps.maps3d.Map3DElement>(null);
    const markerRef =
        useRef<google.maps.maps3d.Marker3DInteractiveElement>(null);
    // [END maps_rgm_element_refs_3d_refs]

    // [START maps_rgm_element_refs_3d_handle_map_click]
    // <gmp-map-3d> natively dispatches gmp-click (LocationClickEvent),
    // which React 19 binds directly via the lowercase ongmp-click prop.
    const handleMapClick = (event: google.maps.maps3d.LocationClickEvent) => {
        if (!event.position) return;

        const position = event.position.toJSON();
        setMarkerPosition(position);

        // Imperatively fly the camera using mapRef.current (leaving center uncontrolled).
        if (mapRef.current) {
            mapRef.current.flyCameraTo({
                endCamera: {
                    center: position,
                    range: mapRef.current.range ?? INITIAL_RANGE,
                    tilt: mapRef.current.tilt ?? INITIAL_TILT,
                    heading: mapRef.current.heading ?? 0,
                },
                durationMillis: 1000,
            });
        }
    };
    // [END maps_rgm_element_refs_3d_handle_map_click]

    // [START maps_rgm_element_refs_3d_marker_click]
    const handleMarkerClick = (
        event: google.maps.maps3d.LocationClickEvent
    ) => {
        // gmp-click bubbles up the DOM tree in 3D; stop propagation so clicking
        // the marker does not also fire <gmp-map-3d>'s ongmp-click handler.
        event.stopPropagation();

        if (mapRef.current && markerPosition) {
            mapRef.current.flyCameraTo({
                endCamera: {
                    center: markerPosition,
                    range: 500,
                    tilt: 65,
                    heading: mapRef.current.heading ?? 0,
                },
                durationMillis: 800,
            });
        }
    };
    // [END maps_rgm_element_refs_3d_marker_click]

    return (
        <gmp-map-3d
            ref={mapRef}
            center={INITIAL_CENTER}
            range={INITIAL_RANGE}
            tilt={INITIAL_TILT}
            mode="ROADMAP"
            mapId="DEMO_MAP_ID"
            ongmp-click={handleMapClick}>
            {/* [START maps_rgm_element_refs_3d_marker] */}
            {markerPosition && (
                <gmp-marker-3d-interactive
                    ref={markerRef}
                    position={markerPosition}
                    altitudeMode="ABSOLUTE"
                    extruded={true}
                    title="Click me to fly in closer!"
                    ongmp-click={handleMarkerClick}></gmp-marker-3d-interactive>
            )}
            {/* [END maps_rgm_element_refs_3d_marker] */}
        </gmp-map-3d>
    );
}

// [START maps_rgm_element_refs_3d_app]
function ViewWithAMap() {
    // Render <MapContent /> inside <MapsLibraryLoader> so its hooks and refs
    // (including any useMapsLibrary() or useEffect logic) execute only after
    // Suspense resolves and <gmp-map-3d> mounts.
    return (
        <MapsLibraryLoader
            libraries={LIBRARIES}
            fallback={<div>Loading Map...</div>}>
            <MapContent />
        </MapsLibraryLoader>
    );
}

export default function App() {
    return (
        <>
            <MapsSetup options={SETUP_OPTIONS} />
            <ViewWithAMap />
        </>
    );
}
// [END maps_rgm_element_refs_3d_app]

export function renderToDom(container: HTMLElement) {
    const root = createRoot(container);
    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}
// [END maps_rgm_element_refs_3d]
