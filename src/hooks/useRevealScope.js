import { useEffect } from 'react'
import { initRevealScope } from '../lib/scrollReveal'

export function useRevealScope(ref, start = 'top 88%') {
  useEffect(() => {
    const scope = ref.current
    if (!scope) return undefined

    const cleanups = initRevealScope(scope, { start })
    return () => cleanups.forEach((fn) => fn())
  }, [ref, start])
}
