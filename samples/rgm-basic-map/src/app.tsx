/**
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

// [START maps_rgm_basic_map]
// [START maps_rgm_basic_map_component]
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MapsSetup, MapsLibraryLoader } from '@googlemaps/react';

const API_KEY = 'GOOGLE_MAPS_API_KEY';

const INITIAL_CENTER = { lat: 37.4220656, lng: -122.0840897 };

export default function App() {
    return (
        <>
            {/* [START maps_rgm_basic_map_maps_setup] */}
            <MapsSetup
                options={{
                    key: API_KEY,
                    language: 'en',
                    region: 'CA',
                }}
            />
            {/* [END maps_rgm_basic_map_maps_setup] */}
            <ViewWithAMap />
        </>
    );
}
// [END maps_rgm_basic_map_component]

// [START maps_rgm_basic_map_map_app]
function ViewWithAMap() {
    // Note: If you add useMapsLibrary() or useRef + useEffect, place them in a
    // child component inside <MapsLibraryLoader> so they run after Suspense resolves.
    return (
        <>
            {/* [START maps_rgm_basic_map_maps_library_loader] */}
            <MapsLibraryLoader
                libraries={['maps', 'marker']}
                fallback={<div>Loading Map...</div>}>
                {/* [START maps_rgm_basic_map_gmp_map] */}
                <gmp-map center={INITIAL_CENTER} zoom={10} mapId="DEMO_MAP_ID">
                    <gmp-advanced-marker
                        position={INITIAL_CENTER}
                        title="Mountain View, CA"></gmp-advanced-marker>
                </gmp-map>
                {/* [END maps_rgm_basic_map_gmp_map] */}
            </MapsLibraryLoader>
            {/* [END maps_rgm_basic_map_maps_library_loader] */}
        </>
    );
}
// [END maps_rgm_basic_map_map_app]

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
// [END maps_rgm_basic_map]
