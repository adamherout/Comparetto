<script setup>
import { ref, onMounted, onBeforeUnmount, computed, watch } from 'vue'
import { usePatchExport } from './composables/usePatchExport'
import { useDiffEngine } from './composables/useDiffEngine'
import { useDiffTooltip } from './composables/useDiffTooltip'
import { useAdminPanel, PALETTES } from './composables/useAdminPanel'
import { SAMPLE_TEXTS } from './composables/sampleTexts'
import Minimap from './components/Minimap.vue'

// Use the diff engine composable to manage state and logic related to text comparison
const { 
  leftText, 
  rightText, 
  isDiffEnabled, 
  processedDiff,
  rightUpdateKey,
  leftUpdateKey,
  splitWhitespace, 
  handleEdit,
  handleKeyDown,
  handlePaste,
  rightContainer,
  leftContainer,
  undo,
  redo,
  canUndo,
  canRedo
} = useDiffEngine()

// Use the diff tooltip composable to manage state and logic related to the floating tooltip
const {
  isHoverEnabled,
  isLeftEditable,
  preview,
  isPreviewTarget,
  startPreview,
  endPreview,
  applyChange
} = useDiffTooltip(processedDiff, { leftText, rightText, leftUpdateKey, rightUpdateKey })

// Use the patch export composable to manage state and logic related to generating and downloading patches
const {
  fileName,
  isPatchOpen,
  patchText,
  hasChanges,
  patchName,
  patchCommand,
  downloadPatch
} = usePatchExport(leftText, rightText)

// TEMPORARY admin panel, opened from the logo with a gesture
const TAP_WINDOW_MS = 600
const TAPS_NEEDED = 5

let tapCount = 0
let tapTimer = null

const handleLogoClick = (event) => {
  if (event.ctrlKey || event.metaKey) {
    isAdminOpen.value = true
    tapCount = 0
    clearTimeout(tapTimer)
    return
  }

  // Each tap resets the window, so the five have to be consecutive
  tapCount++
  clearTimeout(tapTimer)

  if (tapCount >= TAPS_NEEDED) {
    tapCount = 0
    isAdminOpen.value = true
    return
  }

  tapTimer = setTimeout(() => { tapCount = 0 }, TAP_WINDOW_MS)
}
const { isAdminOpen, paletteId, sampleId, showButtonLabels } = useAdminPanel({ leftText, rightText })

const currentPalette = computed(
  () => PALETTES.find((p) => p.id === paletteId.value) || PALETTES[0]
)

// While a change is being previewed, the receiving panel shows the other
// panel's wording and the hidden sizing layer holds its own, so the two swap
// places and the block keeps its width either way
const incomingText = (panel, block) =>
  panel === 'left' ? block.added.value : block.removed.value

const ownText = (panel, block) =>
  panel === 'left' ? block.removed.value : block.added.value

const shownText = (panel, block, index) =>
  isPreviewTarget(panel, index) ? incomingText(panel, block) : ownText(panel, block)

const ghostText = (panel, block, index) =>
  isPreviewTarget(panel, index) ? ownText(panel, block) : incomingText(panel, block)

// State for menu expansion, initialized from local storage
const isMenuExpanded = ref(localStorage.getItem('menuExpanded') === 'true')

// Watcher to persist menu expansion state to local storage whenever it changes
watch(isMenuExpanded, (val) => {
  localStorage.setItem('menuExpanded', val)
})

// Toggle menu
const toggleMenu = () => {
  isMenuExpanded.value = !isMenuExpanded.value
}

// State for notification
const notification = ref('')
// Resolved in index.html before Vue is loaded
const isDarkMode = ref(document.documentElement.getAttribute('data-theme') === 'dark')
// Device preference, followed until the user picks a theme themselves
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')
// Computed property to determine if the diff view should be shown
const showDiff = computed(() => isDiffEnabled.value && leftText.value && rightText.value)
// State to track if the minimap is present for either panel
const hasMinimap = ref(false)

const applyTheme = (dark) => {
  isDarkMode.value = dark
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
}

// Toggle theme
const toggleTheme = () => {
  const dark = !isDarkMode.value
  applyTheme(dark)
  // Storing a choice is what stops the device preference taking over again
  localStorage.setItem('theme', dark ? 'dark' : 'light')
}

// Follow the device while the user has not overridden it
const handleSchemeChange = (event) => {
  if (localStorage.getItem('theme')) return
  applyTheme(event.matches)
}

// On mount, check if the theme is already set, if not, apply the device preference
onMounted(() => {
  if (!document.documentElement.getAttribute('data-theme')) {
    const saved = localStorage.getItem('theme')
    applyTheme(saved ? saved === 'dark' : darkQuery.matches)
  }
  darkQuery.addEventListener('change', handleSchemeChange)
})

// Handle Escape key to close the patch export modal
const handleEscape = (event) => {
  if (event.key !== 'Escape') return
  isPatchOpen.value = false
  isAdminOpen.value = false
}

onMounted(() => window.addEventListener('keydown', handleEscape))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleEscape)
  darkQuery.removeEventListener('change', handleSchemeChange)
  clearTimeout(tapTimer)
})

// Helper to show the notification and auto-hide it
const showNotification = (msg) => {
  notification.value = msg
  setTimeout(() => {
    notification.value = ''
  }, 1000)
}

// Copy function using the standard Clipboard API
const copyText = async (textToCopy) => {
  try {
    await navigator.clipboard.writeText(textToCopy)
    showNotification('Copied to clipboard!')
  } catch (err) {
    console.error('Failed to copy: ', err)
  }
}

// Paste function
const pasteText = async (targetPanel) => {
  try {
    const text = await navigator.clipboard.readText()
    if (targetPanel === 'left') leftText.value = text
    if (targetPanel === 'right') rightText.value = text
  } catch (err) {
    console.error('Failed to read clipboard: ', err)
  }
}

// Clear function
const clearText = (targetPanel) => {
  if (targetPanel === 'left') leftText.value = ''
  if (targetPanel === 'right') rightText.value = ''
}

// Scroll synchronization logic
let scrollLeader = null
let leaderTimeout = null

// Synchronizes the scroll position of two panels
const syncScroll = (event) => {
  const source = event.target
  if (scrollLeader && scrollLeader !== source) return

  scrollLeader = source
  clearTimeout(leaderTimeout)
  leaderTimeout = setTimeout(() => { scrollLeader = null }, 100)

  const target = [...document.querySelectorAll('.scroll-sync')].find(el => el !== source)
  if (!target) return

  const sourceRange = source.scrollHeight - source.clientHeight
  const targetRange = target.scrollHeight - target.clientHeight
  if (sourceRange <= 0) return

  target.scrollTop = (source.scrollTop / sourceRange) * targetRange

}

</script>

<template>
  <Transition name="fade">
    <div v-if="notification" class="toast">
      {{ notification }}
    </div>
  </Transition>

  <div class="workspace">
    <header class="header">
            <h1 class="logo-btn" @click="handleLogoClick">Comparetto</h1>      
      <div class="header-controls">
          <div class="history-btns">
          <button
            class="icon-btn"
            :disabled="!canUndo"
            aria-label="Undo"
            title="Undo (Ctrl+Z)"
            @click="undo"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 14 4 9l5-5"></path>
              <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"></path>
            </svg>
          </button>

          <button
            class="icon-btn"
            :disabled="!canRedo"
            aria-label="Redo"
            title="Redo (Ctrl+Shift+Z)"
            @click="redo"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m15 14 5-5-5-5"></path>
              <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"></path>
            </svg>
          </button>
        </div>
        <!-- The sliding container for the tools -->
        <div class="menu-items" :class="{ 'is-expanded': isMenuExpanded }">
          
          <button 
            class="icon-btn toggle-btn" 
            :class="{ 'is-active': isHoverEnabled, 'action-btn': showButtonLabels }"
            :aria-pressed="isHoverEnabled"
            aria-label="Click a change to take it over"
            title="Click a change to take it over"
            @click="isHoverEnabled = !isHoverEnabled"
          >
            <!-- A cursor clicking one marked word -->
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 5h18"></path>
              <rect class="icon-mark added" x="3" y="9" width="10" height="5" rx="1.2"></rect>
              <path d="M3 18h6"></path>
              <path d="M12 12l2.6 8 1.5-3.1 3.1-1.5z"></path>
            </svg>
            <span v-if="showButtonLabels">Change</span>
          </button>

                    <button 
            class="icon-btn toggle-btn" 
            :class="{ 'is-active': isDiffEnabled, 'action-btn': showButtonLabels }"
            :aria-pressed="isDiffEnabled"
            aria-label="Highlight differences"
            title="Highlight differences"
            @click="isDiffEnabled = !isDiffEnabled"
          >
            <!-- Lines of text with one removed and one added word marked -->
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect class="icon-mark removed" x="10" y="3.5" width="11" height="5" rx="1.2"></rect>
              <rect class="icon-mark added" x="3" y="9.5" width="9" height="5" rx="1.2"></rect>
              <path d="M3 6h4"></path>
              <path d="M15 12h6"></path>
              <path d="M3 18h18"></path>
            </svg>
            <span v-if="showButtonLabels">Highlight</span>
          </button>

          <button class="icon-btn action-btn" title="Export patch file" @click="isPatchOpen = true" style="display: none;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
              <path d="M12 13V7"></path>
              <path d="M9 10h6"></path>
              <path d="M9 17h6"></path>
            </svg>
            <span>Patch</span>
          </button>
          
          <button class="icon-btn theme-toggle" title="Toggle Theme" @click="toggleTheme">
            <img src="./assets/light-dark-mode.svg" alt="Theme Icon" />
          </button>

        </div>

        <!-- The Expand/Collapse Toggle Button -->
        <button 
          class="icon-btn menu-toggle" 
          @click="toggleMenu" 
          :title="isMenuExpanded ? 'Collapse Menu' : 'Expand Menu'"
        >
          <!-- Show ">" (Collapse Right) when expanded -->
          <svg v-if="isMenuExpanded" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
          <!-- Show "<" (Expand Left) when collapsed -->
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
      </div>
      
    </header>
    <div class="panels-container" :class="{ 'interactive-hovers': isHoverEnabled }">
      <div class="panel">
        <div class="toolbar">
          <span class="label">Original</span>
          <div class="actions">
            <button 
              class="icon-btn lock-btn" 
              :class="{ 'is-locked': !isLeftEditable }"
              :aria-pressed="!isLeftEditable"
              :aria-label="isLeftEditable ? 'Lock the original' : 'Unlock the original'"
              :title="isLeftEditable ? 'Lock the original' : 'Unlock the original'"
              @click="isLeftEditable = !isLeftEditable"
            >
              <svg v-if="isLeftEditable" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 9.9-1"></path>
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </button>
            <button class="icon-btn" title="Copy Text" @click="copyText(leftText)">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
            </button>
            <button class="icon-btn" title="Paste Text" @click="pasteText('left')">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
              </svg>
            </button>
            <button class="icon-btn clear-btn" title="Clear Text" @click="clearText('left')">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
                <div 
          v-if="showDiff" 
          ref="leftContainer"
          class="content-display scroll-sync"
          :class="{ 'has-minimap': hasMinimap }"
          :contenteditable="isLeftEditable"
          spellcheck="false"
          @scroll="syncScroll"
          @input="handleEdit($event, 'left')"
          @keydown="handleKeyDown($event, 'left')"
          @paste="handlePaste($event, 'left')"
        >
          <span :key="leftUpdateKey">
            <template v-for="(block, index) in processedDiff" :key="'left-' + index">
              <span 
                v-if="block.isReplacement" 
                class="replacement-grid"
                @mouseenter="startPreview(block, index, 'left')"
                @mouseleave="endPreview()"
                @click="applyChange(index, 'left')"
                >
                <span class="ghost-layer" contenteditable="false">
                  <span>{{ splitWhitespace(ghostText('left', block, index)).word }}</span>
                  <span>{{ splitWhitespace(ghostText('left', block, index)).space }}</span>
                </span>
                <span class="visible-layer">
                  <span :class="isPreviewTarget('left', index) ? 'preview-incoming-added' : 'highlight-removed'"
                  >{{ splitWhitespace(shownText('left', block, index)).word }}</span>
                  <span>{{ splitWhitespace(shownText('left', block, index)).space }}</span>
                </span>
                <span class="filler-layer dotted-bg" contenteditable="false"></span>
              </span>
              <span v-else-if="block.added" contenteditable="false">
                <span 
                  class="dotted-bg ghost-text"
                  :class="{ 'preview-restore-added': isPreviewTarget('left', index) }"
                  @mouseenter="startPreview(block, index, 'left')"
                  @mouseleave="endPreview()"
                  @click="applyChange(index, 'left')"
                >{{ splitWhitespace(block.value).word }}</span>
                <span class="unselectable-space">{{ splitWhitespace(block.value).space }}</span>
              </span>
              <span v-else-if="block.removed">
                <span 
                  class="highlight-removed"
                  :class="{ 'preview-delete-added': isPreviewTarget('left', index) }"
                  @mouseenter="startPreview(block, index, 'left')"
                  @mouseleave="endPreview()"
                  @click="applyChange(index, 'left')"
                >{{ splitWhitespace(block.value).word }}</span>
                <span>{{ splitWhitespace(block.value).space }}</span>
              </span>
              <span v-else>
                <span>{{ splitWhitespace(block.value).word }}</span>
                <span>{{ splitWhitespace(block.value).space }}</span>
              </span>
            </template>
          </span>
        </div>
        <textarea 
          v-else 
          v-model="leftText"
          class="scroll-sync"
          @scroll="syncScroll"
        ></textarea>
        <Minimap :source="leftContainer" :visible="hasMinimap" :paused="preview.index !== null" @overflow="hasMinimap = $event" />
        <div v-if="!leftText" class="empty-overlay">
        <button class="big-paste-btn" @click="pasteText('left')">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
            <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
          </svg>
        </button>
      </div>
      </div>
      <div class="panel">
        <div class="toolbar">
          <span class="label">Modified</span>
          <div class="actions">
            <button class="icon-btn" title="Copy Text" @click="copyText(rightText)">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
            </button>
            <button class="icon-btn" title="Paste Text" @click="pasteText('right')">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
              </svg>
            </button>
            <button class="icon-btn clear-btn" title="Clear Text" @click="clearText('right')">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
        <div 
          v-if="showDiff" 
          ref="rightContainer"
          class="content-display scroll-sync"
          :class="{ 'has-minimap': hasMinimap }"
          contenteditable="true"
          spellcheck="false"
          @scroll="syncScroll"
          @input="handleEdit($event, 'right')"
          @keydown="handleKeyDown($event, 'right')"
          @paste="handlePaste($event, 'right')"
        >
          <span :key="rightUpdateKey">
            <template v-for="(block, index) in processedDiff" :key="'right-' + index">
              <span 
                v-if="block.isReplacement" 
                class="replacement-grid"
                @mouseenter="startPreview(block, index, 'right')"
                @mouseleave="endPreview()"
                @click="applyChange(index, 'right')"
                >
                <span class="ghost-layer" contenteditable="false">
                  <span>{{ splitWhitespace(ghostText('right', block, index)).word }}</span>
                  <span>{{ splitWhitespace(ghostText('right', block, index)).space }}</span>
                </span>
                <span class="visible-layer">
                  <span :class="isPreviewTarget('right', index) ? 'preview-incoming' : 'highlight-added'"
                  >{{ splitWhitespace(shownText('right', block, index)).word }}</span>
                  <span>{{ splitWhitespace(shownText('right', block, index)).space }}</span>
                </span>
                <span class="filler-layer dotted-bg" contenteditable="false"></span>
              </span>
              <span v-else-if="block.removed" contenteditable="false">
                <span 
                  class="dotted-bg ghost-text"
                  :class="{ 'preview-restore': isPreviewTarget('right', index) }"
                  @mouseenter="startPreview(block, index, 'right')"
                  @mouseleave="endPreview()"
                  @click="applyChange(index, 'right')"
                >{{ splitWhitespace(block.value).word }}</span>
                <span class="unselectable-space">{{ splitWhitespace(block.value).space }}</span>
              </span>
              <span v-else-if="block.added">
                <span 
                  class="highlight-added"
                  :class="{ 'preview-delete': isPreviewTarget('right', index) }"
                  @mouseenter="startPreview(block, index, 'right')"
                  @mouseleave="endPreview()"
                  @click="applyChange(index, 'right')"
                >{{ splitWhitespace(block.value).word }}</span>
                <span>{{ splitWhitespace(block.value).space }}</span>
              </span>
              <span v-else>
                <span>{{ splitWhitespace(block.value).word }}</span>
                <span>{{ splitWhitespace(block.value).space }}</span>
              </span>
            </template>
          </span>
        </div>
        <textarea 
          v-else 
          v-model="rightText"
          class="scroll-sync"
          @scroll="syncScroll"
        ></textarea>
        <Minimap :source="rightContainer" :visible="hasMinimap" :paused="preview.index !== null"/>
        <div v-if="!rightText" class="empty-overlay">
          <button class="big-paste-btn" @click="pasteText('right')">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
              <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
            </svg>
          </button>
        </div>
      </div>
    </div>
    <Transition name="modal-fade">
      <div v-if="isPatchOpen" class="modal-backdrop" @click.self="isPatchOpen = false">
        <div class="modal">
          <div class="modal-header">
            <span class="label">Export patch</span>
            <button class="icon-btn clear-btn" title="Close" @click="isPatchOpen = false">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <div class="modal-body">
            <label class="field">
              <span class="field-label">Target file name</span>
              <input 
                v-model="fileName" 
                class="text-input" 
                spellcheck="false" 
                autocomplete="off"
                placeholder="document.txt"
              />
            </label>

            <p v-if="hasChanges" class="hint">
              Save next to the file, then run <code>{{ patchCommand }}</code>
            </p>
            <p v-else class="hint">
              Both panels hold the same text, so there is nothing to export.
            </p>

            <pre class="patch-preview">{{ patchText || 'Nothing to export yet.' }}</pre>
          </div>

          <div class="modal-footer">
            <button class="text-btn" :disabled="!hasChanges" @click="copyText(patchText)">
              Copy
            </button>
            <button class="text-btn primary" :disabled="!hasChanges" @click="downloadPatch">
              Download {{ patchName }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
        <Transition name="modal-fade">
      <div v-if="isAdminOpen" class="modal-backdrop" @click.self="isAdminOpen = false">
        <div class="modal">
          <div class="modal-header">
            <span class="label">Admin panel</span>
            <button class="icon-btn clear-btn" title="Close" @click="isAdminOpen = false">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <div class="modal-body">
            <label class="field">
              <span class="field-label">Colour scheme</span>
              <select v-model="paletteId" class="text-input">
                <option v-for="option in PALETTES" :key="option.id" :value="option.id">
                  {{ option.name }}
                </option>
              </select>
              <label class="field">
              <span class="field-label">Load test text</span>
              <select v-model="sampleId" class="text-input">
                <option value="" disabled>Choose a sample…</option>
                <option v-for="sample in SAMPLE_TEXTS" :key="sample.id" :value="sample.id">
                  {{ sample.name }}
                </option>
              </select>
            </label>
            </label>

            <p class="hint">{{ currentPalette.note }}</p>


            <label class="check-field">
              <input type="checkbox" v-model="showButtonLabels" />
              <span>Show labels on the header toggles</span>
            </label>
            
            <div class="admin-sample">
              <span>In the heart of a </span>
              <span class="replacement-grid">
                <span class="ghost-layer"><span>very bustling</span></span>
                <span class="visible-layer"><span class="highlight-removed">bustling</span></span>
                <span class="filler-layer dotted-bg"></span>
              </span>
              <span>, neon-lit </span>
              <span class="highlight-removed">city</span>
              <span> lived a </span>
              <span class="highlight-added">tiny</span>
              <span>, silver robot. </span>
              <span class="dotted-bg">placeholder</span>
            </div>

            <p class="hint">
              The panels behind this window update live — close it to see a full document.
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>