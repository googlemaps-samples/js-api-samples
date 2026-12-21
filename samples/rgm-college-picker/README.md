# Google Maps JavaScript Sample

## rgm-college-picker

This sample demonstrates using React with `@googlemaps/react`, Google Maps Web
Components, and the Extended Component Library to create a college picker that
displays place details, reviews, and directions for the selected college.

## Setup

### Before starting run:

`npm i`

### Run an example on a local web server

`cd samples/rgm-college-picker` `npm start`

### Build an individual example

`cd samples/rgm-college-picker` `npm run build`

From 'samples':

`npm run build --workspace=rgm-college-picker/`

### Build all of the examples.

From 'samples':

`npm run build-all`

### Run lint to check for problems

`cd samples/rgm-college-picker` `npx eslint src/app.tsx`

## Feedback

For feedback related to this sample, please open a new issue on
[GitHub](https://github.com/googlemaps-samples/js-api-samples/issues).

## Integration notes

When integrating `@googlemaps/react`, declarative Google Maps Web Components
(`<gmp-map>`, `<gmp-advanced-marker>`), and the Extended Component Library
(`@googlemaps/extended-component-library/react`) within a React application,
several patterns are needed to bridge React's render and Suspense lifecycles
with native custom elements. This section describes the practices used in this
sample.

### Load Maps libraries with `<MapsSetup>`, Self-Contained `<MapsLibraryLoader>`, and Child Hooks

**The problem:** `<gmp-map>`, `<gmp-advanced-marker>`, and Extended Component
Library components such as `<PlacePicker>` require the `maps`, `marker`, and
`places` libraries and custom element definitions to be registered before mount.
In addition, because `<MapsLibraryLoader>` acts as a React Suspense boundary,
placing `useRef` (`mapRef`) and `useEffect` hooks in the same component that
renders `<MapsLibraryLoader>` causes hooks to run while the fallback UI is
rendered (`mapRef.current` is `null`) before the map mounts.

**The fix:**

- `App` configures the API key at the root using `<MapsSetup>` and renders
  `<ViewWithAMap />` without needing to manage its library list.
- `ViewWithAMap` represents any feature or view component in your application
  that includes a map, encapsulating
  `<MapsLibraryLoader libraries={['maps', 'marker', 'places']}>` to self-contain
  its dependencies.
- `MapContent` is rendered as a child component inside `<MapsLibraryLoader>` so
  it mounts—and its refs and effects run—only after all required libraries and
  custom elements are ready.

### Keep configuration references stable (`COUNTRIES`, `DEFAULT_CENTER`)

**The problem:** Passing inline objects or arrays in JSX—such as
`center={{ lat: 38, lng: -98 }}` on `<gmp-map>` or `country={['us', 'ca']}` on
`<PlacePicker>`—creates a new reference on every render. On `<gmp-map>`, a new
`center` object reference pushes coordinate updates across re-renders and snaps
the camera back when the user pans. On data-fetching Web Components like
`<PlacePicker>`, a new `country` array reference on every render can cause the
element to re-initialize or dispatch change events, creating an infinite render
and request loop.

**The fix:** Define static constants (`COUNTRIES`, `DEFAULT_CENTER`,
`DEFAULT_ZOOM`, `DEFAULT_ZOOM_WITH_LOCATION`) at module scope outside the
component (or memoize dynamic values with `useMemo`) so their references remain
stable across renders.

### Retain map pan & zoom (uncontrolled `<gmp-map>` + imperative `innerMap`)

**The problem:** Binding `<gmp-map>` camera properties directly to reactive
state (e.g., `<gmp-map center={college.location} />`) creates a controlled
camera: whenever React re-renders, it pushes that coordinate back to
`<gmp-map>`, snapping the camera back and preventing free panning and zooming.

**The fix:** Leave `<gmp-map>` uncontrolled with stable defaults
(`center={DEFAULT_CENTER}` and `zoom={DEFAULT_ZOOM}`), attach `ref={mapRef}`
(`useRef<google.maps.MapElement>(null)`), and use a `useEffect` watching
`[college]` to access `mapRef.current?.innerMap` and imperatively call
`innerMap.panTo(college.location)` and
`innerMap.setZoom(DEFAULT_ZOOM_WITH_LOCATION)`. Meanwhile,
`<PlacePicker forMap="gmap" />` binds automatically to `<gmp-map id="gmap">`,
and `<gmp-advanced-marker position={college.location}>` renders declaratively
inside `<gmp-map>` (which provides a `mapId`).

```tsx
useEffect(() => {
    const innerMap = mapRef.current?.innerMap;
    if (innerMap && college?.location) {
        innerMap.panTo(college.location);
        innerMap.setZoom(DEFAULT_ZOOM_WITH_LOCATION);
    }
}, [college]);
```

### Use slots and typed refs for extended component library composition

**The problem:** Grouping sibling components and slotting
`@googlemaps/extended-component-library/react` wrapper components into named
Web Component slots (`slot="fixed"`, `slot="main"`, `slot="overlay"`,
`slot="action"`) requires standard HTML `<div slot="...">` wrappers, which
would ordinarily break the parent Web Component's internal Flexbox layout. In
addition, `@googlemaps/extended-component-library/react` exports React wrapper
components rather than the underlying custom element classes needed to type
`useRef`.

**The fix:** Wrap slotted elements in `<div className="SlotDiv" slot="...">`
and apply `.SlotDiv { display: contents; }` in `style.css` so the wrapper
`<div>` is invisible to the layout engine and children participate natively in
the parent's Flexbox layout. For `useRef`, type `<gmp-map>` with
`google.maps.MapElement` and import the underlying custom element classes
(`OverlayLayout as TOverlayLayout`, `PlacePicker as TPlacePicker`) from
`@googlemaps/extended-component-library/overlay_layout.js` and
`@googlemaps/extended-component-library/place_picker.js`.

### Size the autocomplete drop-down

**The problem:** Ideally the `<PlacePicker>` input field (and its autocomplete
drop-down) should fill the sidebar. However, because of the `display: contents`
wrapper, standard Flexbox rules like `flex-grow: 1` are ignored by the layout
engine, leaving a gap between the edge of the drop-down and the side of the
sidebar.

**The fix:** Because Web Components default to `display: inline-block`, we
bypassed Flexbox and applied explicit layout constraints directly to the
component host in `style.css`:

```css
.CollegePicker {
    width: calc(100% - 2rem);
    box-sizing: border-box;
}
```

Because the drop-down's width relies on the input field's physical width,
forcing the component host to stretch automatically sizes the drop-down without
requiring global CSS overrides on `.pac-container`.

### Ensure that reviewer profile photos display correctly

**The problem:** Google's image servers (`lh3.googleusercontent.com`) routinely
block requests that send unauthorized `Referer` headers (like those sent from
`localhost`). This causes `<PlaceReviews>` to render `alt` text (e.g., "photo
of John R") instead of the reviewers' profile avatars. Because the `<img>` tags
live inside the component's Shadow DOM, `referrerpolicy="no-referrer"` cannot be
added to them directly.

**The fix:** We applied a document-wide fix by adding a meta tag to the
`<head>` of `index.html`:

```html
<meta name="referrer" content="no-referrer" />
```

This instructs the browser not to send the `Referer` header, allowing the
profile avatars to load cleanly across Shadow DOM boundaries.

### Handle Promise-Returning Methods in React Event Handlers

**The problem:** Using arrow function shorthands for event handlers that return
Promises or `void` (e.g.,
`onClick={() => overlayLayoutRef.current.showOverlay()}`) causes strict
TypeScript and ESLint errors.

**The fix:** Wrap handlers such as `overlayLayoutRef.current.showOverlay()` and
`overlayLayoutRef.current.hideOverlay()` in `{ ... }` blocks and prefix
fire-and-forget Promises with the `void` operator so no `Promise` return value
is passed to React's `onClick` handler.

### Read the API key from the environment

In this sample, `API_KEY` is set to the `GOOGLE_MAPS_API_KEY` placeholder,
which the API key from your `.env` file replaces when you run the sample. In
your own app, read the key for `<MapsSetup options={{ key }}>` from an
environment variable, such as `import.meta.env.VITE_GOOGLE_MAPS_API_KEY` with
Vite. Keep the key out of source code, including as a fallback value.
