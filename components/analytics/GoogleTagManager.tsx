'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

const COOKIE_KEY = 'mantra_cookie_consent'
const GTM_ID = 'GTM-WSZ7PRB6'
const GA_ID = 'G-QJQ727ZFLD'
const GTM_SCRIPT_ID = 'mantra-google-tag-manager'
const GA_SCRIPT_ID = 'mantra-google-analytics'

export function GoogleTagManager() {
  useEffect(() => {
    const loadAnalytics = () => {
      if (localStorage.getItem(COOKIE_KEY) !== 'accepted') return

      window.dataLayer = window.dataLayer || []

      if (!window.gtag) {
        window.gtag = (...args: unknown[]) => window.dataLayer.push(args)
        window.gtag('js', new Date())
        window.gtag('config', GA_ID)
      }

      if (!document.getElementById(GA_SCRIPT_ID)) {
        const gaScript = document.createElement('script')
        gaScript.id = GA_SCRIPT_ID
        gaScript.async = true
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
        document.head.appendChild(gaScript)
      }

      if (!document.getElementById(GTM_SCRIPT_ID)) {
        window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
        const gtmScript = document.createElement('script')
        gtmScript.id = GTM_SCRIPT_ID
        gtmScript.async = true
        gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
        document.head.appendChild(gtmScript)
      }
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
