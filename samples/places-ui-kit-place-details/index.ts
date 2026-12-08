/*
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

// [START maps_places_ui_kit_place_details]
async function init() {
    // The Places library contains the Places UI Kit elements, including <gmp-place-details>.
    // Once it loads, the element in the HTML requests the place and renders it.
    await google.maps.importLibrary('places');
}

void init();
// [END maps_places_ui_kit_place_details]
