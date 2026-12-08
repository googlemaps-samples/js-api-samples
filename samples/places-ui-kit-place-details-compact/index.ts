/*
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

// [START maps_places_ui_kit_place_details_compact]
async function init() {
    await Promise.all([
        // The Places library contains the Places UI Kit elements, including
        // <gmp-place-details-compact>. Once it loads, the element in the HTML requests the place
        // and renders it.
        google.maps.importLibrary('places'),
        // The Maps and Marker libraries contain <gmp-map> and <gmp-advanced-marker>.
        google.maps.importLibrary('maps'),
        google.maps.importLibrary('marker'),
    ]);
}

void init();
// [END maps_places_ui_kit_place_details_compact]
