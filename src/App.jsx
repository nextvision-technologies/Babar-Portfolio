import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import QuickContact from './components/QuickContact.jsx'
import Home from './pages/Home.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Project from './pages/Project.jsx'
import About from './pages/About.jsx'
import SnippetChecker from './pages/SnippetChecker.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import { getMeta } from './meta.js'

export default function App() {
  const { pathname } = useLocation()
  const navigation = useNavigationType()
  const main = useRef(null)
  const previous = useRef(pathname)

  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    document.title = getMeta(pathname).title
    // Move keyboard and screen reader users to the new page too.
    main.current.focus({ preventScroll: true })
    if (navigation !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, navigation])

  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-lg bg-brand px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Header key={pathname} />
      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        <div key={pathname} className={navigation === 'POP' ? undefined : 'page-in'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:slug" element={<Project />} />
          <Route path="/about" element={<About />} />
          <Route path="/snippet-checker" element={<SnippetChecker />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </div>
      </main>
      <Footer />
      <QuickContact />
    </>
  )
}
