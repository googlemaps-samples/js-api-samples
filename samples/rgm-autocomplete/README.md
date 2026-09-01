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

### Two way binding and map freezing

To prevent the map from freezing when a user pans, we extract the initial
center and zoom into stable constants. If we passed inline objects
(e.g., `center={{ lat: 40.7, lng: -73.9 }}`) directly into the JSX, React
would create a new object reference on every render. Because the map's
`bounds_changed` event triggers frequent re-renders, React would continuously
force the map to snap back to those inline coordinates, locking the UI!
Setting the `INITIAL_CENTER` and `INITIAL_ZOOM` outside of the component
prevents React from re-rendering the map on every `bounds_changed` event,
which would cause the map to freeze.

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
  `locationRestriction`) to serialize into useless `"[object Object]"`
  attributes.

### Declarative `<gmp-place-autocomplete>` and Control Slots

`<gmp-place-autocomplete>` is rendered declaratively inside `<gmp-map>` using
`slot="control-inline-start-block-start"` to position the search box over the
map, and listens for selections via React 19's `ongmp-select` event prop.

### Viewport Syncing (`locationRestriction`) & Stable Initial Coordinates

- `INITIAL_CENTER` and `INITIAL_ZOOM` are defined at module scope so frequent
  `bounds_changed` re-renders do not push new object references to `<gmp-map>`
  and freeze user panning.
- `map.getBounds()?.toJSON()` is synced from `mapRef.current.innerMap` into
  state and passed to `locationRestriction={boundsLiteral}` to restrict
  predictions to the visible map area, with `listener.remove()` cleaning up on
  unmount.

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
