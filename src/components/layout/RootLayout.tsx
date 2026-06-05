import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { DisclaimerModal } from '../disclaimer/DisclaimerModal'
import { DisclaimerBar, isMedicalPage } from '../disclaimer/DisclaimerBar'

export function RootLayout() {
  const location = useLocation()
  const showDisclaimerBar = isMedicalPage(location.pathname)

  return (
    <div className="flex flex-col min-h-screen bg-neutral-50">
      <DisclaimerModal />
      <Header />
      <DisclaimerBar visible={showDisclaimerBar} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
