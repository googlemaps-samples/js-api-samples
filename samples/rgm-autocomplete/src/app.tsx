/**
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */
// [START maps_rgm_autocomplete]
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { MapsSetup, MapsLibraryLoader } from '@googlemaps/react';

const API_KEY = 'GOOGLE_MAPS_API_KEY';

// Extract initial map center and zoom into stable constants to prevent map freezing.
const INITIAL_CENTER = { lat: 40.749933, lng: -73.98633 };
const INITIAL_ZOOM = 13;

function MapContent() {
    const [selectedPlace, setSelectedPlace] =
        useState<google.maps.places.Place | null>(null);

    const mapRef = useRef<google.maps.MapElement>(null);
    const autocompleteRef =
        useRef<google.maps.places.PlaceAutocompleteElement>(null);
    const markerRef = useRef<google.maps.marker.AdvancedMarkerElement>(null);
    const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);
    const [map, setMap] = useState<google.maps.Map | null>(null);

    // Initialize InfoWindow and extract underlying google.maps.Map
    useEffect(() => {
        infoWindowRef.current ??= new google.maps.InfoWindow();
        const innerMap = mapRef.current?.innerMap;
        if (innerMap) {
            innerMap.setOptions({ mapTypeControl: false });
            setMap(innerMap);
        }
    }, []);

    // Sync map bounds directly to the autocomplete element via a ref on 'idle'
    // to avoid triggering React re-renders while panning or zooming.
    useEffect(() => {
        if (!map) return;

        const syncBounds = () => {
            const bounds = map.getBounds();
            if (bounds && autocompleteRef.current) {
                autocompleteRef.current.locationRestriction = bounds.toJSON();
            }
        };

        syncBounds();
        const listener = map.addListener('idle', syncBounds);

        return () => {
            listener.remove();
        };
    }, [map]);

    const handlePlaceSelect = useCallback(
        (event: google.maps.places.PlacePredictionSelectEvent) => {
            const place = event.placePrediction.toPlace();

            void place
                .fetchFields({
                    fields: [
                        'location',
                        'viewport',
                        'displayName',
                        'formattedAddress',
                    ],
                })
                .then(() => {
                    if (!map) return;

                    if (place.viewport) {
                        map.fitBounds(place.viewport);
                    } else if (place.location) {
                        map.setCenter(place.location);
                        map.setZoom(15);
                    }

                    setSelectedPlace(place);
                })
                .catch(console.error);
        },
        [map]
    );

    // Open the InfoWindow in an effect after React mounts <gmp-advanced-marker>
    // and populates markerRef.current (which is still null during handlePlaceSelect
    // on the very first selection).
    useEffect(() => {
        if (
            !selectedPlace ||
            !map ||
            !infoWindowRef.current ||
            !markerRef.current
        ) {
            return;
        }

        const content = document.createElement('div');
        const title = document.createElement('span');
        title.style.fontWeight = 'bold';
        title.textContent = selectedPlace.displayName ?? 'No name';

        const address = document.createElement('span');
        address.textContent = selectedPlace.formattedAddress ?? 'No address';

        content.append(title, document.createElement('br'), address);

        infoWindowRef.current.setContent(content);
        infoWindowRef.current.open({
            map,
            anchor: markerRef.current,
        });
    }, [selectedPlace, map]);

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <gmp-map
                ref={mapRef}
                center={INITIAL_CENTER}
                zoom={INITIAL_ZOOM}
                mapId="DEMO_MAP_ID">
                {/* 
                  Use an inline-start slot to position the search box over the map 
                  The gmp-map component natively supports DOM slots for controls.
                */}
                <div
                    slot="control-inline-start-block-start"
                    className="place-autocomplete-card"
                    style={{
                        backgroundColor: '#fff',
                        borderRadius: '5px',
                        boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px',
                        margin: '10px',
                        padding: '5px',
                        fontFamily: 'Roboto, sans-serif',
                        fontSize: 'small',
                        width: '300px',
                    }}>
                    <gmp-place-autocomplete
                        ref={autocompleteRef}
                        style={{ width: '100%', boxSizing: 'border-box' }}
                        placeholder="Search for a place..."
                        ongmp-select={
                            handlePlaceSelect
                        }></gmp-place-autocomplete>
                </div>

                {selectedPlace?.location && (
                    <gmp-advanced-marker
                        ref={markerRef}
                        position={selectedPlace.location}></gmp-advanced-marker>
                )}
            </gmp-map>
        </div>
    );
}

function ViewWithAutocomplete() {
    return (
        <>
            {/* [START maps_rgm_autocomplete_maps_library_loader] */}
            {/*
              --- REACT SUSPENSE, CUSTOM ELEMENTS & HOOKS ---
              ViewWithAutocomplete encapsulates its own <MapsLibraryLoader> dependencies
              and renders <MapContent /> inside the Suspense boundary. The loader pauses
              rendering until the scripts finish downloading, which guarantees:
              1. Custom elements are registered before React mounts the JSX (preventing
                 complex object props like center and position from serializing to
                 "[object Object]").
              2. MapContent's useRef and useEffect hooks (and any useMapsLibrary() calls)
                 execute only after Suspense resolves and <gmp-map> mounts.
            */}
            <MapsLibraryLoader
                libraries={['maps', 'marker', 'places']}
                fallback={<div>Loading Map...</div>}>
                <MapContent />
            </MapsLibraryLoader>
            {/* [END maps_rgm_autocomplete_maps_library_loader] */}
        </>
    );
}

export default function App() {
    return (
        <>
            <MapsSetup options={{ key: API_KEY }} />
            <ViewWithAutocomplete />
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
// [END maps_rgm_autocomplete]
