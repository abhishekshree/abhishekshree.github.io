'use client'

import { useEffect, useRef, useState } from 'react'

export default function CodeBlock(props) {
  const block = useRef(null)
  const reset = useRef(null)
  const [label, setLabel] = useState('Copy code')

  useEffect(() => () => clearTimeout(reset.current), [])

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(block.current.textContent)
      setLabel('Copied')
    } catch {
      const selection = window.getSelection()
      selection?.selectAllChildren(block.current)
      setLabel('Copy manually')
    }
    clearTimeout(reset.current)
    reset.current = setTimeout(() => setLabel('Copy code'), 2500)
  }

  return (
    <div className="code-block relative my-6">
      <button
        type="button"
        className="absolute top-0 right-1 cursor-pointer px-2 py-2 font-sans text-xs text-gray-300 hover:text-white focus-visible:outline-white"
        onClick={copyCode}
        aria-live="polite"
      >
        {label}
      </button>
      <pre ref={block} {...props} />
    </div>
  )
}
