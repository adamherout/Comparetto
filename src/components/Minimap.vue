<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'

// Width of the minimap strip, in pixels.
const MINIMAP_WIDTH = 80

const props = defineProps({
  // The scrolling panel this minimap mirrors
  source: { type: Object, default: null },
  // Shown only when the text is taller than the panel
  visible: { type: Boolean, default: false },
  // Paused when the minimap is not in use
  paused: { type: Boolean, default: false }
})

// Tells the parent whether the text is taller than the panel
const emit = defineEmits(['overflow'])

const mapEl = ref(null)
const cloneHost = ref(null)

// Where everything sits, recalculated whenever the panel scrolls, resizes or changes
const layout = ref({
  top: 0,
  height: 0,
  width: 0,
  scale: 0,
  contentOffset: 0,
  boxTop: 0,
  boxHeight: 0
})

let lastOverflow = null

const measure = () => {
  const el = props.source
  if (!el) return

  const scale = MINIMAP_WIDTH / el.clientWidth
  const maxScroll = el.scrollHeight - el.clientHeight

  const overflow = maxScroll > 1
  if (overflow !== lastOverflow) {
    lastOverflow = overflow
    emit('overflow', overflow)
  }

  // The copy scrolls along with the panel, proportionally
  const overflowHeight = Math.max(0, el.scrollHeight * scale - el.clientHeight)
  const progress = maxScroll > 0 ? el.scrollTop / maxScroll : 0
  const contentOffset = overflowHeight * progress

  layout.value = {
    top: el.offsetTop,
    height: el.clientHeight,
    width: el.clientWidth,
    scale,
    contentOffset,
    boxTop: el.scrollTop * scale - contentOffset,
    boxHeight: el.clientHeight * scale
  }
}

// What marks a change in each panel. Removed text only appears in the
// original, added text only in the modified.
const REMOVED = '.highlight-removed'
const ADDED = '.highlight-added'

// Lines closer together than this count as one band, so a run of changed
// lines shows as one solid stripe instead of thin slices with gaps between them
const BAND_MERGE_GAP = 8

// Find which lines of the panel contain a change, as vertical bands measured
// from the top of the text. Each band remembers which kind of change it marks.
const findChangedLines = (el) => {
  const top = el.getBoundingClientRect().top - el.scrollTop
  const bands = []

  for (const span of el.querySelectorAll(`${REMOVED}, ${ADDED}`)) {
    const kind = span.matches(REMOVED) ? 'removed' : 'added'

    // A change that wraps over several lines has one rectangle per line
    for (const rect of span.getClientRects()) {
      if (rect.height === 0) continue
      bands.push({ start: rect.top - top, end: rect.bottom - top, kind })
    }
  }

  bands.sort((a, b) => a.start - b.start)

  const merged = []
  for (const band of bands) {
    const last = merged[merged.length - 1]
    if (last && band.start <= last.end + BAND_MERGE_GAP) {
      last.end = Math.max(last.end, band.end)
    } else {
      merged.push({ ...band })
    }
  }
  return merged
}

// Copy the panel as it is rendered, and colour every line that contains a change
// across the whole width, the way VS Code marks a line with an error
const rebuild = () => {
  const el = props.source
  const host = cloneHost.value
  if (!el || !host) return

  const copy = el.cloneNode(true)
  // Would otherwise be picked up by the scroll sync as the "other" panel
  copy.classList.remove('scroll-sync')
  copy.removeAttribute('contenteditable')
  copy.setAttribute('inert', '')

  // The bands sit behind the copy, in the same unscaled coordinates,
  // so they shrink together with the text. Their colour comes from the
  // stylesheet, so it follows the theme and the palette.
  const bands = findChangedLines(el).map(({ start, end, kind }) => {
    const band = document.createElement('div')
    band.className = `minimap-line ${kind}`
    band.style.top = start + 'px'
    band.style.height = (end - start) + 'px'
    return band
  })

  host.replaceChildren(...bands, copy)
}

// Typing changes the panel many times per frame, so the work is batched into one frame
let frame = null
let needsRebuild = false

const schedule = (rebuildToo) => {
  needsRebuild = needsRebuild || rebuildToo
  if (frame) return

  frame = requestAnimationFrame(() => {
    frame = null
    // While hidden, nothing is copied; becoming visible copies afresh
    if (needsRebuild && props.visible) rebuild()
    needsRebuild = false
    measure()
  })
}

const onScroll = () => schedule(false)

let resizeObserver = null
let mutationObserver = null

const disconnect = (el) => {
  el?.removeEventListener('scroll', onScroll)
  resizeObserver?.disconnect()
  mutationObserver?.disconnect()
}

// The panel element comes and goes when highlighting is switched off and on
watch(() => props.source, (el, oldEl) => {
  disconnect(oldEl)

  if (!el) {
    cloneHost.value?.replaceChildren()
    lastOverflow = false
    emit('overflow', false)
    return
  }

  el.addEventListener('scroll', onScroll, { passive: true })

  resizeObserver = new ResizeObserver(() => schedule(false))
  resizeObserver.observe(el)

    // Typing and re-rendering change the panel's DOM. Changes made by a
  // hover preview are ignored, it is undone as soon as the mouse leaves.
  mutationObserver = new MutationObserver(() => {
    if (!props.paused) schedule(true)
  })
  mutationObserver.observe(el, { childList: true, subtree: true, characterData: true, attributes: true })

  schedule(true)
}, { immediate: true })

watch(() => props.visible, (visible) => {
  if (visible) schedule(true)
})

// Clicking a preview applies the change while the minimap is paused,
// so it copies the panel afresh once the preview ends
watch(() => props.paused, (paused) => {
  if (!paused) schedule(true)
})

onBeforeUnmount(() => {
  disconnect(props.source)
  cancelAnimationFrame(frame)
})

// Scroll the panel so the box's top edge lands at the given height in the strip
const scrollBoxTo = (boxTop) => {
  const el = props.source
  if (!el) return

  const { scale } = layout.value
  const maxScroll = el.scrollHeight - el.clientHeight
  const overflowHeight = Math.max(0, el.scrollHeight * scale - el.clientHeight)

  // How many pixels the box moves for each pixel the panel scrolls
  const boxSpeed = scale - (maxScroll > 0 ? overflowHeight / maxScroll : 0)
  if (boxSpeed <= 0) return

  el.scrollTop = boxTop / boxSpeed
}

// Grabbing the box drags it from where it was grabbed, clicking elsewhere
// centres the box on that spot and keeps dragging from there
let drag = null

const onPointerDown = (event) => {
  const rect = mapEl.value.getBoundingClientRect()
  const y = event.clientY - rect.top
  const { boxTop, boxHeight } = layout.value

  const grip = y >= boxTop && y <= boxTop + boxHeight ? y - boxTop : boxHeight / 2
  drag = { grip, stripTop: rect.top }

  scrollBoxTo(y - grip)
  mapEl.value.setPointerCapture(event.pointerId)
}

const onPointerMove = (event) => {
  if (!drag) return
  scrollBoxTo(event.clientY - drag.stripTop - drag.grip)
}

const onPointerUp = () => {
  drag = null
}
</script>

<template>
  <div
    v-show="visible"
    ref="mapEl"
    class="minimap"
    aria-hidden="true"
    :style="{ top: layout.top + 'px', height: layout.height + 'px' }"
    @mousedown.prevent
    @pointerdown.prevent="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
  >
    <div
      ref="cloneHost"
      class="minimap-content"
      :style="{
        width: layout.width + 'px',
        transform: `translateY(${-layout.contentOffset}px) scale(${layout.scale})`
      }"
    ></div>
    <div
      class="minimap-viewport"
      :style="{ top: layout.boxTop + 'px', height: layout.boxHeight + 'px' }"
    ></div>
  </div>
</template>