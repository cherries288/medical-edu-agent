import { createBrowserRouter } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { RootLayout } from '@/components/layout/RootLayout'
import { Skeleton } from '@/components/ui/Skeleton'

// Lazy-load pages for performance
const Home = lazy(() => import('@/pages/Home'))
const NursingGuide = lazy(() => import('@/pages/NursingGuide'))
const NursingOperationDetail = lazy(() => import('@/pages/NursingOperationDetail'))
const MedicationHelper = lazy(() => import('@/pages/MedicationHelper'))
const DrugDetail = lazy(() => import('@/pages/DrugDetail'))
const PublicHealth = lazy(() => import('@/pages/PublicHealth'))
const DiseaseDetail = lazy(() => import('@/pages/DiseaseDetail'))
const RiskAssessmentPage = lazy(() => import('@/pages/RiskAssessmentPage'))
const QA = lazy(() => import('@/pages/QA'))
const UserCenter = lazy(() => import('@/pages/UserCenter'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function PageLoader() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-full max-w-2xl" />
        <Skeleton className="h-4 w-full max-w-xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
        </div>
      </div>
    </div>
  )
}

function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <LazyPage><Home /></LazyPage>,
      },
      {
        path: 'nursing',
        element: <LazyPage><NursingGuide /></LazyPage>,
      },
      {
        path: 'nursing/:operationId',
        element: <LazyPage><NursingOperationDetail /></LazyPage>,
      },
      {
        path: 'medication',
        element: <LazyPage><MedicationHelper /></LazyPage>,
      },
      {
        path: 'medication/:drugId',
        element: <LazyPage><DrugDetail /></LazyPage>,
      },
      {
        path: 'public-health',
        element: <LazyPage><PublicHealth /></LazyPage>,
      },
      {
        path: 'public-health/:diseaseId',
        element: <LazyPage><DiseaseDetail /></LazyPage>,
      },
      {
        path: 'public-health/assessment',
        element: <LazyPage><RiskAssessmentPage /></LazyPage>,
      },
      {
        path: 'qa',
        element: <LazyPage><QA /></LazyPage>,
      },
      {
        path: 'user-center',
        element: <LazyPage><UserCenter /></LazyPage>,
      },
      {
        path: '*',
        element: <LazyPage><NotFound /></LazyPage>,
      },
    ],
  },
])
