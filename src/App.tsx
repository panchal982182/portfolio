import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const navigation = [['Home', 'home'], ['About me', 'about'], ['Work', 'work'], ['Cases', 'cases'], ['Journey', 'journey']]
const skills = [['Commercial Cinematography', 80], ['Real estate films', 92], ['Documentary filmmaking', 96], ['Drone Cinematography', 79], ['Video editing', 80]] as const
const films = [
  ['wedding', 'Wedding films and love stories', 'A couple beneath a canopy of flowers and lights'],
  ['commercial', 'Product & commercial films', 'Dark glass bottles with green leaves on slate'],
  ['music', 'Event & music videos', 'A vocalist performing at a microphone'],
  ['travel', 'Travel & documentary films', 'A traveler with two suitcases on a street at dusk'],
  ['automotive', 'Automotive & brand films', 'A sports car parked beside a red-lit wall'],
  ['fashion', 'Fashion & editorial films', 'A model in a blue dress walking across a studio'],
]

const questions = [
  [
    'What type of video projects do you work on?',
    'I work on wedding films, podcast production, music videos and real estate Cinematography.',
    'I also welcome creative collaborations and other visual storytelling projects.',
  ],
  [
    'Do you cover weddings and private events?',
    'Yes, I take on wedding and event cinematography projects.',
    'Share your event date, location and requirements so we can discuss the details.',
  ],
  [
    'Can you shoot and edit podcasts?',
    'Yes. Podcast projects can include video recording, camera setup, editing and final content preparation.',
    'The exact scope can be discussed based on your production requirements.',
  ],
  [
    'Do you create music videos?',
    'Yes. Music video projects can be developed around the song, creative concept and visual direction.',
    'Get in touch with your music and ideas to discuss the project.',
  ],
  [
    'Do you create real estate videos?',
    'Yes. I work on cinematic property videos that showcase spaces, interiors and property features.',
    'Share the property details and the type of video you need.',
  ],
  [
    'Can I hire you only for video editing?',
    'You can enquire about editing-only projects as well.',
    'Share your footage, preferred style and expected final output so the requirements can be discussed.',
  ],
  [
    'How can I book a project?',
    'Use the contact form or email to share your project details.',
    'Include the project type, location, expected date and any creative references you have.',
  ],
  [
    'How long does video delivery take?',
    'The timeline depends on the project type, duration, editing requirements and revisions.',
    'A delivery schedule can be discussed once the project scope is clear.',
  ],
];

const steps = [
  ['Creative discovery', 'Every great film begins with a conversation. I take the time to understand your vision, creative ideas, project goals, and target audience.'],
  ['Planning and preparation', 'Once the concept is clear, I turn your ideas into a detailed production plan. This includes developing the creative direction.'],
  ['Filming and production', 'This is where the vision comes to life. Through thoughtful composition, cinematic camera movements, professional lighting.'],
  ['Editing and delivery', 'The final stage brings every element together into a polished cinematic experience. I carefully edit the footage, refine the colors.'],
]
const email = 'panchal982182@gmail.com'
const phone = '+919821826033'
const phoneDisplay = '+91 98218 26033'
const location = 'Gurgaon, Haryana, India'
const quote = 'Working with him was an incredible experience. Understood our vision from the beginning and transformed our ideas into a cinematic film that exceeded.'
const fullQuote = `${quote} Working with him was an incredible experience. Understood our vision from the beginning and transformed.`
const bio = 'I’m a cinematographer and visual storyteller passionate about capturing meaningful moments and transforming creative ideas into cinematic experiences. Through my lens, I explore the beauty of everyday life.'


const rule = 'border-dashed border-rule'
const pad = 'px-[var(--gutter)]'
const sectionSpace = 'py-[var(--section)]'
const button = 'inline-flex min-h-11 items-center justify-center bg-action px-6 text-center text-[12px] leading-tight text-white transition-colors hover:bg-[#a80023]'
const inlineLink = 'inline-flex min-h-11 items-center gap-1.5 underline underline-offset-4 transition-colors hover:text-accent'
const fieldStyle = `mt-3 min-h-11 w-full rounded-none border-b ${rule} bg-transparent py-2 text-[14px] text-white placeholder:text-copy`

function Photo({ file, alt, className = '', eager = false }: { file: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`${className} grid place-content-center bg-[#191318] p-2 text-center text-sm text-copy`}>{alt || 'Image unavailable'}</span>
    : <img src={`${import.meta.env.BASE_URL}lumora/${file}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} className={className} onError={() => setFailed(true)} />
}

function Brand() {
  return (
    <img
      src={`${import.meta.env.BASE_URL}logo.png`}
      alt="Logo"
      style={{ marginTop: '-20px' }}
      className="h-16 w-auto max-w-[240px] object-contain"
    />
  )
}

function Heading({ label, accent, children, centered = false }: { label: string; accent: string; children: ReactNode; centered?: boolean }) {
  return <div data-reveal className={centered ? 'text-center' : undefined}>
    <p className="mb-3 font-display text-[clamp(17px,1.4vw,20px)] leading-none">{label} <span className="text-accent">{accent}</span></p>
    <h2 className="font-display text-[clamp(34px,3.68vw,64px)] leading-[.99]">{children}</h2>
  </div>
}

function Pixels({ filled, count = 6 }: { filled: number; count?: number }) {
  return <span aria-hidden="true" className="inline-flex shrink-0 gap-[5px]">
    {Array.from({ length: count }, (_, i) => <span key={i} className={`size-2 transition-colors ${i < filled ? 'bg-white' : 'bg-[#353535]'}`} />)}
  </span>
}

function HeroTitle() {
  return (
    <h1
      aria-label="Rohit Panchal"
      className="absolute bottom-[7.3%] left-1/2 w-[74%] -translate-x-1/2 font-display leading-[.94] [container-type:inline-size] md:w-[52%]"
    >
      {([
        ['Rohit', 'block text-[12.2cqw]', 0],
        ['Panchal', 'mt-[1.6cqw] flex w-full justify-between text-[29cqw]', 360],
      ] as const).map(([word, styles, delay]) => (
        <span key={word} className={`whitespace-nowrap ${styles}`}>
          {word.toUpperCase().split('').map((letter, i) => (
            <span
              key={i}
              className={`inline-block animate-letter ${word === 'Panchal' && letter === 'C'
                ? 'text-transparent [-webkit-text-stroke:2px_white]'
                : ''
                }`}
              style={{ animationDelay: `${delay + i * 72 + 65}ms` }}
            >
              {letter}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

function Author({ inline = false, alternate = false }: { inline?: boolean; alternate?: boolean }) {
  return <div className={`flex items-center ${inline ? 'gap-3.5' : 'flex-col gap-2.5'}`}>
    <Photo file={inline || alternate ? 'dylan' : 'dylan-review'} alt="" className="size-[42px] object-cover" />
    <div><p className={`font-semibold ${inline ? 'text-[17px]' : 'text-[14px]'}`}>Dylan K. Foster</p><p className="mt-1 text-[12px] text-copy">cinematographer</p></div>
  </div>
}

function MailForm() {
  const [status, setStatus] = useState(false)
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const values = new FormData(e.currentTarget)
    const body = Array.from(values.entries(), ([key, value]) => `${key}: ${value}`).join('\n')
    setStatus(true)
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Project inquiry: ${values.get('Project type')}`)}&body=${encodeURIComponent(body)}`
  }
  return <form onSubmit={submit} data-reveal className="grid gap-x-4 gap-y-8 sm:grid-cols-2">
    {([
      ['Full name', 'text', 'Owen K. Wallace', 'name'],
      ['Phone number', 'tel', '+880 1330 249 20', 'tel'],
      ['Email address', 'email', 'nazmussakibsiyam@gmail.com', 'email'],
      ['Preferred shoot date', 'text', 'November, 21, 2026', 'off'],
    ]).map(([name, type, placeholder, autocomplete]) => <label key={name} className="min-w-0 text-[14px]">
      {name} {type === 'tel' ? <span className="text-copy">(optional)</span> : '*'}
      <input name={name} type={type} autoComplete={autocomplete} placeholder={placeholder} required={type !== 'tel'} className={`${fieldStyle} uppercase`} />
    </label>)}
    {([
      ['Project type', ['Commercial video', ...films.map(([, title]) => title)]],
      ['Project budget', ['$5999 - $7999', 'Under $5999', 'Over $7999', 'Let’s discuss']],
    ] as const).map(([name, options]) => <label key={name} className="min-w-0 text-[14px]">
      {name} *<select required name={name} className={`${fieldStyle} uppercase`}>{options.map(value => <option key={value} className="bg-panel" value={value}>{value}</option>)}</select>
    </label>)}
    <label className="text-[14px] sm:col-span-2">Project details *
      <textarea name="Project details" required className={`${fieldStyle} min-h-[150px] resize-y placeholder:uppercase`} placeholder="Tell me about your vision, creative ideas, location." />
    </label>
    <div className="sm:col-span-2"><button className={button}>Send project inquiry</button>
      <p role="status" className={status ? 'mt-3 text-sm normal-case text-copy' : 'sr-only'}>{status ? 'An email draft will open in your mail app. Your inquiry hasn’t been sent yet.' : ''}</p>
    </div>
  </form>
}

function StayConnected() {
  const [draft, setDraft] = useState(false)
  return <form className="max-w-[500px]" onSubmit={(e) => {
    e.preventDefault()
    const address = new FormData(e.currentTarget).get('email')
    setDraft(true)
    window.location.href = `mailto:${email}?subject=Stay%20connected&body=${encodeURIComponent(`I’d like to stay connected with Lumora. My email is ${address}.`)}`
  }}>
    <div className={`flex flex-wrap gap-2 border ${rule} p-2`}>
      <input aria-label="Email address" name="email" type="email" required autoComplete="email" placeholder="Email address" className="min-h-11 min-w-36 flex-1 px-3 text-[14px] placeholder:uppercase placeholder:text-copy" />
      <button className={button}>Stay connected</button>
    </div>
    <p role="status" className={draft ? 'mt-3 text-sm normal-case text-copy' : 'sr-only'}>{draft ? 'An email draft will open in your mail app.' : ''}</p>
  </form>
}

export default function App() {
  const page = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const [menu, setMenu] = useState(false)
  const [review, setReview] = useState(1)
  const [faq, setFaq] = useState<number | null>(1)
  const [modal, setModal] = useState<'about' | 'films' | 'reel' | null>(null)
  const [film, setFilm] = useState(0)
  const [playing, setPlaying] = useState(false)

  const [mouse, setMouse] = useState({ x: 720, y: 360 })

  function handleHeroMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect()

    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 1440,
      y: ((e.clientY - rect.top) / rect.height) * 720,
    })
  }

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const root = page.current
    if (!root || media.matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const el = entry.target as HTMLElement
        el.dataset.visible = 'true'
        observer.unobserve(el)
      }
    }, { root, threshold: .12 })
    const rootBounds = root.getBoundingClientRect()
    root.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => {
      if (el.getBoundingClientRect().top < rootBounds.bottom) el.dataset.visible = 'true'
      else observer.observe(el)
    })
    root.dataset.motion = 'true'
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (modal && dialog.current && !dialog.current.open) dialog.current.showModal()
  }, [modal])
  useEffect(() => {
    if (!playing || modal !== 'reel') return
    const timer = window.setInterval(() => setFilm(i => (i + 1) % films.length), 2500)
    return () => window.clearInterval(timer)
  }, [playing, modal])

  function openModal(mode: 'about' | 'films' | 'reel', index = 0) {
    trigger.current = document.activeElement as HTMLElement
    setFilm(index)
    setPlaying(mode === 'reel' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    setModal(mode)
  }
  function closeModal() {
    setModal(null)
    setPlaying(false)
    trigger.current?.focus({ preventScroll: true })
  }
  function moveFilm(direction: number) {
    setPlaying(false)
    setFilm(i => (i + direction + films.length) % films.length)
  }

  return <div className="p-0 md:p-[4.1667vw]">
    <div ref={page} className="h-svh overflow-x-hidden overflow-y-auto scroll-smooth bg-panel [scrollbar-width:none] md:h-[calc(100svh-8.3334vw)] [&::-webkit-scrollbar]:hidden">
      <a href="#about" className="sr-only z-30 bg-action p-3 focus:not-sr-only focus:absolute">Skip to content</a>
      <main>

        <section
          id="home"
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={() => setMouse({ x: 720, y: 360 })}
          className="relative isolate h-[min(155vw,720px)] min-h-[490px] overflow-hidden md:h-[min(55.56vw,calc((100svh-8.3334vw)*.83333))] md:min-h-[450px]"
        >
          {/* Animated wave background — always behind content */}

          <svg
            aria-hidden="true"
            viewBox="0 0 1440 720"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          >
            <defs>
              <filter id="redWaveGlow" x="-30%" y="-100%" width="160%" height="300%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Main interactive red wave */}
            <path
              d={`M-100 430
      C ${mouse.x - 420} ${mouse.y - 130},
        ${mouse.x - 200} ${mouse.y + 180},
        ${mouse.x} ${mouse.y}
      S ${mouse.x + 400} ${mouse.y - 170},
        1540 390`}
              fill="none"
              stroke="#A80023"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#redWaveGlow)"
              className="wave-interactive"
            />

            {/* Fine red highlight */}
            <path
              d={`M-100 455
      C ${mouse.x - 400} ${mouse.y - 100},
        ${mouse.x - 180} ${mouse.y + 210},
        ${mouse.x} ${mouse.y + 25}
      S ${mouse.x + 400} ${mouse.y - 130},
        1540 415`}
              fill="none"
              stroke="#A80023"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity=".55"
              className="wave-interactive wave-secondary"
            />
          </svg>


          {/* Vertical borders */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 inset-x-[17%] z-[1] hidden border-x ${rule} md:block`}
          />

          {/* Portrait — foreground */}
          <img
            src={`${import.meta.env.BASE_URL}hero.png`}
            alt="Rohit Panchal holding a camera"
            fetchPriority="high"
            className=" absolute bottom-0 left-1/2 z-10 h-[72%] w-auto max-w-[140%] -translate-x-1/2 origin-bottom animate-portrait object-contain object-bottom sm:h-[76%] md:h-[82%] md:max-w-[66%] lg:h-[88%] xl:h-[92%] "
          />

          {/* Header */}
          <header
            className={`${pad} absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-3 pt-4 md:pt-6`}
          >
            <p className="hidden animate-intro font-display text-[clamp(15px,1.39vw,21px)] leading-[.98] md:block">
              Your stories still
              <br />
              <span className="text-accent">deserve</span> a cinematic
              <br />
              point of <span className="text-accent">view</span>.
            </p>

            <a
              href="#home"
              aria-label="Rohit Panchal home"
              className="inline-flex min-h-11 items-center md:absolute md:left-1/2 md:-translate-x-1/2 md:items-start"
            >
              <Brand />
            </a>

            <div className="ml-auto flex gap-2 md:gap-[clamp(20px,3.45vw,50px)]">
              <button
                type="button"
                className="min-h-11 border border-rule px-3 text-[12px] md:hidden"
                aria-controls="navigation"
                aria-expanded={menu}
                onClick={() => setMenu(!menu)}
              >
                {menu ? 'Close' : 'Menu'}
              </button>

              <nav
                id="navigation"
                aria-label="Main navigation"
                className={`${menu ? 'flex' : 'hidden'} absolute right-[var(--gutter)] top-[68px] min-w-32 flex-col items-stretch border border-rule bg-panel px-4 text-right text-[12px] md:static md:flex md:min-w-0 md:animate-intro md:items-end md:border-0 md:bg-transparent md:px-0`}
              >
                {navigation.map(([title, anchor]) => (
                  <a
                    key={anchor}
                    href={`#${anchor}`}
                    onClick={() => setMenu(false)}
                    className="flex min-h-11 items-center justify-end whitespace-nowrap transition-colors hover:text-accent md:min-h-6 md:py-0.5"
                  >
                    {title}
                  </a>
                ))}
              </nav>

              <a
                href="#contact"
                onClick={() => setMenu(false)}
                className={`${button} self-start md:min-w-[clamp(120px,11.1vw,160px)]`}
              >
                Talk to me
              </a>
            </div>
          </header>

          {/* Mobile tagline */}
          <p className="absolute left-[var(--gutter)] top-[78px] z-20 font-display text-[15px] leading-none md:hidden">
            Your stories still
            <br />
            <span className="text-accent">deserve</span> a cinematic
            <br />
            point of <span className="text-accent">view</span>.
          </p>

          {/* Name — must remain above portrait */}
          <div className="pointer-events-none absolute inset-0 z-20">
            <HeroTitle />
          </div>
        </section>

        <section
          aria-label="Creative introduction"
          className="relative isolate px-[var(--gutter)] [perspective:1400px]"
        >
          {/* Creative focus strip */}
          <div className={`grid grid-cols-2 border-l border-t md:grid-cols-4 ${rule}`}>
            {[
              'Cinematic Cinematography',
              'Video Editing',
              'Storytelling',
              'Visual Direction',
            ].map((item, i) => (
              <div
                key={item}
                className={`group relative flex min-h-[90px] cursor-default items-center justify-center overflow-hidden border-b border-r bg-[#080808] px-3 text-center font-display text-[clamp(13px,1.25vw,18px)] uppercase transition-all duration-500 ease-out [transform-style:preserve-3d] hover:z-10 hover:-translate-y-2 hover:scale-[1.025] hover:[transform:rotateX(5deg)_rotateY(-3deg)_translateZ(14px)] hover:border-[#A80023] hover:bg-[#110609] hover:shadow-[0_18px_35px_rgba(168,0,35,0.18)] ${rule}`}
              >
                <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#A80023] transition-transform duration-500 group-hover:scale-x-100" />

                <span className="mr-2 text-[#A80023] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-125">
                  0{i + 1}
                </span>

                <span className="transition-all duration-500 group-hover:translate-z-2 group-hover:text-white">
                  {item}
                </span>

                <span className="pointer-events-none absolute -right-5 -top-7 size-20 rounded-full bg-[#A80023]/0 blur-2xl transition-all duration-500 group-hover:bg-[#A80023]/20" />
              </div>
            ))}
          </div>

          {/* Personal introduction and production process */}
          <div className={`grid border-x border-b md:grid-cols-2 ${rule}`}>

            {/* Left: About Rohit */}
            <div
              className={`group relative isolate flex flex-col justify-center gap-5 overflow-hidden border-b bg-[#080808] p-6 transition-all duration-700 ease-out [transform-style:preserve-3d] hover:z-10 hover:-translate-y-1 hover:[transform:rotateY(2deg)_rotateX(1deg)_translateZ(12px)] hover:shadow-[15px_20px_45px_rgba(168,0,35,0.12)] md:border-b-0 md:border-r md:p-10 ${rule}`}
            >
              {/* Background accent */}
              <div className="pointer-events-none absolute -left-24 top-1/2 -z-10 size-64 -translate-y-1/2 rounded-full bg-[#A80023]/0 blur-[90px] transition-all duration-700 group-hover:bg-[#A80023]/15" />

              <p className="font-display text-[15px] uppercase text-[#A80023] transition-transform duration-500 group-hover:translate-x-2">
                Behind the camera
              </p>

              <h2 className="max-w-[520px] font-display text-[clamp(30px,3.5vw,52px)] leading-[1.02] uppercase transition-transform duration-500 group-hover:translate-x-1">
                One camera.
                <br />
                Endless stories.
                <br />
                <span className="text-[#A80023] transition-all duration-500 group-hover:tracking-wide">
                  My perspective.
                </span>
              </h2>

              <p className="max-w-[460px] text-sm leading-[1.8] text-copy transition-colors duration-500 group-hover:text-white">
                I'm Rohit Panchal, a cinematographer and video editor passionate
                about turning moments, ideas and emotions into cinematic
                visual experiences.
              </p>

              <a
                href="#about"
                className="mt-2 inline-flex min-h-11 w-fit items-center gap-3 text-[12px] uppercase underline underline-offset-4 transition-all duration-500 hover:translate-x-2 hover:text-[#A80023]"
              >
                Get to know me <span>→</span>
              </a>

              <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[#A80023] transition-all duration-700 group-hover:w-full" />
            </div>

            {/* Right: Production process */}
            <div className="group/process relative bg-[#080808] p-6 [perspective:1200px] md:p-10">
              {[
                ['01', 'Pre-production', 'Concept development, creative planning and visual ideas.'],
                ['02', 'Production', 'Capturing moments through thoughtful framing and camera work.'],
                ['03', 'Post-production', 'Editing, color grading and bringing the final story together.'],
              ].map(([number, title, description], i) => (
                <div
                  key={number}
                  className={`group/item relative overflow-hidden border-b py-6 transition-all duration-500 ease-out [transform-style:preserve-3d] first:pt-0 last:border-b-0 last:pb-0 hover:z-10 hover:translate-x-2 hover:[transform:rotateY(-3deg)_translateZ(15px)] hover:bg-[#110609] hover:shadow-[-10px_8px_25px_rgba(168,0,35,0.10)] ${rule}`}
                >
                  {/* Animated red line */}
                  <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#A80023] transition-all duration-700 group-hover/item:w-full" />

                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-display text-[clamp(19px,1.8vw,25px)] uppercase transition-all duration-500 group-hover/item:translate-x-2 group-hover/item:text-[#A80023]">
                      {title}
                    </h3>

                    <span className="font-display text-sm text-[#A80023] transition-all duration-500 group-hover/item:scale-125">
                      {number}
                    </span>
                  </div>

                  <p className="text-sm leading-[1.7] text-copy transition-all duration-500 group-hover/item:translate-x-2 group-hover/item:text-white">
                    {description}
                  </p>

                  {/* Decorative number */}
                  <span className="pointer-events-none absolute -right-2 -top-5 font-display text-7xl text-white/[0.015] transition-all duration-500 group-hover/item:text-[#A80023]/10">
                    {number}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>



        <section
          id="about"
          className={`grid grid-cols-1 border-b ${rule} md:grid-cols-[17%_83%]`}
        >
          {/* Left branding column */}
          <div className={`${pad} hidden border-r pt-[var(--section)] ${rule} md:block`}>
            <div className="about-enter">
              <Brand />
            </div>
          </div>

          <div className="min-w-0">
            {/* Main heading */}
            <div className={`px-5 sm:px-8 md:${pad} ${sectionSpace} border-b ${rule}`}>
              <div className="about-heading-enter">
                <Heading label="About" accent="me">
                  BEHIND EVERY FRAME IS A STORY. I CAPTURE MOMENTS, CREATE VISUAL EXPERIENCES AND TURN IDEAS INTO CINEMATIC STORIES.
                </Heading>
              </div>
            </div>

            {/* Creative profile */}
            <div
              className={`px-5 sm:px-8 md:${pad} grid grid-cols-1 gap-10 pt-8 pb-[var(--section)] sm:gap-12 lg:grid-cols-[41%_43%] lg:justify-between`}
            >
              {/* Creative focus */}
              <div className="grid min-w-0 gap-5 [perspective:1200px]">
                <p className="about-enter mb-1 text-[11px] uppercase tracking-wider text-accent sm:text-[12px]">
                  What I do
                </p>

                {[
                  ['01', 'Cinematography', 'Capturing moments through creative camera work.'],
                  ['02', 'Video Editing', 'Transforming raw footage into engaging visual stories.'],
                  ['03', 'Cinematic Storytelling', 'Creating visuals that communicate emotion and ideas.'],
                  ['04', 'Color Grading', 'Adding mood and visual character to every frame.'],
                ].map(([number, title, description], i) => (
                  <div
                    key={number}
                    className={`about-enter about-service group relative overflow-hidden border-b pb-5 ${rule}`}
                    style={{ animationDelay: `${0.15 + i * 0.13}s` }}
                  >
                    {/* Red hover line */}
                    <span className="about-service-line absolute bottom-0 left-0 h-[2px] w-full bg-[#A80023]" />

                    <div className="mb-2 flex items-center justify-between gap-3">
                      <h3 className="font-display text-[clamp(18px,4.5vw,24px)] uppercase transition-all duration-500 group-hover:translate-x-2 group-hover:text-[#A80023]">
                        {title}
                      </h3>

                      <span className="shrink-0 font-display text-sm text-accent transition-all duration-500 group-hover:scale-125 group-hover:text-white">
                        {number}
                      </span>
                    </div>

                    <p className="max-w-xl text-[13px] leading-[1.7] text-copy transition-all duration-500 group-hover:translate-x-2 group-hover:text-white sm:text-sm">
                      {description}
                    </p>

                    {/* Decorative background number */}
                    <span className="pointer-events-none absolute -right-2 -top-7 font-display text-7xl text-white/[0.02] transition-all duration-500 group-hover:text-[#A80023]/10">
                      {number}
                    </span>
                  </div>
                ))}
              </div>

              {/* Personal introduction */}
              <div
                className="about-enter about-profile group relative flex min-w-0 flex-col justify-center overflow-hidden border border-transparent p-3 sm:p-5 lg:p-4"
                style={{ animationDelay: '0.35s' }}
              >
                {/* Background glow */}
                <div className="pointer-events-none absolute -right-20 top-1/4 size-56 rounded-full bg-[#A80023]/0 blur-[90px] transition-all duration-700 group-hover:bg-[#A80023]/15" />

                <p className="relative mb-4 text-[11px] uppercase tracking-wider text-accent transition-transform duration-500 group-hover:translate-x-2 sm:mb-5 sm:text-[12px]">
                  The person behind the lens
                </p>

                <h3 className="relative mb-5 font-display text-[clamp(28px,7vw,42px)] leading-[1.05] uppercase sm:mb-6">
                  <span className="inline-block transition-transform duration-500 group-hover:translate-x-2">
                    I'm Rohit
                  </span>
                  <br />
                  <span className="inline-block text-accent transition-all duration-500 group-hover:translate-x-3 group-hover:tracking-wider">
                    Panchal.
                  </span>
                </h3>

                <p className="relative mb-4 text-[13px] leading-[1.9] text-copy transition-colors duration-500 group-hover:text-white sm:mb-5 sm:text-sm">
                  I'm a cinematographer and video editor with a passion for visual
                  storytelling. I believe every frame has the power to tell a story,
                  capture an emotion and create a lasting impression.
                </p>

                <p className="relative mb-7 text-[13px] leading-[1.9] text-copy transition-colors duration-500 group-hover:text-white sm:mb-8 sm:text-sm">
                  From the first idea to the final edit, I enjoy exploring creative
                  perspectives and bringing visual concepts to life through
                  cinematic filmmaking.
                </p>

                <button
                  type="button"
                  className={`${button} relative flex min-h-12 w-full items-center justify-center transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(168,0,35,0.3)] sm:w-fit`}
                  onClick={() => openModal('about')}
                >
                  More about Rohit <span className="ml-2">→</span>
                </button>

                {/* Bottom accent */}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#A80023] transition-all duration-700 group-hover:w-full" />
              </div>
            </div>
          </div>
        </section>


        <section
          id="work"
          className="grid grid-cols-1 overflow-hidden md:grid-cols-[76.2%_23.8%]"
        >
          {/* Main content */}
          <div className={`px-5 sm:px-8 md:${pad} ${sectionSpace}`}>
            <div className="work-heading-enter">
              <Heading label="Creative" accent="services">
                Every frame has a story.<br className="hidden lg:block" />
                Every story deserves to be seen.
              </Heading>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 sm:grid-cols-[40%_1fr] md:mt-14 md:gap-[var(--gutter)]">

              {/* 3D camera image */}
              <div className="work-image-perspective pr-0 lg:pr-10" data-reveal>
                <div className="work-image-card group relative overflow-hidden bg-[#111]">
                  <img
                    src={`${import.meta.env.BASE_URL}services.jpg`}
                    alt="Rohit Panchal filming"
                    className="aspect-square w-full object-cover object-[center_5%] transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-110"
                  />

                  {/* Cinematic gradient overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-30" />

                  {/* Image caption */}
                  <div className="pointer-events-none absolute bottom-5 left-5 z-10 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="font-display text-lg uppercase text-white">
                      Behind the lens
                    </span>
                    <p className="text-xs text-white/70">Rohit Panchal</p>
                  </div>

                  {/* Animated border */}
                  <div className="pointer-events-none absolute inset-3 border border-white/0 transition-all duration-500 group-hover:inset-5 group-hover:border-[#A80023]/80" />
                </div>
              </div>

              {/* Creative information */}
              <div className="flex min-w-0 flex-col justify-between gap-7">
                <div>
                  <p className="mb-4 text-[11px] uppercase tracking-wider text-accent work-fade-in sm:text-[12px]">
                    My creative approach
                  </p>

                  <p className="max-w-[460px] text-[13px] leading-[1.8] text-copy work-fade-in work-delay-1 sm:text-sm">
                    I'm Rohit Panchal, a cinematographer and video editor driven by
                    the art of visual storytelling. I enjoy capturing meaningful
                    moments, experimenting with creative perspectives and
                    transforming raw footage into engaging cinematic experiences.
                  </p>

                  {/* Services */}
                  <div className="mt-6 grid gap-4">
                    {[
                      ['01', 'Cinematography', 'work-delay-1'],
                      ['02', 'Video Editing', 'work-delay-2'],
                      ['03', 'Cinematic Storytelling', 'work-delay-3'],
                    ].map(([number, title, delay]) => (
                      <div
                        key={number}
                        data-reveal
                        className={`work-service-row ${delay} group flex items-center justify-between gap-3 border-b pb-3 ${rule}`}
                      >
                        <span className="font-display text-[17px] uppercase transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent sm:text-lg">
                          {title}
                        </span>

                        <span className="shrink-0 text-sm text-accent transition-transform duration-300 group-hover:-translate-x-2">
                          {number}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action links */}
                <div className="flex flex-wrap gap-x-6 gap-y-4 pt-2 text-[12px] work-fade-in work-delay-3">
                  <a className={inlineLink} href="#showreel">
                    Explore my work <span aria-hidden="true">→</span>
                  </a>

                  <a className={`${inlineLink} text-copy`} href="#contact">
                    Let's create together <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right creative identity panel */}
          <div
            className={`work-side-panel relative flex flex-col justify-between gap-5 overflow-hidden border-t px-5 pb-8 pt-8 sm:px-8 md:${pad} md:border-l md:border-t-0 md:py-[var(--section)] ${rule}`}
          >
            <span
              aria-hidden="true"
              className="work-number pointer-events-none absolute right-4 top-2 font-display text-[clamp(76px,14.5vw,210px)] leading-none text-[#252525] md:static md:right-auto md:top-auto"
            >
              01
            </span>

            <div className="relative z-10 mt-10 md:mt-0">
              <p className="mb-3 text-[11px] uppercase tracking-wider text-accent sm:text-[12px]">
                Independent Creator
              </p>

              <h3 className="font-display text-[clamp(28px,6vw,36px)] leading-[1.02] uppercase transition-colors duration-300 hover:text-accent">
                Visual
                <br />
                Storyteller
              </h3>
            </div>

            <div className="work-side-glow pointer-events-none absolute -right-20 top-1/3 size-56 rounded-full bg-[#A80023]/10 blur-[90px]" />
          </div>
        </section>

        <section
          id="showreel"
          className={`px-5 sm:px-8 md:${pad} ${sectionSpace} showreel-section`}
        >
          {/* Section heading */}
          <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:mb-12 md:flex-row md:items-end showreel-heading">
            <div className="min-w-0">
              <Heading label="The visual diary" accent="Selected work">
                FRAMES THAT SPEAK.
                <br />
                STORIES THAT STAY.
              </Heading>

              <p className="mt-4 max-w-md text-[13px] leading-relaxed text-copy sm:text-sm">
                A collection of moments, perspectives and creative experiments
                captured through my lens.
              </p>
            </div>

            <a
              href="https://www.instagram.com/director_rawhit?hvrq=MTA2ZG9tZDlvbG5wMQ=="
              target="_blank"
              rel="noreferrer"
              className={`${inlineLink} shrink-0 text-sm`}
            >
              Follow my journey <span className="ml-2">↗</span>
            </a>
          </div>

          {/* All reel categories */}
          {[
            {
              sectionTitle: 'MUSIC VIDEOS',
              sectionSubtitle: 'Cinematic frames. Stories through music.',
              reels: [
                {
                  url: 'https://www.instagram.com/p/DV-copLEbzu/',
                  embed: 'https://www.instagram.com/p/DV-copLEbzu/embed/',
                  number: '01',
                  title: 'Visual Storytelling',
                  category: 'CINEMATIC FRAMES',
                },
                {
                  url: 'https://www.instagram.com/reel/DV0vBDsih5z/',
                  embed: 'https://www.instagram.com/reel/DV0vBDsih5z/embed/',
                  number: '02',
                  title: 'Creative Perspectives',
                  category: 'BEHIND THE LENS',
                },
                {
                  url: 'https://www.instagram.com/p/DTj8v-LEX-H/',
                  embed: 'https://www.instagram.com/p/DTj8v-LEX-H/embed/',
                  number: '03',
                  title: 'Moments in Motion',
                  category: 'VISUAL STORIES',
                },
              ],
            },
            {
              sectionTitle: 'REAL ESTATE',
              sectionSubtitle: 'Spaces, architecture and property storytelling.',
              reels: [
                {
                  url: 'https://www.instagram.com/reel/DgwFgKrzOJ1/',
                  embed: 'https://www.instagram.com/reel/DgwFgKrzOJ1/embed/',
                  number: '01',
                  title: 'Property Showcase',
                  category: 'PROPERTY FILMS',
                },
                {
                  url: 'https://www.instagram.com/reel/Dgq2zwzy1_n/',
                  embed: 'https://www.instagram.com/reel/Dgq2zwzy1_n/embed/',
                  number: '02',
                  title: 'Real Estate Stories',
                  category: 'REAL ESTATE',
                },
                {
                  url: 'https://www.instagram.com/reel/Dgun8wLz6VO/',
                  embed: 'https://www.instagram.com/reel/Dgun8wLz6VO/embed/',
                  number: '03',
                  title: 'Spaces in Focus',
                  category: 'PROPERTY VISUALS',
                },
              ],
            },
            {
              sectionTitle: 'COMMERCIAL',
              sectionSubtitle: 'Creative campaigns and brand storytelling.',
              reels: [
                {
                  url: 'https://www.instagram.com/reel/DgomXAQzmwf/',
                  embed: 'https://www.instagram.com/reel/DgomXAQzmwf/embed/',
                  number: '01',
                  title: 'Commercial Film',
                  category: 'BRAND FILMS',
                },
                {
                  url: 'https://www.instagram.com/reel/DgpcS-NTVNL/',
                  embed: 'https://www.instagram.com/reel/DgpcS-NTVNL/embed/',
                  number: '02',
                  title: 'Brand Storytelling',
                  category: 'COMMERCIAL',
                },
              ],
            },
          ].map((group) => (
            <div key={group.sectionTitle} className="mb-16 sm:mb-20 lg:mb-24">

              {/* Category heading */}
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6 sm:mb-10 sm:pb-7">
                <div className="min-w-0">
                  <p className="mb-2 text-[10px] tracking-[0.2em] text-accent">
                    SELECTED WORK
                  </p>

                  <h3 className="font-display text-[clamp(23px,5vw,30px)] uppercase text-white">
                    {group.sectionTitle}
                  </h3>

                  <p className="mt-2 text-[12px] leading-relaxed text-copy sm:text-sm">
                    {group.sectionSubtitle}
                  </p>
                </div>

                <span className="shrink-0 font-display text-sm text-accent">
                  {String(group.reels.length).padStart(2, '0')} REELS
                </span>
              </div>

              {/* Instagram reels grid */}
              <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
                {group.reels.map((reel, index) => (
                  <article
                    key={`${group.sectionTitle}-${reel.number}`}
                    data-reveal
                    style={{
                      '--reel-delay': `${index * 180}ms`,
                    } as React.CSSProperties}
                    className="reel-card group relative min-w-0"
                  >
                    {/* 3D Reel frame */}
                    <div className="reel-perspective">
                      <div
                        className={`reel-frame relative overflow-hidden border ${rule} bg-[#080808]`}
                      >
                        {/* Top label */}
                        <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between border-b border-white/10 bg-black/75 px-3 py-3 backdrop-blur-sm sm:px-4">
                          <span className="text-[9px] tracking-[0.15em] text-white/70 sm:text-[10px] sm:tracking-[0.2em]">
                            {reel.category}
                          </span>

                          <span className="reel-number font-display text-sm text-accent">
                            / {reel.number}
                          </span>
                        </div>

                        {/* Instagram embed */}
                        <iframe
                          src={reel.embed}
                          title={`Rohit Panchal - ${reel.title}`}
                          className="reel-iframe aspect-[9/16] w-full border-0"
                          loading="lazy"
                          allowFullScreen
                          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                        />

                        {/* Decorative red edge */}
                        <div className="pointer-events-none absolute inset-0 border border-transparent transition-all duration-500 group-hover:border-[#A80023]/70" />

                        {/* Bottom gradient */}
                        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/80 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                      </div>
                    </div>

                    {/* Reel information */}
                    <div className="reel-info flex items-center justify-between gap-3 border-b border-white/10 py-5 sm:py-6">
                      <div className="min-w-0">
                        <p className="mb-2 text-[10px] tracking-[0.18em] text-accent">
                          REEL {reel.number}
                        </p>

                        <h3 className="font-display text-base uppercase leading-tight text-white transition-colors duration-300 group-hover:text-accent sm:text-lg">
                          {reel.title}
                        </h3>
                      </div>

                      <a
                        href={reel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Watch ${reel.title} on Instagram`}
                        className="reel-link flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white"
                      >
                        ↗
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}

          {/* Bottom note */}
          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:gap-4 showreel-footer">
            <p className="text-[9px] tracking-[0.15em] text-copy sm:text-[10px] sm:tracking-[0.18em]">
              ROHIT PANCHAL — VISUAL STORYTELLER
            </p>

            <span className="text-xs text-accent">
              08 SELECTED REELS
            </span>
          </div>
        </section>

        <section
          id="cases"
          className={`relative overflow-hidden border-b border-white/10 bg-[linear-gradient(to_right,transparent_18.7%,#232323_18.75%,transparent_18.8%,transparent_81.2%,#232323_81.25%,transparent_81.3%)] px-5 sm:px-8 md:px-[var(--gutter)] ${sectionSpace} cases-section ${rule}`}
        >
          {/* Heading */}
          <div className="cases-heading">
            <Heading label="Selected" accent="projects" centered>
              REAL STORIES.
              <br className="hidden sm:block" />
              REAL WORK. MY CREATIVE VISION.
            </Heading>

            <p className="mx-auto mt-4 max-w-lg text-center text-[13px] leading-relaxed text-copy sm:text-sm">
              A selection of projects across weddings, podcasts, music videos
              and real estate — each with its own story to tell.
            </p>
          </div>

          {/* Projects */}
          <div className="mt-9 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6">
            {[
              {
                number: '01',
                category: 'WEDDING FILMS',
                title: 'Moments That Last Forever.',
                description:
                  'Capturing the emotions, celebrations and unforgettable moments of a wedding.',
                type: 'Wedding Cinematography',
                url: 'https://drive.google.com/file/d/1fZgLmz1PrIesxwEWYAZEsX0KdSzECxta/view',
              },
              {
                number: '02',
                category: 'PODCASTS',
                title: 'Conversations Worth Watching.',
                description:
                  'Visual storytelling through conversations, interviews and podcast productions.',
                type: 'Podcast Production',
                url: 'https://www.youtube.com/playlist?list=PLC5a920tZVner23i4vkJus7vl4TJp5vLE',
              },
              {
                number: '03',
                category: 'MUSIC VIDEOS',
                title: 'Visuals With a Rhythm.',
                description:
                  'Bringing music and creative ideas together through engaging visual experiences.',
                type: 'Music Video Production',
                url: 'https://www.youtube.com/playlist?list=PLC5a920tZVneUsivkPp69QdniOok3fhQT',
              },
              {
                number: '04',
                category: 'REAL ESTATE',
                title: 'Spaces Through a New Lens.',
                description:
                  'Presenting properties and spaces through cinematic visuals.',
                type: 'Real Estate Cinematography',
                url: 'https://drive.google.com/file/d/167y1xel3CngWSF459gVoZ3GD9vvQc9Bi/view',
              },
            ].map((project, index) => (
              <div
                key={project.number}
                className="cases-perspective min-w-0"
                style={{ '--card-index': index } as React.CSSProperties}
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`cases-card group relative flex min-h-[310px] flex-col justify-between overflow-hidden border ${rule} bg-[#090909] p-5 transition-all duration-500 sm:min-h-[340px] sm:p-8`}
                >
                  {/* Red light effect */}
                  <div className="cases-card-glow pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#A80023]/20 blur-[100px]" />

                  {/* Large background number */}
                  <span className="cases-bg-number pointer-events-none absolute -right-2 -top-5 font-display text-[110px] leading-none text-white/[0.035] sm:-right-3 sm:-top-8 sm:text-[190px]">
                    {project.number}
                  </span>

                  {/* Top information */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="text-[10px] tracking-[0.16em] text-accent sm:text-[11px] sm:tracking-[0.2em]">
                      {project.category}
                    </span>

                    <span className="cases-arrow flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 group-hover:border-accent group-hover:bg-accent sm:size-10">
                      ↗
                    </span>
                  </div>

                  {/* Project details */}
                  <div className="relative z-10 mt-10 sm:mt-12">
                    <p className="mb-3 text-[9px] uppercase tracking-widest text-copy sm:text-[10px]">
                      PROJECT / {project.number}
                    </p>

                    <h3 className="cases-title max-w-[390px] font-display text-[clamp(25px,5vw,42px)] uppercase leading-[1.05]">
                      {project.title}
                    </h3>

                    <p className="mt-3 max-w-[360px] text-[13px] leading-relaxed text-copy sm:mt-4 sm:text-sm">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom information */}
                  <div className={`relative z-10 mt-7 flex flex-wrap items-center justify-between gap-3 border-t pt-4 sm:mt-8 ${rule}`}>
                    <span className="text-[9px] uppercase tracking-wider text-copy sm:text-[10px]">
                      {project.type}
                    </span>

                    <span className="cases-explore whitespace-nowrap text-[10px] text-white sm:text-[11px]">
                      Explore project →
                    </span>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Footer text */}
          <div className="cases-footer mt-8 text-center sm:mt-10">
            <p className="text-[9px] leading-relaxed tracking-[0.13em] text-copy sm:text-[11px] sm:tracking-[0.18em]">
              EVERY PROJECT HAS A STORY. HERE ARE A FEW OF MINE.
            </p>
          </div>
        </section>

        <section
          id="process"
          className={`px-5 sm:px-8 md:${pad} ${sectionSpace} border-y ${rule} bg-[linear-gradient(to_right,transparent_49.9%,#232323_50%,transparent_50.1%)]`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* LEFT SIDE */}
            <div
              className={`flex min-w-0 flex-col justify-between border-b pb-8 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-12 ${rule}`}
            >
              <div>
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-wider sm:text-xs">
                  WORKING <span className="text-accent">PROCESS</span>
                </p>

                <h2 className="max-w-xl font-display text-[clamp(29px,6vw,48px)] uppercase leading-[1.02]">
                  FROM THE FIRST IDEA
                  <br />
                  TO THE FINAL FRAME.
                </h2>

                <p className="mt-5 max-w-md text-[13px] leading-[1.8] text-copy sm:text-sm">
                  Every great visual begins with an idea. I bring that idea to life
                  through thoughtful planning, cinematic filming and detailed editing.
                </p>
              </div>

              {/* Rotating camera illustration */}
              <div className="relative mx-auto mt-8 flex aspect-square w-full max-w-[300px] items-center justify-center overflow-hidden sm:mt-12 sm:max-w-[390px]">
                <div className="absolute inset-[8%] rounded-full border border-white/10" />
                <div className="absolute inset-[17%] rounded-full border border-white/10" />
                <div className="absolute inset-[25%] rounded-full border border-accent/20" />

                <div className="absolute inset-0 animate-[spin_22s_linear_infinite]">
                  <div className="absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_15px_#A80023]" />
                </div>

                <img
                  src={`${import.meta.env.BASE_URL}camera.webp`}
                  alt="Camera illustration"
                  className="relative z-10 w-[85%] object-contain animate-[spin_35s_linear_infinite] sm:w-full"
                />
              </div>

              {/* Bottom information */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-[9px] tracking-[0.15em] text-copy sm:mt-8 sm:text-[10px] sm:tracking-[0.2em]">
                <span>IDEA TO EXECUTION</span>
                <span className="text-accent">
                  ROHIT PANCHAL / FILMMAKER
                </span>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex min-w-0 flex-col justify-center gap-0 pt-8 lg:pl-12 lg:pt-0">
              {[
                {
                  number: '01',
                  title: 'UNDERSTANDING THE STORY',
                  description:
                    'Every project starts with understanding the vision, mood and purpose. I discuss the concept, audience and moments that matter most.',
                  tag: 'CONCEPT & DISCOVERY',
                },
                {
                  number: '02',
                  title: 'PLANNING THE SHOOT',
                  description:
                    'From locations and shot ideas to schedules and creative direction, I prepare every detail before the camera starts rolling.',
                  tag: 'PRE-PRODUCTION',
                },
                {
                  number: '03',
                  title: 'CAPTURING THE MOMENT',
                  description:
                    'Using thoughtful framing, camera movement and lighting, I capture authentic moments and turn ideas into cinematic visuals.',
                  tag: 'PRODUCTION',
                },
                {
                  number: '04',
                  title: 'EDITING THE FINAL STORY',
                  description:
                    'The footage comes together through editing, colour grading, sound and finishing touches to create a polished visual experience.',
                  tag: 'POST-PRODUCTION',
                },
              ].map((step, index) => (
                <div
                  key={step.number}
                  data-reveal
                  className={`group border-b py-6 ${rule} transition-colors duration-300 hover:border-accent sm:py-9`}
                >
                  {/* Step number and progress */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[9px] tracking-[0.15em] text-accent sm:text-[11px] sm:tracking-[0.2em]">
                      {step.number} / {step.tag}
                    </span>

                    <span className="flex shrink-0 gap-1">
                      {[0, 1, 2, 3].map((dot) => (
                        <span
                          key={dot}
                          className={`size-[6px] transition-colors ${dot <= index
                            ? 'bg-accent'
                            : 'bg-white/15'
                            }`}
                        />
                      ))}
                    </span>
                  </div>

                  {/* Step title */}
                  <h3 className="font-display text-[clamp(20px,4.5vw,30px)] uppercase leading-tight transition-colors duration-300 group-hover:text-accent">
                    {step.title}
                  </h3>

                  {/* Step description */}
                  <p className="mt-3 max-w-xl text-[13px] leading-[1.8] text-copy sm:text-sm">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>


        <section id="reviews" className={`border-b ${rule}`}>
          {/* Section heading */}
          <div
            className={`px-5 sm:px-8 md:px-[var(--gutter)] border-b pt-[var(--section)] pb-[clamp(44px,4.5vw,68px)] ${rule}`}
          >
            <Heading label="Behind" accent="the lens" centered>
              EVERY FRAME HAS A STORY.
              <br className="hidden sm:block" />
              EVERY STORY HAS A PURPOSE.
            </Heading>

            <p className="mx-auto mt-5 max-w-xl text-center text-[13px] leading-[1.8] text-copy sm:text-sm">
              I believe great filmmaking is more than capturing visuals.
              It's about understanding emotions, finding the right perspective
              and creating something worth remembering.
            </p>
          </div>

          {/* Creative principles */}
          <div
            className={`mx-auto max-w-[1050px] px-5 sm:px-8 md:px-[var(--gutter)] py-[clamp(40px,5vw,70px)]`}
          >
            <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
              {[
                {
                  number: '01',
                  title: 'SEE DIFFERENTLY.',
                  description:
                    'Every project has a unique perspective. I look beyond the obvious to find the moments and details that make a story special.',
                },
                {
                  number: '02',
                  title: 'CAPTURE EMOTION.',
                  description:
                    'From wedding celebrations to real conversations, I focus on genuine moments that connect with people.',
                },
                {
                  number: '03',
                  title: 'CREATE WITH PURPOSE.',
                  description:
                    'Every frame, transition and sound has a role. My goal is to turn raw footage into a meaningful visual experience.',
                },
              ].map((item) => (
                <div
                  key={item.number}
                  data-reveal
                  className={`min-w-0 border-t pt-5 sm:pt-6 ${rule}`}
                >
                  <span className="font-display text-4xl text-accent sm:text-5xl">
                    {item.number}
                  </span>

                  <h3 className="mt-5 font-display text-xl uppercase leading-tight sm:mt-7 sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[13px] leading-[1.8] text-copy sm:mt-4 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className={`grid grid-cols-1 border-b ${rule} md:grid-cols-2`}
        >
          {/* Left: Contact details */}
          <div
            className={`min-w-0 px-5 pt-[var(--section)] pb-10 sm:px-8 md:border-r md:px-[var(--gutter)] md:pb-[var(--section)] ${rule}`}
          >
            <Heading label="Let's" accent="connect">
              Have a story<br />worth telling?
            </Heading>

            <p className="mt-5 max-w-md text-[13px] leading-relaxed text-copy sm:text-sm">
              Whether it's a wedding, music video, podcast or a creative project,
              let's bring your vision to life through cinematic storytelling.
            </p>

            <address
              data-reveal
              className="mt-8 grid justify-items-start font-display text-[clamp(17px,1.45vw,22px)] leading-tight not-italic sm:mt-10"
            >
              <a
                className="flex min-h-11 max-w-full items-center break-all text-accent hover:underline"
                href={`tel:${phone}`}
              >
                {phoneDisplay}
              </a>

              <a
                className="flex min-h-11 max-w-full items-center break-all text-copy hover:text-white"
                href={`mailto:${email}`}
              >
                {email}
              </a>

              <p className="mt-4 text-[13px] leading-relaxed text-copy sm:text-sm">
                Based in Gurgaon, India.
                <br />
                Available for projects across India.
              </p>
            </address>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-[13px] sm:mt-8 sm:text-sm">
              <a
                href="https://www.instagram.com/director_rawhit?hvrq=MTA2ZG9tZDlvbG5wMQ=="
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-accent"
              >
                Director Instagram ↗
              </a>

              <a
                href="https://www.instagram.com/rawtoreel1?bqrl=emZ5MWRpcXlwcWZo"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-accent"
              >
                Raw to Reel ↗
              </a>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className={`min-w-0 px-5 py-10 sm:px-8 md:px-[var(--gutter)] md:py-[var(--section)]`}>
            <MailForm />
          </div>
        </section>

        <section
          id="faq"
          className={`mx-auto w-full max-w-[990px] border-x ${rule} ${sectionSpace} px-5 sm:px-8 md:w-[81.25%] md:px-[6.25%]`}
        >
          <Heading label="Good to" accent="know" centered>
            QUESTIONS BEFORE
            <br className="hidden sm:block" />
            WE GET STARTED?
          </Heading>

          <p className="mx-auto mt-5 max-w-lg text-center text-[13px] leading-relaxed text-copy sm:text-sm">
            A few things you might want to know before starting a project
            together.
          </p>

          <div className="mt-9 space-y-4 sm:mt-10 md:mt-16">
            {questions.map(([question, ...answer], i) => (
              <div key={question} data-reveal>
                <h3>
                  <button
                    id={`question-${i}`}
                    type="button"
                    aria-expanded={faq === i}
                    aria-controls={`answer-${i}`}
                    onClick={() => setFaq(faq === i ? null : i)}
                    className={`flex w-full flex-col gap-3.5 border border-dashed p-4 text-left font-display text-[clamp(17px,1.45vw,22px)] leading-tight transition-colors hover:border-accent sm:p-5 md:w-3/5 ${faq === i ? 'border-[#999]' : 'border-rule'
                      }`}
                  >
                    <div className="flex w-full items-center justify-between gap-3 sm:gap-4">
                      <Pixels count={5} filled={i + 1} />

                      <span className="min-w-0 flex-1">
                        {question}
                      </span>

                      <span className="ml-auto shrink-0 text-accent">
                        {faq === i ? '−' : '+'}
                      </span>
                    </div>
                  </button>
                </h3>

                <div
                  id={`answer-${i}`}
                  role="region"
                  aria-labelledby={`question-${i}`}
                  inert={faq !== i}
                  className={`grid transition-[grid-template-rows,opacity] duration-400 md:ml-auto md:w-3/5 ${faq === i
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                    }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`mt-3 space-y-2 border p-4 text-[13px] leading-[1.7] text-copy sm:mt-4 sm:p-5 sm:text-sm ${rule}`}
                    >
                      {answer.map((text) => (
                        <p key={text}>{text}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>


      <footer
        className={`grid w-full max-w-full min-w-0 grid-cols-1 overflow-x-clip border-t bg-black md:grid-cols-[minmax(0,1fr)_clamp(120px,12.5%,180px)] ${rule}`}
      >
        <div className="w-full min-w-0">
          {/* Footer heading */}
          <div
            className={`min-w-0 border-b px-5 pt-[var(--section)] pb-10 sm:px-8 sm:pb-14 md:px-[var(--gutter)] ${rule}`}
          >
            <Heading label="Rohit Panchal" accent="visual storyteller">
              LET'S MAKE
              <br />
              SOMETHING MEMORABLE.
            </Heading>
          </div>

          {/* Contact details */}
          <div
            data-reveal
            className={`grid min-w-0 gap-3 border-b px-5 py-9 font-display text-[clamp(23px,5vw,72px)] leading-none sm:px-8 sm:py-10 md:px-[var(--gutter)] md:py-14 ${rule}`}
          >
            <a
              className="w-fit max-w-full wrap-anywhere text-[#838383] transition-colors hover:text-white"
              href={`mailto:${email}`}
            >
              {email}
            </a>

            <a
              className="w-fit max-w-full wrap-anywhere text-accent transition-colors hover:text-white"
              href={`tel:${phone}`}
            >
              {phoneDisplay}
            </a>

            <span className="mt-2 font-sans text-xs text-copy sm:mt-3 sm:text-sm">
              Gurgaon, Haryana, India
            </span>
          </div>

          {/* Social links */}
          <ul
            className={`grid min-w-0 grid-cols-1 gap-x-3 gap-y-2 border-b px-5 py-6 sm:grid-cols-3 sm:px-8 sm:py-8 md:px-[var(--gutter)] md:py-12 ${rule}`}
          >
            {[
              [
                'Instagram',
                '◎',
                'https://www.instagram.com/director_rawhit?hvrq=MTA2ZG9tZDlvbG5wMQ==',
              ],
              [
                'Raw to Reel',
                '▶',
                'https://www.instagram.com/rawtoreel1?bqrl=emZ5MWRpcXlwcWZo',
              ],
              ['LinkedIn', 'in', 'https://www.linkedin.com/feed/'],
            ].map(([name, icon, url]) => (
              <li key={name} className="min-w-0">
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${name}`}
                  className="flex min-h-11 w-fit max-w-full items-center gap-3 font-display text-[clamp(18px,2.6vw,38px)] leading-none transition-colors hover:text-accent"
                >
                  <span className="grid size-[.9em] shrink-0 place-items-center rounded-[3px] bg-white font-sans text-black">
                    <span className="text-[.65em] font-black normal-case">
                      {icon}
                    </span>
                  </span>

                  <span className="min-w-0">{name}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Copyright and navigation */}
          <div className="px-5 py-7 sm:px-8 sm:py-8 md:px-[var(--gutter)]">
            <div className="flex flex-col items-start gap-3 text-[9px] tracking-[0.12em] text-copy sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:text-[10px] sm:tracking-[0.15em]">
              <span>© {new Date().getFullYear()} ROHIT PANCHAL</span>

              <span className="uppercase">
                INDEPENDENT FILMMAKER & CINEMATOGRAPHER
              </span>

              <a
                href="#home"
                className="min-h-11 flex items-center transition-colors hover:text-accent"
              >
                BACK TO TOP ↑
              </a>
            </div>
          </div>
        </div>

        {/* Brand panel */}
        <div
          className={`flex min-w-0 items-center justify-center border-t px-5 py-8 sm:py-10 md:items-end md:border-l md:border-t-0 md:px-4 md:pb-9 ${rule}`}
        >
          <a
            href="#home"
            aria-label="Rohit Panchal, back to top"
            className="inline-flex min-h-11 items-center justify-center"
          >
            <Brand />
          </a>
        </div>
      </footer>

    </div>

    <dialog ref={dialog} onClose={closeModal} aria-labelledby="modal-title" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }} className={`m-auto max-h-[92svh] w-[min(92vw,850px)] overflow-auto border ${rule} bg-panel text-white backdrop:bg-black/85`}>
      {modal && <div className="p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 id="modal-title" className="font-display text-2xl">{modal === 'about' ? 'About us' : modal === 'reel' ? 'Showreel preview' : 'Selected works'}</h2>
          <button type="button" aria-label="Close dialog" className="grid size-11 shrink-0 place-items-center border border-rule text-2xl hover:text-accent" onClick={() => dialog.current?.close()}>×</button>
        </div>
        {modal === 'about' ? <div className="grid gap-5 pb-2 text-sm leading-relaxed text-copy"><p>{bio}</p><p>{steps[0][1]}</p><a onClick={() => dialog.current?.close()} className={`${button} w-fit`} href="#journey">Working process</a></div>
          : <div>
            {modal === 'reel' && <p className="mb-3 text-sm normal-case text-copy">A sequence of stills from the reference.</p>}
            <Photo key={film} file={films[film][0]} alt={films[film][2]} eager className="mx-auto max-h-[56svh] w-full animate-intro object-contain" />
            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="text-sm" aria-live={playing ? 'off' : 'polite'}>{films[film][1]}</p><Pixels filled={film + 1} />
            </div>
            <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm">
              <button type="button" className="min-h-11 px-2 hover:text-accent" onClick={() => moveFilm(-1)}>← Prev</button>
              {modal === 'reel' && <button type="button" className="min-h-11 px-2 hover:text-accent" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>}
              <button type="button" className="min-h-11 px-2 hover:text-accent" onClick={() => moveFilm(1)}>Next →</button>
            </div>
          </div>}
      </div>}
    </dialog>
  </div>
}
