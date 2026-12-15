import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../animations/gsapSetup'

/**
 * Scoped GSAP context with automatic, correct cleanup. Any cleanup function
 * returned by the callback is registered by gsap.context and called on revert.
 */
export function useGSAPAnimation(callback, dependencies = [], scopeRef) {
  const contextRef = useRef(null)

  useLayoutEffect(() => {
    const scope = scopeRef?.current ?? undefined
    const ctx = gsap.context(() => callback({ gsap, scope }), scope)
    contextRef.current = ctx

    return () => {
      ctx.revert()
      contextRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies)

  return contextRef
}

export default useGSAPAnimation
