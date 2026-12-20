import { JSDOM } from "jsdom"
import assert from "node:assert/strict"
const { window } = new JSDOM("<main></main>", { pretendToBeVisual: true })
for (const key of [
  "window",
  "document",
  "Element",
  "HTMLElement",
  "Node",
  "SVGElement",
  "Event",
  "CustomEvent",
  "MutationObserver",
  "requestAnimationFrame",
  "cancelAnimationFrame",
  "getComputedStyle",
])
  globalThis[key] = window[key]
const preference = Object.assign(new window.EventTarget(), {
  matches: false,
  addListener() {},
  removeListener() {},
})
window.matchMedia = () => preference
window.addEventListener("error", () => {
  process.exitCode = 1
})
const target = document.querySelector("main")
const { createRoot } = await import("react-dom/client")
const { createElement: el, act } = await import("react")
const R = await import("@webmotionlab/react")
globalThis.IS_REACT_ACT_ENVIRONMENT = true
let expanded
const onChange = (value) => (expanded = value)
async function check(update) {
  const btn = target.querySelector("button")
  assert.equal(btn.getAttribute("aria-pressed"), "false")
  await update(() => btn.click())
  assert.equal(btn.getAttribute("aria-pressed"), "true")
  for (const matches of [true, false]) {
    await update(() => {
      preference.matches = matches
      preference.dispatchEvent(Object.assign(new Event("change"), { matches }))
    })
    assert.equal(btn.dataset.motion, matches ? "reduced" : "full")
  }
  const details = target.querySelector("details")
  expanded = undefined
  await update(() => details.querySelector("summary").click())
  await new Promise((resolve) => setTimeout(resolve, 30))
  assert.equal(expanded, true)
}
const root = createRoot(target)
await act(() =>
  root.render(
    el(
      "section",
      null,
      el(R.SaveButton),
      el(R.Disclosure, { label: "Plan", onChange }, "Daily"),
    ),
  ),
)
await check(act)
await act(() => root.unmount())
const { h, createApp, nextTick } = await import("vue")
const V = await import("@webmotionlab/vue")
const app = createApp({
  render: () =>
    h("section", [
      h(V.SaveButton),
      h(V.Disclosure, { label: "Plan", onChange }, () => "Daily"),
    ]),
})
app.mount(target)
await check(async (fn) => {
  fn()
  await nextTick()
})
app.unmount()
assert.equal(target.innerHTML, "")
const { createSSRApp } = await import("vue")
const { renderToString } = await import("vue/server-renderer")
for (const matches of [true, false]) {
  preference.matches = matches
  target.innerHTML = await renderToString(h(V.SaveButton))
  const hydrated = createSSRApp(V.SaveButton)
  hydrated.mount(target)
  await nextTick()
  assert.equal(
    target.querySelector("button").dataset.motion,
    matches ? "reduced" : "full",
  )
  hydrated.unmount()
}
window.close()
