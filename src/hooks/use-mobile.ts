import * as React from "react"

const MOBILE_BREAKPOINT = 768

/** Langganan perubahan media query — setState hanya dari callback event eksternal. */
function subscribe(callback: () => void) {
  const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
  mql.addEventListener("change", callback)
  return () => mql.removeEventListener("change", callback)
}

export function useIsMobile() {
  // useSyncExternalStore = pola kanonik React untuk membaca kondisi eksternal
  // (viewport) tanpa setState sinkron di effect: snapshot dibaca murni saat
  // render, snapshot server = false, pembaruan hanya lewat event media query.
  return React.useSyncExternalStore(
    subscribe,
    () => window.innerWidth < MOBILE_BREAKPOINT,
    () => false
  )
}
