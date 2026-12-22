# Google Maps JavaScript Sample

## rgm-autocomplete

This sample demonstrates using the declarative `<gmp-place-autocomplete>` Web
Component within a React application using `@googlemaps/react` to search for
places, sync viewport bounds, and display results with an Advanced Marker and
`InfoWindow`.

## Setup

### Before starting run:

`npm i`

### Run an example on a local web server

`cd samples/rgm-autocomplete`
`npm start`

### Build an individual example

`cd samples/rgm-autocomplete`
`npm run build`

From 'samples':

`npm run build --workspace=rgm-autocomplete/`

### Build all of the examples.

From 'samples':

`npm run build-all`

### Run lint to check for problems

`cd samples/rgm-autocomplete`
`npx eslint src/app.tsx`

## Feedback

For feedback related to this sample, please open a new issue on
[GitHub](https://github.com/googlemaps-samples/js-api-samples/issues).

## Integrating Place Autocomplete with `@googlemaps/react`

When integrating Google Maps Place Autocomplete within a React application, this
sample implements several key best practices using `@googlemaps/react` and
official Google Maps Web Components:

### Stable initial map references

To prevent the map from snapping back when a component re-renders (for example,
when selecting a place updates `selectedPlace` state), we extract the initial
center and zoom into module-scope constants (`INITIAL_CENTER` and
`INITIAL_ZOOM`). If we passed inline objects (e.g.,
`center={{ lat: 40.7, lng: -73.9 }}`) directly into the JSX, React would create
a new object reference on every render and reset the user's viewport.

### `<MapsSetup>`, Self-Contained `<MapsLibraryLoader>`, and Child Hooks

- `<MapsSetup>` is rendered at the root of `App` to configure the Google Maps
  JavaScript API loader options (`key`).
- `ViewWithAutocomplete` represents any feature or view component in your
  application that includes Place Autocomplete and a map, encapsulating
  `<MapsLibraryLoader libraries={['maps', 'marker', 'places']}>` so parent
  components do not need to manage its library dependencies.
- `MapContent` is rendered as a child component inside `<MapsLibraryLoader>`'s
  React Suspense boundary so `<gmp-map>`, `<gmp-place-autocomplete>`, and
  `<gmp-advanced-marker>` mount—and `MapContent`'s `useRef` and `useEffect`
  hooks run—only after the custom elements are registered in the browser.
  Rendering before element registration would cause complex object props (like
  `center` and `position`) to serialize into useless `"[object Object]"`
  attributes.

### Declarative `<gmp-place-autocomplete>` and Control Slots

`<gmp-place-autocomplete>` is rendered declaratively inside `<gmp-map>` using
`slot="control-inline-start-block-start"` to position the search box over the
map, and listens for selections via React 19's `ongmp-select` event prop.

### Viewport Syncing (`locationRestriction`) Without Drag Re-renders

- `mapRef.current.innerMap` listens for `idle` (instead of `bounds_changed`,
  which fires on every drag frame) and assigns
  `autocompleteRef.current.locationRestriction = bounds.toJSON()` directly via a
  ref, with `listener.remove()` cleaning up on unmount.
- Updating `locationRestriction` through a ref instead of React state avoids
  re-rendering `MapContent` during or after panning and zooming.
- `handlePlaceSelect` is memoized with `useCallback` so `ongmp-select` is not
  unnecessarily detached and re-attached across renders, and
  `<gmp-advanced-marker>` receives `selectedPlace.location` directly without
  allocating a new object on each render.

### Handling Selections: `toPlace()`, `fetchFields()`, and `InfoWindow`

- When a prediction is selected (`gmp-select`), the handler converts
  `event.placePrediction.toPlace()`, fetches
  `['location', 'viewport', 'displayName', 'formattedAddress']`, frames the map
  (`fitBounds` or `setCenter`), and updates `selectedPlace` state.
- Because `<gmp-advanced-marker ref={markerRef}>` renders conditionally on
  `selectedPlace?.location`, `markerRef.current` is populated only after React
  commits the render — so `infoWindowRef.current.open(...)` runs inside a
  `useEffect` watching `[selectedPlace, map]` to ensure it opens reliably on the
  first selection as well as subsequent ones.
