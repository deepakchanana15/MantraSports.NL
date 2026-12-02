'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown>>
  }
}

const COOKIE_KEY = 'mantra_cookie_consent'
const GTM_ID = 'GTM-WSZ7PRB6'
const SCRIPT_ID = 'mantra-google-tag-manager'

export function GoogleTagManager() {
  useEffect(() => {
    const loadTagManager = () => {
      if (localStorage.getItem(COOKIE_KEY) !== 'accepted') return
      if (document.getElementById(SCRIPT_ID)) return

      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })

      const script = document.createElement('script')
      script.id = SCRIPT_ID
      script.async = true
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
      document.head.appendChild(script)
    }

    const handleConsentChange = () => loadTagManager()

    loadTagManager()
    window.addEventListener('mantra-cookie-consent', handleConsentChange)
    window.addEventListener('storage', handleConsentChange)

    return () => {
      window.removeEventListener('mantra-cookie-consent', handleConsentChange)
      window.removeEventListener('storage', handleConsentChange)
    }
  }, [])

  return null
}
