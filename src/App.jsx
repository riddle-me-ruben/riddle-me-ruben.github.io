import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import PagePdfButton from './components/PagePdfButton.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import MarketResearch from './pages/sprint1/MarketResearch.jsx'
import BusinessStrategy from './pages/sprint1/BusinessStrategy.jsx'
import ProjectCharter from './pages/sprint1/ProjectCharter.jsx'
import Contributions from './pages/sprint1/Contributions.jsx'
import BusinessCase from './pages/sprint2/BusinessCase.jsx'
import EstimationAppendix from './pages/sprint2/EstimationAppendix.jsx'
import RoiAnalysis from './pages/sprint2/RoiAnalysis.jsx'
import Sprint3MarketResearch from './pages/sprint3/MarketResearch.jsx'
import ServiceLevels from './pages/sprint4/ServiceLevels.jsx'
import ErrorBudgets from './pages/sprint4/ErrorBudgets.jsx'
import Sketches from './pages/sprint4/Sketches.jsx'
import Wireframes from './pages/sprint5/Wireframes.jsx'
import Prototype from './pages/sprint5/Prototype.jsx'
import CrisisResponse from './pages/sprint5/CrisisResponse.jsx'
import Presentations from './pages/Presentations.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-screen flex-col bg-ink-950">
      <Navbar />
      <main className="page flex-1 py-8 sm:py-10">
        {pathname !== '/presentations' && (
          <div className="mb-6 flex justify-end">
            <PagePdfButton />
          </div>
        )}
        <div data-pdf-content>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/sprint-1" element={<Navigate to="/sprint-1/market-research" replace />} />
            <Route path="/sprint-1/market-research" element={<MarketResearch />} />
            <Route path="/sprint-1/market-research/phase-1/*" element={<Navigate to="/sprint-1/market-research" replace />} />
            <Route path="/sprint-1/market-research/phase-2/*" element={<Navigate to="/sprint-1/market-research" replace />} />
            <Route path="/sprint-1/business-strategy" element={<BusinessStrategy />} />
            <Route path="/sprint-1/project-charter" element={<ProjectCharter />} />
            <Route path="/sprint-1/contributions" element={<Contributions />} />
            <Route path="/sprint-2" element={<Navigate to="/sprint-2/business-case" replace />} />
            <Route path="/sprint-2/business-case" element={<BusinessCase />} />
            <Route path="/sprint-2/estimation-appendix" element={<EstimationAppendix />} />
            <Route path="/sprint-2/roi-analysis" element={<RoiAnalysis />} />
            <Route path="/sprint-3" element={<Navigate to="/sprint-3/market-research" replace />} />
            <Route path="/sprint-3/market-research" element={<Sprint3MarketResearch />} />
            <Route path="/sprint-4" element={<Navigate to="/sprint-4/service-levels" replace />} />
            <Route path="/sprint-4/service-levels" element={<ServiceLevels />} />
            <Route path="/sprint-4/error-budgets" element={<ErrorBudgets />} />
            <Route path="/sprint-4/sketches" element={<Sketches />} />
            <Route path="/sprint-5" element={<Navigate to="/sprint-5/wireframes" replace />} />
            <Route path="/sprint-5/wireframes" element={<Wireframes />} />
            <Route path="/sprint-5/prototype" element={<Prototype />} />
            <Route path="/sprint-5/crisis-response" element={<CrisisResponse />} />
            <Route path="/presentations" element={<Presentations />} />
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  )
}
