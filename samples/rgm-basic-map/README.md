# Google Maps JavaScript Sample

## rgm-basic-map

This sample demonstrates using React with `@googlemaps/react` to render a map
with an Advanced Marker using declarative Google Maps Web Components.

## Setup

### Before starting run:

`npm i`

### Run an example on a local web server

`cd samples/rgm-basic-map`
`npm start`

### Build an individual example

`cd samples/rgm-basic-map`
`npm run build`

From 'samples':

`npm run build --workspace=rgm-basic-map/`

### Build all of the examples.

From 'samples':

`npm run build-all`

### Run lint to check for problems

`cd samples/rgm-basic-map`
`npx eslint src/app.tsx`

## Feedback

For feedback related to this sample, please open a new issue on
[GitHub](https://github.com/googlemaps-samples/js-api-samples/issues).

## Integrating React with the Google Maps JavaScript API

When integrating Google Maps within a React application, this sample implements
several key best practices using the `@googlemaps/react` library and official
Google Maps Web Components:

### `<MapsSetup>` and `<MapsLibraryLoader>`

- `<MapsSetup>` is rendered at the root of the application (`App`) to configure
  the Google Maps JavaScript API loader options (API key, language, and region).
- `ViewWithAMap` represents any feature or view component in your application
  that includes a map—because `<gmp-map>` works directly in JSX like a standard
  HTML element, you do not need dedicated wrapper components around it. It
  encapsulates `<MapsLibraryLoader>` to load its own `maps` and `marker`
  library dependencies, acting as a React Suspense boundary that renders
  `<gmp-map>` only after the custom elements are registered.
- **Adding hooks:** If you add `useMapsLibrary()` or `useRef` + `useEffect` to
  interact with the map imperatively, extract `<gmp-map>` and those hooks into a
  child component rendered inside `<MapsLibraryLoader>` so they execute after
  Suspense resolves.

### Declarative `<gmp-map>` and Stable References

Instead of manually instantiating `new google.maps.Map()` and attaching it to a
DOM node, `<gmp-map>` defines the map declaratively in JSX:

- `INITIAL_CENTER` is defined outside the component scope so its object reference
  remains stable across renders, preventing React from snapping the camera back
  when the user pans the map.
- The `mapId` property is provided to enable Cloud-based Maps Styling and
  Advanced Markers.

### Advanced Markers (`<gmp-advanced-marker>`)

The legacy `google.maps.Marker` class is deprecated. This sample uses the
`<gmp-advanced-marker>` custom element inside `<gmp-map>` to declaratively render
an `AdvancedMarkerElement` on the map.

The `<gmp-advanced-marker>` requires a `mapId` to be set on the parent
`<gmp-map>` element.
