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
const INITIAL_CENTER = { lat: 37.4220656, lng: -122.0840897, altitude: 100 };
// [START maps_rgm_basic_3d_map_map_app]
function MapApp() {
    return (React.createElement(React.Fragment, null,
        React.createElement("gmp-map-3d", { center: INITIAL_CENTER, range: 3000, tilt: 67.5, mode: "HYBRID" },
            React.createElement("gmp-marker-3d", { position: INITIAL_CENTER }))));
}
// [END maps_rgm_basic_3d_map_map_app]
// [START maps_rgm_basic_3d_map_component]
export default function App() {
    return (React.createElement(React.Fragment, null,
        React.createElement(MapsSetup, { options: {
                key: API_KEY,
                language: 'en',
            } }),
        React.createElement(MapsLibraryLoader, { libraries: ['maps3d', 'marker'], fallback: React.createElement("div", null, "Loading Map...") },
            React.createElement(MapApp, null))));
}
// [END maps_rgm_basic_3d_map_component]
/**
 * For simplicity, the React component (App) and the DOM rendering logic
 * (renderToDom) are combined into a single file. This allows readers to
 * copy-paste a single cohesive snippet to see the complete React context,
 * rather than having to piece together separate files.
 */
export function renderToDom(container) {
    const root = createRoot(container);
    root.render(React.createElement(React.StrictMode, null,
        React.createElement(App, null)));
}
// [END maps_rgm_basic_3d_map]
