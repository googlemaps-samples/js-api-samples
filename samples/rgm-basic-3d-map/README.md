# Google Maps JavaScript Sample

## rgm-basic-3d-map

This sample demonstrates using React with `@googlemaps/react` to render a
Photorealistic 3D Map with a 3D Marker using declarative Google Maps Web
Components.

## Setup

### Before starting run:

`npm i`

### Run an example on a local web server

`cd samples/rgm-basic-3d-map`
`npm start`

### Build an individual example

`cd samples/rgm-basic-3d-map`
`npm run build`

From 'samples':

`npm run build --workspace=rgm-basic-3d-map/`

### Build all of the examples.

From 'samples':

`npm run build-all`

### Run lint to check for problems

`cd samples/rgm-basic-3d-map`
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
  the Google Maps JavaScript API loader options (API key and language).
- `ViewWithAMap` represents any feature or view component in your application
  that includes a map—because `<gmp-map-3d>` works directly in JSX like a
  standard HTML element, you do not need dedicated wrapper components around it.
  It encapsulates `<MapsLibraryLoader>` to load its own `maps3d` and `marker`
  library dependencies, acting as a React Suspense boundary that renders
  `<gmp-map-3d>` only after the custom elements are registered.
- **Adding hooks:** If you add `useMapsLibrary()` or `useRef` + `useEffect` to
  interact with the map imperatively, extract `<gmp-map-3d>` and those hooks
  into a child component rendered inside `<MapsLibraryLoader>` so they execute
  after Suspense resolves.

### Declarative `<gmp-map-3d>` and Stable References

Instead of manually instantiating `new google.maps.maps3d.Map3DElement()`,
`<gmp-map-3d>` defines the 3D map declaratively in JSX:

- `INITIAL_LOCATION` is defined outside the component scope so its object reference
  remains stable across renders, preventing React from snapping the camera back
  when the user navigates the map.
- `range`, `tilt`, and `mode="HYBRID"` configure the initial camera framing and
  map appearance.

### 3D Markers (`<gmp-marker-3d>`)

This sample uses the `<gmp-marker-3d>` custom element inside `<gmp-map-3d>` to
declaratively render a 3D marker on the map.
