'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    dataLayer: unknown[]
  }
}

const COOKIE_KEY = 'mantra_cookie_consent'
const GTM_ID = 'GTM-WSZ7PRB6'
const GTM_SCRIPT_ID = 'mantra-google-tag-manager'

export function GoogleTagManager() {
  useEffect(() => {
    const loadAnalytics = () => {
      if (localStorage.getItem(COOKIE_KEY) !== 'accepted') return
      if (document.getElementById(GTM_SCRIPT_ID)) return

      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })

      const gtmScript = document.createElement('script')
      gtmScript.id = GTM_SCRIPT_ID
      gtmScript.async = true
      gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
      document.head.appendChild(gtmScript)
    }

    const handleConsentChange = () => loadAnalytics()

    loadAnalytics()
    window.addEventListener('mantra-cookie-consent', handleConsentChange)
    window.addEventListener('storage', handleConsentChange)

    return () => {
      window.removeEventListener('mantra-cookie-consent', handleConsentChange)
      window.removeEventListener('storage', handleConsentChange)
    }
  }, [])

  return null
}
