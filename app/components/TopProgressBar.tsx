'use client'

import React, { useEffect, useRef, useState, Suspense } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

function ProgressBarContent() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)
  const navigatingRef = useRef(false)

  useEffect(() => {
    if (!navigatingRef.current) return
    navigatingRef.current = false
    const frame = requestAnimationFrame(() => setProgress(100))
    const timer = setTimeout(() => {
      setVisible(false)
      setProgress(0)
    }, 280)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [pathname, searchParams])

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a')
      if (!target) return

      const href = target.getAttribute('href')
      const isExternal = target.getAttribute('target') === '_blank' || target.getAttribute('rel')?.includes('external')
      const isAnchor = href?.startsWith('#')
      const isSamePath = href === window.location.pathname + window.location.search

      if (href && !isExternal && !isAnchor && !isSamePath && href.startsWith('/')) {
        navigatingRef.current = true
        setVisible(true)
        setProgress(35)
      }
    }

    document.addEventListener('click', handleAnchorClick, true)
    return () => document.removeEventListener('click', handleAnchorClick, true)
  }, [])

  if (!visible && progress === 0) return null

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999999,
        pointerEvents: 'none',
        transition: 'opacity 180ms cubic-bezier(0.22, 1, 0.36, 1)',
        opacity: visible ? 1 : 0,
      }}
    >
      <div
        style={{
          height: 2,
          width: `${progress}%`,
          backgroundColor: 'var(--accent)',
          transition: 'width 240ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
    </div>
  )
}

export function TopProgressBar() {
  return (
    <Suspense fallback={null}>
      <ProgressBarContent />
    </Suspense>
  )
}
