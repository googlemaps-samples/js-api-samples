# Google Maps JavaScript Sample

## rgm-element-refs-3d

This sample demonstrates working with 3D Web Component refs and handling map and
interactive marker click events on `<gmp-map-3d>` using `@googlemaps/react`.

## Setup

### Before starting run:

`npm i`

### Run an example on a local web server

`cd samples/rgm-element-refs-3d`
`npm start`

### Build an individual example

`cd samples/rgm-element-refs-3d`
`npm run build`

From 'samples':

`npm run build --workspace=rgm-element-refs-3d/`

### Build all of the examples.

From 'samples':

`npm run build-all`

### Run lint to check for problems

`cd samples/rgm-element-refs-3d`
`npx eslint src/app.tsx`

## Feedback

For feedback related to this sample, please open a new issue on
[GitHub](https://github.com/googlemaps-samples/js-api-samples/issues).

## Handling Refs and Click Events on `<gmp-map-3d>`

Unlike 2D `<gmp-map>` (see `rgm-element-refs`), 3D Web Components expose their
imperative methods and DOM events directly on the custom elements:

### 1. `<MapsSetup>`, Self-Contained `<MapsLibraryLoader>`, and Child Hooks

- `<MapsSetup>` is rendered at the root of `App` to configure the Google Maps
  JavaScript API loader options (`SETUP_OPTIONS`).
- `ViewWithAMap` represents any feature or view component in your application
  that includes a map, encapsulating `<MapsLibraryLoader libraries={LIBRARIES}>`
  so parent components do not need to manage its library dependencies.
- `MapContent` is rendered as a child component inside `<MapsLibraryLoader>`'s
  React Suspense boundary so `<gmp-map-3d>` mounts—and its refs and hooks
  (including any `useMapsLibrary()` or `useEffect` logic) run—only after the
  required libraries and custom elements are registered.

### 2. Direct `Map3DElement` Refs (No `.innerMap`)

`<gmp-map-3d>` does not have an `.innerMap` property — `mapRef.current`
(`google.maps.maps3d.Map3DElement`) _is_ the map instance. Keeping
`center={INITIAL_CENTER}` stable leaves the map uncontrolled while
`mapRef.current.flyCameraTo(...)` smoothly animates the camera on click.

### 3. Declarative `ongmp-click` (`LocationClickEvent`)

- `<gmp-map-3d>` natively dispatches the DOM `gmp-click` event, which React 19
  binds directly via the lowercase **`ongmp-click`** prop (no `useEffect`
  listener setup/cleanup required).
- `event.position` (`google.maps.LatLngAltitude | null`) provides the 3D
  `{ lat, lng, altitude }` coordinate beneath the cursor.

### 4. Interactive Markers & Stopping Event Bubbling

- Use `<gmp-marker-3d-interactive>` (rather than `<gmp-marker-3d>`) when a 3D
  marker needs to receive clicks.
- Because `gmp-click` **bubbles up the DOM tree** in 3D, call
  `event.stopPropagation()` inside the marker's `ongmp-click` handler so
  clicking the marker flies in closer without re-triggering `<gmp-map-3d>`'s
  click handler.
