#!/bin/bash

# A script to generate boilerplate for a new Google Maps React sample.
# Usage: ./new-react-sample.sh [--3d] <sample-name>

IS_3D=false
NAME=""

while [ "$#" -gt 0 ]; do
  case "$1" in
    --3d)
      IS_3D=true
      shift
      ;;
    -*)
      echo "Unknown option: $1"
      echo "Usage: $0 [--3d] <sample-name>"
      exit 1
      ;;
    *)
      if [ -n "$NAME" ]; then
        echo "Unexpected argument: $1"
        echo "Usage: $0 [--3d] <sample-name>"
        exit 1
      fi
      NAME="$1"
      shift
      ;;
  esac
done

if [ -z "$NAME" ]; then
  echo "Usage: $0 [--3d] <sample-name>"
  exit 1
fi

# Replace hyphens with underscores for the region tag
REGION_TAG="maps_${NAME//-/_}"
TITLE="React - ${NAME//-/ }"

# Create the directory
mkdir -p "$NAME/src"

# Create src/app.tsx
if [ "$IS_3D" = true ]; then
cat > "$NAME/src/app.tsx" << EOF
/**
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

// [START ${REGION_TAG}]
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MapsSetup, MapsLibraryLoader } from '@googlemaps/react';

const API_KEY = 'GOOGLE_MAPS_API_KEY';

const INITIAL_CENTER = { lat: 37.4220656, lng: -122.0840897, altitude: 0 };
const INITIAL_RANGE = 3000;
const INITIAL_TILT = 0;

function MapContent() {
    return (
        <gmp-map-3d
            center={INITIAL_CENTER}
            range={INITIAL_RANGE}
            tilt={INITIAL_TILT}
            mode="ROADMAP">
            <gmp-marker-3d position={INITIAL_CENTER}></gmp-marker-3d>
        </gmp-map-3d>
    );
}

function ViewWithAMap() {
    // Note: If you add useMapsLibrary() or useRef + useEffect, place them
    // inside MapContent (a child component inside <MapsLibraryLoader>) so
    // they run only after Suspense resolves.
    return (
        <MapsLibraryLoader
            libraries={['maps3d']}
            fallback={<div>Loading Map...</div>}>
            <MapContent />
        </MapsLibraryLoader>
    );
}

export default function App() {
    return (
        <>
            <MapsSetup options={{ key: API_KEY }} />
            <ViewWithAMap />
        </>
    );
}

/**
 * For simplicity, the React component (App) and the DOM rendering logic
 * (renderToDom) are combined into a single file. This allows readers to
 * copy-paste a single cohesive snippet to see the complete React context,
 * rather than having to piece together separate files.
 */
export function renderToDom(container: HTMLElement) {
    const root = createRoot(container);
    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}
// [END ${REGION_TAG}]
EOF
else
cat > "$NAME/src/app.tsx" << EOF
/**
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

// [START ${REGION_TAG}]
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MapsSetup, MapsLibraryLoader } from '@googlemaps/react';

const API_KEY = 'GOOGLE_MAPS_API_KEY';

const INITIAL_CENTER = { lat: 37.4220656, lng: -122.0840897 };
const INITIAL_ZOOM = 14;

function MapContent() {
    return (
        <gmp-map
            center={INITIAL_CENTER}
            zoom={INITIAL_ZOOM}
            mapId="DEMO_MAP_ID">
            <gmp-advanced-marker
                position={INITIAL_CENTER}
                title="Mountain View, CA"></gmp-advanced-marker>
        </gmp-map>
    );
}

function ViewWithAMap() {
    // Note: If you add useMapsLibrary() or useRef + useEffect, place them
    // inside MapContent (a child component inside <MapsLibraryLoader>) so
    // they run only after Suspense resolves.
    return (
        <MapsLibraryLoader
            libraries={['maps', 'marker']}
            fallback={<div>Loading Map...</div>}>
            <MapContent />
        </MapsLibraryLoader>
    );
}

export default function App() {
    return (
        <>
            <MapsSetup options={{ key: API_KEY }} />
            <ViewWithAMap />
        </>
    );
}

/**
 * For simplicity, the React component (App) and the DOM rendering logic
 * (renderToDom) are combined into a single file. This allows readers to
 * copy-paste a single cohesive snippet to see the complete React context,
 * rather than having to piece together separate files.
 */
export function renderToDom(container: HTMLElement) {
    const root = createRoot(container);
    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}
// [END ${REGION_TAG}]
EOF
fi

# Create index.html
if [ "$IS_3D" = true ]; then
cat > "$NAME/index.html" << EOF
<!doctype html>
<!--
 @license
 Copyright 2026 Google LLC. All Rights Reserved.
 SPDX-License-Identifier: Apache-2.0
-->
<!-- [START $REGION_TAG] -->
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0, user-scalable=no" />
        <title>$TITLE</title>
        <meta name="description" content="$TITLE" />
        <style>
            body {
                margin: 0;
                font-family: sans-serif;
            }
            #app {
                width: 100vw;
                height: 100vh;
            }
            gmp-map-3d {
                width: 100%;
                height: 100%;
                display: block;
            }
        </style>
        <script type="module">
            import { renderToDom } from './src/app';

            renderToDom(document.querySelector('#app'));
        </script>
    </head>
    <body>
        <div id="app"></div>
    </body>
</html>
<!-- [END $REGION_TAG] -->
EOF
else
cat > "$NAME/index.html" << EOF
<!doctype html>
<!--
 @license
 Copyright 2026 Google LLC. All Rights Reserved.
 SPDX-License-Identifier: Apache-2.0
-->
<!-- [START $REGION_TAG] -->
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0, user-scalable=no" />
        <title>$TITLE</title>
        <meta name="description" content="$TITLE" />
        <style>
            body {
                margin: 0;
                font-family: sans-serif;
            }
            #app {
                width: 100vw;
                height: 100vh;
            }
        </style>
        <script type="module">
            import { renderToDom } from './src/app';

            renderToDom(document.querySelector('#app'));
        </script>
    </head>
    <body>
        <div id="app"></div>
    </body>
</html>
<!-- [END $REGION_TAG] -->
EOF
fi

# Create package.json
cat > "$NAME/package.json" << EOF
{
  "name": "@js-api-samples/$NAME",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "build": "bash ../build-single.sh",
    "test": "tsc && npm run build:vite --workspace=.",
    "start": "tsc && vite build --config ../../vite.config.js --base './' && vite --config ../../vite.config.js",
    "build:vite": "vite build --config ../../vite.config.js --base './'",
    "preview": "vite preview --config ../../vite.config.js"
  },
  "author": "Google LLC"
}
EOF

# Create tsconfig.json
cat > "$NAME/tsconfig.json" << EOF
{
  "extends": "../../tsconfig.react-base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["./src/**/*.ts*"]
}
EOF

# Create README.md
if [ "$IS_3D" = true ]; then
cat > "$NAME/README.md" << INNER_EOF
# Google Maps JavaScript Sample

## $NAME

$TITLE

## Setup

### Before starting run:

\`npm i\`

### Run an example on a local web server

\`cd samples/$NAME\`
\`npm start\`

### Build an individual example

\`cd samples/$NAME\`
\`npm run build\`

From 'samples':

\`npm run build --workspace=$NAME/\`

### Build all of the examples.

From 'samples':

\`npm run build-all\`

### Run lint to check for problems

\`cd samples/$NAME\`
\`npx eslint src/app.tsx\`

## Feedback

For feedback related to this sample, please open a new issue on
[GitHub](https://github.com/googlemaps-samples/js-api-samples/issues).

## Integrating React with the Google Maps JavaScript API

When integrating Google Maps within a React application, this sample implements
several key best practices using the \`@googlemaps/react\` library and official
Google Maps Web Components:

### \`<MapsSetup>\` and \`<MapsLibraryLoader>\`

- \`<MapsSetup>\` is rendered at the root of the application (\`App\`) as a
  self-closing element to configure the Google Maps JavaScript API loader
  options.
- \`ViewWithAMap\` represents any feature or view component in your application
  that includes a map, encapsulating \`<MapsLibraryLoader>\` to load its own
  \`maps3d\` library dependency and acting as a React Suspense boundary.
- \`MapContent\` is rendered as a child component inside \`<MapsLibraryLoader>\`
  so \`<gmp-map-3d>\` mounts—and any \`useMapsLibrary()\`, \`useRef\`, or
  \`useEffect\` hooks run—only after Suspense resolves and custom elements are
  registered.

### Declarative \`<gmp-map-3d>\` and Stable References

Instead of manually instantiating \`new google.maps.maps3d.Map3DElement()\`,
\`<gmp-map-3d>\` defines the 3D map declaratively in JSX:

- \`INITIAL_CENTER\` is defined outside the component scope so its object
  reference remains stable across renders, preventing React from snapping the
  camera back when the user navigates the map.
- \`range\`, \`tilt\`, and \`mode="ROADMAP"\` configure the initial camera framing
  and map appearance.

### 3D Markers (\`<gmp-marker-3d>\`)

This sample uses the \`<gmp-marker-3d>\` custom element inside \`<gmp-map-3d>\` to
declaratively render a 3D marker on the map.
INNER_EOF
else
cat > "$NAME/README.md" << INNER_EOF
# Google Maps JavaScript Sample

## $NAME

$TITLE

## Setup

### Before starting run:

\`npm i\`

### Run an example on a local web server

\`cd samples/$NAME\`
\`npm start\`

### Build an individual example

\`cd samples/$NAME\`
\`npm run build\`

From 'samples':

\`npm run build --workspace=$NAME/\`

### Build all of the examples.

From 'samples':

\`npm run build-all\`

### Run lint to check for problems

\`cd samples/$NAME\`
\`npx eslint src/app.tsx\`

## Feedback

For feedback related to this sample, please open a new issue on
[GitHub](https://github.com/googlemaps-samples/js-api-samples/issues).

## Integrating React with the Google Maps JavaScript API

When integrating Google Maps within a React application, this sample implements
several key best practices using the \`@googlemaps/react\` library and official
Google Maps Web Components:

### \`<MapsSetup>\` and \`<MapsLibraryLoader>\`

- \`<MapsSetup>\` is rendered at the root of the application (\`App\`) as a
  self-closing element to configure the Google Maps JavaScript API loader
  options.
- \`ViewWithAMap\` represents any feature or view component in your application
  that includes a map, encapsulating \`<MapsLibraryLoader>\` to load its own
  \`maps\` and \`marker\` library dependencies and acting as a React Suspense
  boundary.
- \`MapContent\` is rendered as a child component inside \`<MapsLibraryLoader>\`
  so \`<gmp-map>\` mounts—and any \`useMapsLibrary()\`, \`useRef\`, or
  \`useEffect\` hooks run—only after Suspense resolves and custom elements are
  registered.

### Declarative \`<gmp-map>\` and Stable References

Instead of manually instantiating \`new google.maps.Map()\` and attaching it to a
DOM node, \`<gmp-map>\` defines the map declaratively in JSX:

- \`INITIAL_CENTER\` is defined outside the component scope so its object
  reference remains stable across renders, preventing React from snapping the
  camera back when the user pans the map.
- The \`mapId\` property is provided to enable Cloud-based Maps Styling and
  Advanced Markers.

### Advanced Markers (\`<gmp-advanced-marker>\`)

This sample uses the \`<gmp-advanced-marker>\` custom element inside \`<gmp-map>\`
to declaratively render an \`AdvancedMarkerElement\` on the map. The
\`<gmp-advanced-marker>\` requires a \`mapId\` to be set on the parent
\`<gmp-map>\` element.

The legacy \`google.maps.Marker\` class is deprecated.
INNER_EOF
fi

echo "Created React sample '$NAME' successfully!"
