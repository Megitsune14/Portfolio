import { useEffect, useState } from 'react'

/** Id of the section in view. A click on an anchor marks its target at once. */
export function useActiveSection() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    let goal: string | null = null
    let wait: ReturnType<typeof setTimeout> | undefined

    const arrived = () => {
      clearTimeout(wait)
      goal = null
    }

    // sections scrolled past on the way to the clicked one do not light up
    const aim = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href^="#"]')
      if (!link) return
      goal = link.getAttribute('href')!.slice(1)
      setActive(goal)
      clearTimeout(wait)
      wait = setTimeout(arrived, 1500)
    }

    const spy = () => {
      if (goal) return
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let id = 'home'
      for (const section of document.querySelectorAll('section[id]')) {
        if (atEnd || section.getBoundingClientRect().top < window.innerHeight * 0.4) id = section.id
      }
      setActive(id)
    }

    spy()
    window.addEventListener('scroll', spy, { passive: true })
    window.addEventListener('scrollend', arrived)
    document.addEventListener('click', aim)
    return () => {
      clearTimeout(wait)
      window.removeEventListener('scroll', spy)
      window.removeEventListener('scrollend', arrived)
      document.removeEventListener('click', aim)
    }
  }, [])

  return active
}
