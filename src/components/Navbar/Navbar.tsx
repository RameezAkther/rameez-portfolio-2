import { useRef, useState } from 'react'
import {
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  ListIcon,
  MoonIcon,
  SunIcon,
  XIcon,
} from '@phosphor-icons/react'
import { contactEmail, githubUrl, sections } from '../../data/portfolio'
import { useTheme } from '../../hooks/useTheme'
import HeaderChaosBackground from './HeaderChaosBackground'

type NavbarProps = {
  activeId: (typeof sections)[number]['id']
}

const iconControl =
  'grid size-control cursor-pointer place-items-center rounded-full bg-surface text-foreground transition-colors hover:bg-hover'

export default function Navbar({ activeId }: NavbarProps) {
  const { isLight, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header
      className="relative isolate flex min-h-header items-center gap-2 px-4 sm:px-8 lg:gap-8 xl:gap-12"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <HeaderChaosBackground />
      <a
        href="#home"
        className="mr-auto flex items-center gap-2 rounded-lg lg:mr-0"
        aria-label="Rameez home"
        onClick={() => setOpen(false)}
      >
        <img src="/favicon.svg" alt="" className="size-8 sm:size-9" />
        <span className="hidden text-xl font-extrabold tracking-tight text-shadow-nav min-[22rem]:inline">Rameez</span>
      </a>

      <button
        ref={toggle}
        type="button"
        className={iconControl + ' order-last lg:hidden'}
        aria-expanded={open}
        aria-controls="section-links"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        {open ? <XIcon size={20} /> : <ListIcon size={22} />}
      </button>

      <nav
        id="section-links"
        aria-label="Portfolio"
        className={`
          ${open ? 'flex' : 'hidden'} absolute inset-x-4 top-full z-10 flex-col gap-1
          rounded-3xl bg-surface p-2 shadow-xl sm:inset-x-8
          lg:static lg:mr-auto lg:flex lg:flex-row lg:items-center lg:bg-transparent lg:p-0 lg:shadow-none
        `}
      >
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={'#' + id}
            aria-current={activeId === id ? 'page' : undefined}
            onClick={() => setOpen(false)}
            className="flex h-control items-center rounded-full px-4 text-[0.9375rem] font-semibold tracking-tight text-secondary text-shadow-nav transition-colors hover:bg-hover hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-on-accent aria-[current=page]:text-shadow-none xl:px-5"
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-1.5 sm:gap-2.5">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Portfolio on GitHub"
          className={iconControl}
        >
          <GithubLogoIcon weight="fill" size={22} />
        </a>
        <button
          type="button"
          aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
          onClick={toggleTheme}
          className={iconControl}
        >
          {isLight ? <SunIcon weight="bold" size={20} /> : <MoonIcon weight="fill" size={20} />}
        </button>
        <a
          href={'mailto:' + contactEmail}
          aria-label="Contact me"
          className="flex h-control min-w-control items-center justify-center gap-2 rounded-full bg-action font-bold tracking-tight text-on-action transition-colors hover:bg-accent hover:text-on-accent min-[30rem]:px-5"
        >
          <EnvelopeSimpleIcon className="min-[30rem]:hidden" size={20} weight="bold" />
          <span className="hidden min-[30rem]:inline">Contact me</span>
          <ArrowUpRightIcon className="hidden min-[30rem]:block" weight="bold" size={18} />
        </a>
      </div>
    </header>
  )
}
