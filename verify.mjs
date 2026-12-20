import assert from "node:assert/strict"
import { createElement as el } from "react"
import { renderToString as reactRender } from "react-dom/server"
import { h } from "vue"
import { renderToString as vueRender } from "vue/server-renderer"
import * as R from "@webmotionlab/react"
import * as V from "@webmotionlab/vue"
for (const [component, child] of [
  ["Disclosure", "Details"],
  ["SaveButton", null],
]) {
  for (const html of [
    reactRender(el(R[component], { label: "Action" }, child)),
    await vueRender(
      h(V[component], { label: "Action" }, child ? () => child : undefined),
    ),
  ]) {
    assert.match(html, /Action/)
    assert.match(html, child ? /<details.*Details/ : /aria-pressed="false"/)
  }
}
