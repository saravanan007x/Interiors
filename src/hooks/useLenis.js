import { createContext, useContext } from 'react'

const noop = () => {}

export const LenisContext = createContext({
  lenisRef: { current: null },
  scrollTo: noop,
  stop: noop,
  start: noop,
})

export function useLenis() {
  return useContext(LenisContext)
}

export default useLenis
