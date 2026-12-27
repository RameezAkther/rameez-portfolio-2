import { useEffect, useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import { sections } from './data/portfolio'

function currentSection() {
  return sections.find(({ id }) => location.hash === '#' + id) ?? sections[0]
}

export default function App() {
  const [section, setSection] = useState(currentSection)

  useEffect(() => {
    const onHashChange = () => setSection(currentSection())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <>
      <Navbar activeId={section.id} />
      <main id={section.id} className="px-5 pt-16 sm:px-8">
        <h1 className={section.id === 'home' ? 'sr-only' : 'text-4xl font-bold tracking-tight'}>
          {section.id === 'home' ? 'Rameez’s portfolio' : section.label}
        </h1>
      </main>
    </>
  )
}
