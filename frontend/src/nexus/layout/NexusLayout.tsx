import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { SiteContainer } from '@/components/layout/SiteContainer'
import { StarrySky } from '@/components/ds/StarrySky'
import { ConfirmProvider } from '../components/ConfirmProvider'
import { NexusHeader } from './NexusHeader'
import { NexusSidebar } from './NexusSidebar'

export function NexusLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <StarrySky fixed className="min-h-svh">
      <NexusSidebar mobileOpen={mobileOpen} onMobileOpenChange={setMobileOpen} />
      <div className="flex min-h-svh flex-col lg:pl-64">
        <NexusHeader onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 py-8 sm:px-6">
          <SiteContainer>
            <ConfirmProvider>
              <Outlet />
            </ConfirmProvider>
          </SiteContainer>
        </main>
      </div>
    </StarrySky>
  )
}
