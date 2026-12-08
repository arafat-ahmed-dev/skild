import { useEffect } from 'react'
import { PostHogProvider } from '@posthog/react'

const apiKey = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN
const apiHost = import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com'

const options = {
  api_host: apiHost,
  defaults: '2026-08-30',
} as const

export default function AppPostHogProvider({
  children,
}: {
  children: React.ReactNode
}) {
  useEffect(() => {
    if (!apiKey && import.meta.env.DEV) {
      throw new Error(
        'VITE_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once VITE_POSTHOG_PROJECT_TOKEN is configured',
      )
    }
  }, [])

  if (!apiKey) {
    return <>{children}</>
  }

  return (
    <PostHogProvider apiKey={apiKey} options={options}>
      {children}
    </PostHogProvider>
  )
}
