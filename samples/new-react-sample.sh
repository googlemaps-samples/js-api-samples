#!/bin/bash

# A script to generate boilerplate for a new Google Maps React sample.
# Usage: ./new-react-sample.sh <sample-name>

if [ -z "$1" ]; then
  echo "Usage: $0 <sample-name>"
  exit 1
fi

NAME=$1
# Replace hyphens with underscores for the region tag
REGION_TAG="maps_${NAME//-/_}"
TITLE="React - ${NAME//-/ }"

# Create the directory
mkdir -p "$NAME/src"

# Create src/app.tsx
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

export default function App() {
    return (
        <>
            <MapsSetup options={{ key: API_KEY }} />
            <MapsLibraryLoader
                libraries={['maps', 'marker']}
                fallback={<div>Loading Map...</div>}>
                <gmp-map
                    center={{ lat: 37.422, lng: -122.084 }}
                    zoom={14}
                    mapId="DEMO_MAP_ID">
                    {/* Add map components here */}
                </gmp-map>
            </MapsLibraryLoader>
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
// [END ${REGION_TAG}]
EOF

# Create index.html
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
        <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no" />
        <title>$TITLE</title>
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

### Integrating React with the Google Maps JavaScript API

When integrating Google Maps within a React application, this sample uses the \`@googlemaps/react\` library to wrap the official Google Maps Web Components.

### 1. MapsSetup and MapsLibraryLoader

- \`<MapsSetup>\` is used at the root of the application to configure the API key.
- \`<MapsLibraryLoader>\` handles asynchronously fetching the required Google Maps libraries over the network and suspends rendering until they are ready.

### 2. Declarative Web Components

Instead of manually instantiating \`new google.maps.Map()\` and attaching it to a DOM node, you can define the map and its markers declaratively using the
official Google Maps custom elements:

- \`<gmp-map>\`: The core map component.
- \`<gmp-advanced-marker>\`: The modern marker component.
INNER_EOF
echo "Created React sample '$NAME' successfully!"
