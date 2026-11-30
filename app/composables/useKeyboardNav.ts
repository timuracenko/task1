import { onBeforeUnmount, onMounted } from 'vue'

export interface KeyboardNavOptions {
  /** Direction key names that move the selection. Arrow keys by default. */
  upKeys?: string[]
  downKeys?: string[]
  /** Key that opens/activates the focused item. */
  activateKey?: string
}

/**
 * Arrow-key navigation over a flat collection of items.
 * Returns a reactive `activeIndex` plus helpers to obtain refs for each item.
 * Usage: pass enabled=true, itemCount, and provide registerItem(index) => HTMLElement.
 */
export function useKeyboardNav(options: KeyboardNavOptions = {}) {
  const upKeys = options.upKeys ?? ['ArrowUp']
  const downKeys = options.downKeys ?? ['ArrowDown']
  const activateKey = options.activateKey ?? 'Enter'
  const activeIndex = ref(-1)

  const handlers: {
    onKeydown: (e: KeyboardEvent) => void
    registerItem: (index: number) => (el: any) => void
  } = {
    onKeydown: () => {},
    registerItem: () => () => {}
  }

  function attach(opts: {
    enabled: () => boolean
    itemCount: () => number
    onActivate?: (index: number) => void
    getItem?: (index: number) => HTMLElement | null
  }) {
    handlers.onKeydown = (e: KeyboardEvent) => {
      if (!opts.enabled()) return
      const count = opts.itemCount()
      if (count === 0) return

      if (upKeys.includes(e.key)) {
        e.preventDefault()
        activeIndex.value = activeIndex.value <= 0 ? count - 1 : activeIndex.value - 1
        focus()
      } else if (downKeys.includes(e.key)) {
        e.preventDefault()
        activeIndex.value = activeIndex.value >= count - 1 ? 0 : activeIndex.value + 1
        focus()
      } else if (activateKey.includes(e.key) && activeIndex.value >= 0) {
        e.preventDefault()
        opts.onActivate?.(activeIndex.value)
      }
    }

    handlers.registerItem = (index: number) => (el: any) => {
      if (el && index === activeIndex.value) {
        el.focus()
      }
    }

    function focus() {
      const el = opts.getItem?.(activeIndex.value)
      if (el) el.focus()
    }
  }

  function reset() {
    activeIndex.value = -1
  }

  return { activeIndex, attach, handlers, reset }
}

/** Adds Escape handling to close a modal/dropdown. */
export function useEscapeClose(callback: () => void) {
  const keyHandler = (e: KeyboardEvent) => {
    if (e.key === 'Escape') callback()
  }
  onMounted(() => window.addEventListener('keydown', keyHandler))
  onBeforeUnmount(() => window.removeEventListener('keydown', keyHandler))
}