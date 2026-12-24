import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, MoveHorizontalIcon } from 'lucide-react'
import { useEffect, useId, useLayoutEffect, useState, type CSSProperties } from 'react'

import { IconButton } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Carousel, CarouselContent, CarouselItem, useCarousel } from '@/components/ui/carousel'
import { SectionHeading } from '@/components/ui/section-heading'

import illustrations from './assets/situations.jpg'
import { practiceAreas, situations } from './landing-content'
import surfaces from './section-surfaces.module.css'
import styles from './situation-deck.module.css'

const copy = {
  ru: {
    title: 'С какими ситуациями',
    accent: 'мы работаем',
    swipe: 'Смахните влево или вправо',
    previous: 'Предыдущая ситуация',
    next: 'Следующая ситуация',
    carousel: 'Карусель',
    slide: 'Ситуация',
    of: 'из',
  },
  en: {
    title: 'Situations we',
    accent: 'help with',
    swipe: 'Swipe left or right',
    previous: 'Previous situation',
    next: 'Next situation',
    carousel: 'Carousel',
    slide: 'Situation',
    of: 'of',
  },
}

type DeckProps = {
  id?: string
  lang: keyof typeof copy
  initialIndex?: 0 | 1 | 2
  selectedIndex?: number
  reducedMotion?: boolean
  practiceId?: string
  onAreaSelect?: (id: string) => void
  onSituationChange?: (index: number) => void
}

const slideSurfaces = ['paper', 'clay', 'sage'] as const

function SwipeHint({ lang }: Pick<DeckProps, 'lang'>) {
  const { api } = useCarousel()
  const [swiped, setSwiped] = useState(false)

  useEffect(() => {
    if (!api || swiped) return
    const track = api.containerNode()
    let from = api.selectedScrollSnap()
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.48) return
      track.setAttribute('data-nudge', '')
      observer?.disconnect()
    }, { threshold: 0.48 })
    observer?.observe(track)

    const stopNudge = () => {
      observer?.disconnect()
      track.removeAttribute('data-nudge')
    }
    const start = () => {
      stopNudge()
      from = api.selectedScrollSnap()
    }
    // Only a drag that changes cards dismisses the hint. Taps and vertical scrolling keep it.
    const finish = () => {
      if (api.selectedScrollSnap() !== from) setSwiped(true)
    }
    api.on('pointerDown', start).on('pointerUp', finish).on('select', stopNudge)
    return () => {
      stopNudge()
      api.off('pointerDown', start).off('pointerUp', finish).off('select', stopNudge)
    }
  }, [api, swiped])

  return (
    <p className={styles.swipeHint} aria-hidden={swiped}>
      <MoveHorizontalIcon aria-hidden="true" size={23} strokeWidth={1.45} className="text-primary" />
      {copy[lang].swipe}
    </p>
  )
}

function DeckSlides({ lang, initialIndex = 0, selectedIndex, practiceId, onAreaSelect, onSituationChange, reducedMotion }: DeckProps) {
  const labels = copy[lang]
  const items = situations[lang]
  const { api, scrollNext, scrollPrev } = useCarousel()
  const [selected, setSelected] = useState<number>(initialIndex)
  const position = (index: number) => `${index + 1} ${labels.of} ${items.length}`

  // Subscribe and restore the initial selection before Carousel replays early input.
  useLayoutEffect(() => {
    if (!api) return
    const track = api.containerNode()
    const syncSlide = () => {
      const next = api.selectedScrollSnap()
      if (track.contains(document.activeElement)) {
        api.slideNodes()[next].querySelector('a')?.focus({ preventScroll: true })
      }
      setSelected(next)
      return next
    }
    // A resize or the end of a previous animation must not replace a practice-only topic.
    const select = () => {
      const next = syncSlide()
      onSituationChange?.(next)
    }
    // A complete loop is one revolution. Update only the track during a drag.
    const paint = () => track.style.setProperty('--turn', String(api.scrollProgress() * items.length))
    // Use the exact index at rest to avoid tilting text on fractional card widths.
    const settle = () => {
      track.style.removeProperty('--turn')
      syncSlide()
    }
    // Embla applies momentum after a drag even with duration 0. On touch screens
    // the outgoing card can intercept a quick tap while the deck is settling.
    const finishDrag = () => {
      if (!reducedMotion && !matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return
      api.scrollTo(api.selectedScrollSnap(), true)
      settle()
    }
    api.on('scroll', paint).on('settle', settle).on('reInit', settle).on('select', select).on('pointerUp', finishDrag)
    return () => {
      api.off('scroll', paint).off('settle', settle).off('reInit', settle).off('select', select).off('pointerUp', finishDrag)
    }
  }, [api, items.length, onSituationChange, reducedMotion])

  useLayoutEffect(() => {
    if (api && selectedIndex !== undefined && selectedIndex !== api.selectedScrollSnap()) {
      api.scrollTo(selectedIndex, true)
    }
  }, [api, selectedIndex])

  useEffect(() => {
    if (!api) return
    const viewport = api.rootNode()
    let lastWheel = 0
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || !event.cancelable) return
      const vertical = Math.abs(event.deltaY) > Math.abs(event.deltaX)
      const delta = vertical ? event.deltaY : event.deltaX
      if (!delta) return
      // Leave page scrolling available beyond either end of the deck.
      const edge = delta > 0 ? items.length - 1 : 0
      if (vertical && (api.selectedScrollSnap() === edge || !matchMedia('(hover: hover)').matches)) return
      event.preventDefault()
      const limited = event.timeStamp - lastWheel < 180
      // Only horizontal swipes need a pause between gestures.
      if (!limited || !vertical) lastWheel = event.timeStamp
      if (limited) return
      if (delta > 0) api.scrollNext()
      else api.scrollPrev()
    }
    viewport.addEventListener('wheel', onWheel, { passive: false })
    return () => viewport.removeEventListener('wheel', onWheel)
  }, [api, items.length])

  return (
    <>
      <CarouselContent
        className={styles.track}
        style={{ '--selected': selected } as CSSProperties}
      >
        {items.map(({ title, question, response, area }, index) => (
          <CarouselItem
            key={index}
            aria-hidden={index !== selected}
            aria-label={position(index)}
            aria-roledescription={labels.slide}
            className={styles.slide}
            style={{ '--index': index } as CSSProperties}
            onClick={() => api?.scrollTo(index)}
          >
            <Card variant={slideSurfaces[index]} className={styles.sheet} data-previewing={index !== selected}>
              <div className={styles.art}>
                <img src={illustrations} alt="" width={1086} height={1448} draggable={false} />
              </div>
              <CardContent variant="editorial" className={styles.copy} data-previewing={index !== selected}>
                <h3 className="font-editorial text-[length:var(--heading-editorial-card)] leading-tight tracking-tight">
                  {title}
                </h3>
                <p className="text-(--paper-ink-muted)">{question}</p>
                <p className="mb-1 font-medium">{response}</p>
                {practiceId && (
                  <a
                    href={`#${practiceId}-${area}`}
                    tabIndex={selected === index ? 0 : -1}
                    onClick={() => onAreaSelect?.(area)}
                    className="mt-auto flex min-h-(--control-height) items-center justify-between gap-2 border-t border-(--paper-rule) font-medium text-(--copper-ink) hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--pine)"
                  >
                    {practiceAreas[lang].find(item => item.id === area)?.title}
                    <ArrowUpRightIcon aria-hidden="true" className="size-4.5 shrink-0" />
                  </a>
                )}
              </CardContent>
              <span aria-hidden="true" className={styles.preview}>{title}</span>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="flex items-center justify-center gap-6">
        <IconButton type="button" label={labels.previous} onClick={scrollPrev} variant="framed">
          <ArrowLeftIcon className="size-5" aria-hidden="true" />
        </IconButton>
        <span aria-hidden="true" className="flex items-center gap-3 text-base tabular-nums">
          <span className="font-medium text-primary">{String(selected + 1).padStart(2, '0')}</span>
          <span className="h-px w-7 bg-foreground/60" />
          {String(items.length).padStart(2, '0')}
        </span>
        <span className="sr-only" role="status" aria-atomic="true">
          {position(selected)}. {items[selected].title}. {items[selected].question} {items[selected].response}
        </span>
        <IconButton type="button" label={labels.next} onClick={scrollNext} variant="framed">
          <ArrowRightIcon className="size-5" aria-hidden="true" />
        </IconButton>
      </div>
    </>
  )
}

export function SituationDeck({ id, lang, initialIndex = 0, reducedMotion = false, ...interaction }: DeckProps) {
  const headingId = useId()
  const labels = copy[lang]

  return (
    <Carousel
      key={initialIndex}
      layout="projected"
      id={id}
      lang={lang}
      aria-labelledby={headingId}
      aria-roledescription={labels.carousel}
      className={`landing-paper isolate ${surfaces.pine} ${surfaces.fromPaper} ${styles.scene}`}
      data-reduced-motion={reducedMotion}
      opts={{
        loop: true,
        startIndex: initialIndex,
        duration: reducedMotion ? 0 : 30,
        breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
      }}
    >
      <SectionHeading
        align="center"
        titleId={headingId}
        variant="editorial"
        size="panel"
        className="px-3"
        title={labels.title}
        accent={labels.accent}
      />
      <SwipeHint lang={lang} />
      <DeckSlides lang={lang} initialIndex={initialIndex} reducedMotion={reducedMotion} {...interaction} />
    </Carousel>
  )
}
