import { useState, useCallback } from "react"
import dynamic from "next/dynamic"

// The lead-capture modal (components/Forms.jsx) pulls in moment, react-phone-number-input
// (with its country metadata) and axios: ~160 KB gzipped that only matters once someone
// clicks "Book a demo". It is code-split out of every page's initial JavaScript and
// prefetched when the browser is idle after load, so the first click still opens instantly.
const loadForms = () => import("@/components/Forms")

const DialogLoading = () => (
  <div className="fixed inset-0 z-[41] flex items-center justify-center bg-gray-400/10 backdrop-blur-sm" role="status" aria-label="Loading form">
    <span className="h-8 w-8 animate-spin rounded-full border-2 border-brand-primary border-t-transparent" />
  </div>
)

const ResponsiveDialog = dynamic(loadForms, { ssr: false, loading: DialogLoading })
const GetStartedForm = dynamic(() => loadForms().then((m) => m.GetStartedForm), { ssr: false })
const GetDemoForm = dynamic(() => loadForms().then((m) => m.GetDemoForm), { ssr: false })
const GetCBForm = dynamic(() => loadForms().then((m) => m.GetCBForm), { ssr: false })

if (typeof window !== "undefined") {
  const prefetch = () => {
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1))
    setTimeout(() => idle(() => loadForms().catch(() => {})), 2500)
  }
  if (document.readyState === "complete") prefetch()
  else window.addEventListener("load", prefetch, { once: true })
}

export function useSignUpForm() {
  const [isVisible, setIsVisible] = useState(false)

  const renderSUForm = useCallback(() => {
    setIsVisible(true)
  }, [])

  const hideSUForm = useCallback(() => {
    setIsVisible(false)
  }, [])

  const formComponent = isVisible ? (
    <ResponsiveDialog hideFun={hideSUForm}>
      <GetStartedForm />
    </ResponsiveDialog>
  ) : null

  return { renderSUForm, formComponent }
}

export function useDemoForm() {
  const [isVisible, setIsVisible] = useState(false)

  const renderDemoForm = useCallback(() => {
    setIsVisible(true)
  }, [])

  const hideSUForm = useCallback(() => {
    setIsVisible(false)
  }, [])

  const formComponent = isVisible ? (
    <ResponsiveDialog hideFun={hideSUForm}>
      <GetDemoForm />
    </ResponsiveDialog>
  ) : null

  return { renderDemoForm, formComponent }
}

export function useBookCallForm(){
    const [isVisible,setIsVisible] = useState(false)
    function renderCBForm(){
        setIsVisible(true)
    }
    function hideFun(){
        setIsVisible(false)
    }
    const CBFComp = isVisible ? (
        <ResponsiveDialog hideFun={hideFun}>
          <GetCBForm />
        </ResponsiveDialog>
    ) : null

    return {renderCBForm,CBFComp}
}
