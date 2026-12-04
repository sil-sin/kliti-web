import { useEffect } from 'react'

const useResetOnResize = (resetStates: () => void) => {
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    desktop.addEventListener('change', resetStates)
    return () => desktop.removeEventListener('change', resetStates)
  }, [resetStates])
}

export default useResetOnResize
