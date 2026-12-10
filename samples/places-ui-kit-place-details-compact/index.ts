/*
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

// [START maps_places_ui_kit_place_details_compact]
async function init() {
    // Load the 3D Maps library, for the map and the popover, and the Places library, for the
    // Place Details Compact element.
    const [{ PlaceClickEvent }] = await Promise.all([
        google.maps.importLibrary('maps3d'),
        google.maps.importLibrary('places'),
    ]);

    // Stop the map from opening its own place card when a place icon is selected. This prevents
    // the default map popover from conflicting with the custom popover added to the map.
    const map = document.querySelector('gmp-map-3d')!;
    map.addEventListener('gmp-click', (event) => {
        if (event instanceof PlaceClickEvent) {
            event.preventDefault();
        }
    });
}

void init();
// [END maps_places_ui_kit_place_details_compact]
