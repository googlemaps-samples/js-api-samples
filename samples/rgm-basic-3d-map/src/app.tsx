/**
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

// [START maps_rgm_basic_3d_map]
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MapsSetup, MapsLibraryLoader } from '@googlemaps/react';

const API_KEY = 'GOOGLE_MAPS_API_KEY';

const INITIAL_LOCATION = { lat: 37.4220656, lng: -122.0840897, altitude: 0 };

// [START maps_rgm_basic_3d_map_map_app]
function ViewWithAMap() {
    // Note: If you add useMapsLibrary() or useRef + useEffect, place them in a
    // child component inside <MapsLibraryLoader> so they run after Suspense resolves.
    return (
        <>
            {/* [START maps_rgm_basic_3d_map_maps_library_loader] */}
            <MapsLibraryLoader
                libraries={['maps3d', 'marker']}
                fallback={<div>Loading Map...</div>}>
                {/* [START maps_rgm_basic_3d_map_gmp_map_3d] */}
                <gmp-map-3d
                    center={INITIAL_LOCATION}
                    range={3000}
                    tilt={0}
                    mode="ROADMAP">
                    <gmp-marker-3d position={INITIAL_LOCATION}></gmp-marker-3d>
                </gmp-map-3d>
                {/* [END maps_rgm_basic_3d_map_gmp_map_3d] */}
            </MapsLibraryLoader>
            {/* [END maps_rgm_basic_3d_map_maps_library_loader] */}
        </>
    );
}
// [END maps_rgm_basic_3d_map_map_app]

// [START maps_rgm_basic_3d_map_component]
export default function App() {
    return (
        <>
            {/* [START maps_rgm_basic_3d_map_maps_setup] */}
            <MapsSetup
                options={{
                    key: API_KEY,
                    language: 'en',
                }}
            />
            {/* [END maps_rgm_basic_3d_map_maps_setup] */}
            <ViewWithAMap />
        </>
    );
}
// [END maps_rgm_basic_3d_map_component]

/**
 * For simplicity, the React component (App) and the DOM rendering logic
 * (renderToDom) are combined into a single file. This allows readers to
 * copy-paste a single cohesive snippet to see the complete React context,
 * rather than having to piece together separate files.
 */
export function renderToDom(container: HTMLElement) {
    const root = createRoot(container);
    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}
// [END maps_rgm_basic_3d_map]
