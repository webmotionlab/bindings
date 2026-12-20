# WebMotionLab / bindings

Two independently packaged ESM entry points share build and interaction tests. The components are unstyled. There is no CSS import. Add your own focus-visible styles and preserve native focus indicators. Use the [catalog](https://github.com/webmotionlab/catalog) for styled web examples.

## Build and install

Run `npm ci && npm test && npm pack --workspaces` in the bindings checkout with Node 24 or 26. The test command compiles declarations and exercises SSR plus mounted behavior under jsdom. In a sibling project choose one installation.

```sh
npm install ../bindings/webmotionlab-react-0.1.0.tgz react@19 react-dom@19 motion@12
# or
npm install ../bindings/webmotionlab-vue-0.1.0.tgz vue@3.5 motion-v@1
```

### React

```tsx
import { Disclosure, SaveButton } from "@webmotionlab/react"
export function Plan() {
  return <Disclosure label="Plan" onChange={open => console.log(open)}>
    Weekly <SaveButton label="Favorite" />
  </Disclosure>
}
```

### Vue

```vue
<script setup lang="ts">
import { Disclosure, SaveButton } from "@webmotionlab/vue"
</script>
<template>
  <Disclosure label="Plan" @change="open => console.log(open)">
    Weekly <SaveButton label="Favorite" />
  </Disclosure>
</template>
```

## Behavior

Disclosure accepts a required string label and children or the default slot. Native details handles Enter and Space. React onChange and Vue change report a boolean after toggle. SaveButton has an optional label, initially Bookmark. Press it to change local aria-pressed. State resets on unmount. It has no persistence callback. Reduced motion suppresses press scaling. Keep the accessible name stable.

React uses a client boundary. Render event handlers inside a client component. Both entry points support rendering initial HTML on the server. Hydrate before relying on bookmark behavior. Both require their motion peer. Named exports and sideEffects false let compatible bundlers remove unused code. Use [elements](https://github.com/webmotionlab/elements) for dependency-free markup.

Test matrix for 0.1.0 includes TypeScript 5.9.3, React and React DOM 19.3.1, Motion 12.43.0, Vue 3.5.48 and motion-v 1.10.3. TypeScript checks use strict mode with skipLibCheck enabled. Compiling copied source with full third-party declaration checks currently encounters type conflicts in framer-motion and missing types in the Vue motion dependency tree. If your project checks every dependency declaration, validate the built packages in your toolchain first. Other peer-compatible combinations need verification. Rebuild and reinstall the chosen archive when upgrading. Compare [release notes](CHANGELOG.md) and rerun your server and client checks.

[Support and contributions](CONTRIBUTING.md) · [MIT](LICENSE)
