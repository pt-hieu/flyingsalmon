import { Link } from '@tanstack/react-router'

import ComponentSearch from '@/components/component-search'

export default function SiteHeader() {
  return (
    <header className="border-border bg-background sticky top-0 z-40 border-b">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="font-heading text-lg font-bold tracking-tight">
          flying<span className="text-primary-text">salmon</span>
        </Link>
        <ComponentSearch />
      </div>
    </header>
  )
}
