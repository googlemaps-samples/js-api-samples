# Google Maps JavaScript Sample

## rgm-element-refs

This sample demonstrates working with 2D Web Component refs and handling map and
interactive marker click events on `<gmp-map>` using `@googlemaps/react`.

## Setup

### Before starting run:

`npm i`

### Run an example on a local web server

`cd samples/rgm-element-refs`
`npm start`

### Build an individual example

`cd samples/rgm-element-refs`
`npm run build`

From 'samples':

`npm run build --workspace=rgm-element-refs/`

### Build all of the examples.

From 'samples':

`npm run build-all`

### Run lint to check for problems

`cd samples/rgm-element-refs`
`npx eslint src/app.tsx`

## Feedback

For feedback related to this sample, please open a new issue on
[GitHub](https://github.com/googlemaps-samples/js-api-samples/issues).

## Handling Refs and Click Events on `<gmp-map>`

When integrating `@googlemaps/react` and official Google Maps Web Components in
a React application, this sample demonstrates how to combine declarative custom
elements with imperative `google.maps.Map` APIs:

### 1. `<MapsSetup>`, Self-Contained `<MapsLibraryLoader>`, and Child Hooks

- `<MapsSetup>` is rendered at the root of `App` to configure the Google Maps
  JavaScript API loader options (`key`).
- `ViewWithAMap` represents any feature or view component in your application
  that includes a map, encapsulating
  `<MapsLibraryLoader libraries={['maps', 'marker']}>` so parent components do
  not need to manage its library dependencies.
- `MapContent` is rendered as a child component inside `<MapsLibraryLoader>`'s
  React Suspense boundary so `<gmp-map>` mounts—and its `useRef` and `useEffect`
  hooks run—only after the required libraries and custom elements are
  registered.

### 2. Extracting `innerMap` from `<gmp-map>` Refs

Unlike 3D `<gmp-map-3d>` (see `rgm-element-refs-3d`), 2D `<gmp-map>` exposes its
imperative `google.maps.Map` instance via `mapRef.current.innerMap`:

- `INITIAL_CENTER` and `INITIAL_ZOOM` are defined at module scope so their
  references stay stable across renders, leaving `<gmp-map>` uncontrolled so
  users can pan and zoom freely.
- A `useEffect` hook reads `mapRef.current.innerMap` after mount so imperative
  methods such as `map.panTo(...)` and `map.setZoom(...)` can be called without
  locking the camera to React state.

### 3. Map Click Listeners vs. Declarative Marker `ongmp-click`

- **Map clicks (`innerMap.addListener`):** Because `<gmp-map>` does not dispatch
  a native DOM click event with map coordinates, a `useEffect` hook attaches
  `map.addListener('click', ...)` to update the marker state and call
  `map.panTo(latLng)`, cleaning up the listener on unmount with
  `google.maps.event.removeListener(clickListener)`.
- **Marker clicks (`ongmp-click`):** `<gmp-advanced-marker>` sets
  `gmpClickable={true}` to intercept clicks and binds the native `gmp-click`
  custom event directly in React 19 via the lowercase `ongmp-click` prop to
  imperatively zoom in (`map.setZoom(14)`).
