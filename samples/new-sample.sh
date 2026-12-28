#!/bin/bash

# A script to generate boilerplate for a new Google Maps JavaScript sample.
# Usage: ./new-sample.sh [--3d] <sample-name>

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

# Create the directory
mkdir -p "$NAME"

# Create index.ts
if [ "$IS_3D" = true ]; then
cat > "$NAME/index.ts" << EOF
/*
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

// [START $REGION_TAG]
async function init(): Promise<void> {
    // Request needed libraries.
    await google.maps.importLibrary('maps3d');

    const map3DElement = document.querySelector('gmp-map-3d')!;

    console.log(map3DElement);
}

void init();
// [END $REGION_TAG]
EOF
else
cat > "$NAME/index.ts" << EOF
/*
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

// [START $REGION_TAG]
async function init(): Promise<void> {
    // Request needed libraries.
    await Promise.all([
        google.maps.importLibrary('maps'),
        google.maps.importLibrary('marker'),
    ]);

    const mapElement = document.querySelector('gmp-map')!;
    const innerMap = mapElement.innerMap;

    console.log({ mapElement, innerMap });
}

void init();
// [END $REGION_TAG]
EOF
fi

# Create index.html
cat > "$NAME/index.html" << EOF
<!doctype html>
<!--
 @license
 Copyright 2026 Google LLC. All Rights Reserved.
 SPDX-License-Identifier: Apache-2.0
-->
<!-- [START $REGION_TAG] -->
<html>
    <head>
        <title>$NAME</title>

        <link rel="stylesheet" type="text/css" href="./style.css" />
        <script type="module" src="./index.js"></script>
EOF

# Use 'EOF' to prevent expansion of the loader script
cat >> "$NAME/index.html" << 'EOF'
        <script>
            // prettier-ignore
            (g=>{var h,a,k,p="The Google Maps JavaScript API",c="google",l="importLibrary",q="__ib__",m=document,b=window;b=b[c]||(b[c]={});var d=b.maps||(b.maps={}),r=new Set,e=new URLSearchParams,u=()=>h||(h=new Promise(async(f,n)=>{await (a=m.createElement("script"));e.set("libraries",[...r]+"");for(k in g)e.set(k.replace(/[A-Z]/g,t=>"_"+t[0].toLowerCase()),g[k]);e.set("callback",c+".maps."+q);a.src=`https://maps.${c}apis.com/maps/api/js?`+e;d[q]=f;a.onerror=()=>h=n(Error(p+" could not load."));a.nonce=m.querySelector("script[nonce]")?.nonce||"";m.head.append(a)}));d[l]?console.warn(p+" only loads once. Ignoring:",g):d[l]=(f,...n)=>r.add(f)&&u().then(()=>d[l](f,...n))})({
                key: "GOOGLE_MAPS_API_KEY"
            });
        </script>
EOF

if [ "$IS_3D" = true ]; then
cat >> "$NAME/index.html" << EOF
    </head>
    <body>
        <gmp-map-3d
            center="37.4220656,-122.0840897,0"
            range="3000"
            tilt="0"
            mode="roadmap">
            <gmp-marker-3d position="37.4220656,-122.0840897"></gmp-marker-3d>
        </gmp-map-3d>
    </body>
</html>
<!-- [END $REGION_TAG] -->
EOF
else
cat >> "$NAME/index.html" << EOF
    </head>
    <body>
        <gmp-map
            center="37.4220656,-122.0840897"
            zoom="14"
            map-id="DEMO_MAP_ID">
            <gmp-advanced-marker
                position="37.4220656,-122.0840897"
                title="Mountain View, CA"></gmp-advanced-marker>
        </gmp-map>
    </body>
</html>
<!-- [END $REGION_TAG] -->
EOF
fi

# Create style.css
if [ "$IS_3D" = true ]; then
cat > "$NAME/style.css" << EOF
/*
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

/* [START $REGION_TAG] */
html,
body {
    height: 100%;
    margin: 0;
    padding: 0;
}

gmp-map-3d {
    height: 100%;
}
/* [END $REGION_TAG] */
EOF
else
cat > "$NAME/style.css" << EOF
/*
 * @license
 * Copyright 2026 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

/* [START $REGION_TAG] */
html,
body {
    height: 100%;
    margin: 0;
    padding: 0;
}
/* [END $REGION_TAG] */
EOF
fi

# Generate shared boilerplate
TITLE="Add a meaningful description for $NAME here..."
bash "$(dirname "$0")/generate-shared-boilerplate.sh" "$NAME" "$TITLE" "."

echo "Sample $NAME created successfully in directory ./$NAME"
