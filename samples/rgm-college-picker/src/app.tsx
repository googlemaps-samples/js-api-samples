/**
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

// [START maps_rgm_college_picker]
import React, { useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { MapsSetup, MapsLibraryLoader } from '@googlemaps/react';
import {
    PlaceReviews,
    PlaceDataProvider,
    PlaceDirectionsButton,
    IconButton,
    PlaceOverview,
    SplitLayout,
    OverlayLayout,
    PlacePicker,
} from '@googlemaps/extended-component-library/react';

import { OverlayLayout as TOverlayLayout } from '@googlemaps/extended-component-library/overlay_layout.js';
import { PlacePicker as TPlacePicker } from '@googlemaps/extended-component-library/place_picker.js';

// Define stable configuration constants.
const COUNTRIES = ['us', 'ca'];
const API_KEY = 'GOOGLE_MAPS_API_KEY';
const DEFAULT_CENTER = { lat: 38, lng: -98 };
const DEFAULT_ZOOM = 4;
const DEFAULT_ZOOM_WITH_LOCATION = 16;

function MapContent() {
    const overlayLayoutRef = useRef<TOverlayLayout>(null);
    const pickerRef = useRef<TPlacePicker>(null);
    const mapRef = useRef<google.maps.MapElement>(null);

    const [college, setCollege] = useState<
        google.maps.places.Place | undefined
    >(undefined);

    // Programmatically update the map camera when a new college is selected.
    useEffect(() => {
        const innerMap = mapRef.current?.innerMap;
        if (innerMap && college?.location) {
            innerMap.panTo(college.location);
            innerMap.setZoom(DEFAULT_ZOOM_WITH_LOCATION);
        }
    }, [college]);

    return (
        <div className="App">
            <SplitLayout rowReverse rowLayoutMinWidth={700}>
                <div className="SlotDiv" slot="fixed">
                    <OverlayLayout ref={overlayLayoutRef}>
                        {/* In React, custom element slots must be applied to standard
                        HTML wrapper elements (like a div), not directly to child components. */}
                        <div className="SlotDiv" slot="main">
                            <PlacePicker
                                className="CollegePicker"
                                ref={pickerRef}
                                forMap="gmap" // Automatically binds to gmp-map with id="gmap".
                                country={COUNTRIES}
                                type="university"
                                placeholder="Enter a college in the US or Canada"
                                onPlaceChange={() => {
                                    if (!pickerRef.current?.value) {
                                        setCollege(undefined);
                                    } else {
                                        setCollege(pickerRef.current.value);
                                    }
                                }}
                            />
                            <PlaceOverview
                                size="large"
                                place={college}
                                googleLogoAlreadyDisplayed>
                                <div slot="action" className="SlotDiv">
                                    <IconButton
                                        slot="action"
                                        variant="filled"
                                        onClick={() => {
                                            if (overlayLayoutRef.current)
                                                void overlayLayoutRef.current.showOverlay();
                                        }}>
                                        See Reviews
                                    </IconButton>
                                </div>
                                <div slot="action" className="SlotDiv">
                                    <PlaceDirectionsButton
                                        slot="action"
                                        variant="filled">
                                        Directions
                                    </PlaceDirectionsButton>
                                </div>
                            </PlaceOverview>
                        </div>
                        <div slot="overlay" className="SlotDiv">
                            <IconButton
                                className="CloseButton"
                                onClick={() => {
                                    if (overlayLayoutRef.current)
                                        void overlayLayoutRef.current.hideOverlay();
                                }}>
                                Close
                            </IconButton>
                            <PlaceDataProvider place={college}>
                                <PlaceReviews />
                            </PlaceDataProvider>
                        </div>
                    </OverlayLayout>
                </div>
                <div className="SplitLayoutContainer" slot="main">
                    <gmp-map
                        ref={mapRef}
                        id="gmap"
                        mapId="8c732c82e4ec29d9"
                        center={DEFAULT_CENTER}
                        zoom={DEFAULT_ZOOM}>
                        {college?.location && (
                            <gmp-advanced-marker
                                position={
                                    college.location
                                }></gmp-advanced-marker>
                        )}
                    </gmp-map>
                </div>
            </SplitLayout>
        </div>
    );
}

function ViewWithAMap() {
    // ViewWithAMap encapsulates its own <MapsLibraryLoader> dependencies and
    // renders <MapContent /> inside the Suspense boundary. This guarantees that
    // <gmp-map>, <gmp-advanced-marker>, and ECL components like <PlacePicker>
    // have their libraries ready on mount, and that MapContent's useRef and
    // useEffect hooks (and any useMapsLibrary() calls) run after Suspense resolves.
    return (
        <MapsLibraryLoader
            libraries={['maps', 'marker', 'places']}
            fallback={<div>Loading Map...</div>}>
            <MapContent />
        </MapsLibraryLoader>
    );
}

export default function App() {
    return (
        <>
            <MapsSetup
                options={{
                    key: API_KEY,
                }}
            />
            <ViewWithAMap />
        </>
    );
}

export function renderToDom(container: HTMLElement) {
    const root = createRoot(container);
    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}
// [END maps_rgm_college_picker]
