/**
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

// [START maps_map_geolocation]
// Note: This example requires that you consent to location sharing when
// prompted by your browser. If you see the error "The Geolocation service
// failed.", it means you probably did not give permission for the browser to
// locate you.
async function init(): Promise<void> {
    // Request needed libraries.
    const { InfoWindow } = await google.maps.importLibrary('maps');

    const mapElement = document.querySelector('gmp-map')!;
    const innerMap = mapElement.innerMap;
    const infoWindow = new InfoWindow({
        ariaLabel: 'Geolocation status',
    });

    const locationButton = document.getElementById('pan-to-location')!;

    locationButton.addEventListener('click', () => {
        // Try HTML5 geolocation.
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position: GeolocationPosition) => {
                    const pos = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    };

                    innerMap.setCenter(pos);
                    infoWindow.setPosition(pos);
                    infoWindow.setContent('Location found.');
                    infoWindow.open({ map: innerMap });
                },
                () => {
                    handleLocationError(
                        true,
                        infoWindow,
                        innerMap.getCenter(),
                        innerMap
                    );
                }
            );
        } else {
            // Browser doesn't support Geolocation.
            handleLocationError(
                false,
                infoWindow,
                innerMap.getCenter(),
                innerMap
            );
        }
    });
}

function handleLocationError(
    browserHasGeolocation: boolean,
    infoWindow: google.maps.InfoWindow,
    pos: google.maps.LatLng | undefined,
    innerMap: google.maps.Map
): void {
    if (pos) {
        infoWindow.setPosition(pos);
    }
    infoWindow.setContent(
        browserHasGeolocation
            ? 'Error: The Geolocation service failed.'
            : "Error: Your browser doesn't support geolocation."
    );
    infoWindow.open({ map: innerMap });
}

void init();
// [END maps_map_geolocation]
