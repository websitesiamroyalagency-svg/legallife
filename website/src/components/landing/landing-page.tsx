import { useCallback, useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

import { AboutSection } from './about-section'
import { officeNumbers } from './contact-links'
import { ContactPanel } from './contact-panel'
import { DealGuides } from './deal-guides'
import { FeedbackSection } from './feedback-section'
import { aboutCopy, feedbackCopy, heroCopy, messageTopics, practiceAreas, prefixLinks, processSteps, situations } from './landing-content'
import { LandingHero } from './landing-hero'
import { LanguageSwitcher } from './language-switcher'
import { MobileContactBar } from './mobile-contact-bar'
import { PracticeAreas } from './practice-areas'
import { ProcessSteps } from './process-steps'
import { SiteFooter } from './site-footer'
import { referringPractice } from './site-links'
import { SiteNavigation } from './site-navigation'
import { SituationDeck } from './situation-deck'

type LandingPageProps = {
  lang: keyof typeof heroCopy
  onLanguageChange: (lang: keyof typeof heroCopy) => void
  feedback?: ReactNode
  idPrefix?: string
}

function followTarget(target: HTMLElement) {
  // In client-only previews the element can mount after native fragment navigation.
  if (!target.matches(':target')) {
    target.focus()
    return
  }
  target.focus({ preventScroll: true })
  target.scrollIntoView()
}

export function LandingPage({ lang, onLanguageChange, feedback, idPrefix = '' }: LandingPageProps) {
  const [opened, setOpened] = useState<string[]>(['disputes'])
  const [topic, setTopic] = useState<number>()
  const practiceId = `${idPrefix}practice`
  const pendingTarget = useRef<HTMLElement | null>(null)

  const hero = heroCopy[lang]
  const actions = prefixLinks(hero.actions, idPrefix)
  const items = [
    ...actions.slice(1),
    { href: `#${idPrefix}about` as const, label: aboutCopy[lang].title },
    ...(feedback ? [{ href: `#${idPrefix}feedback` as const, label: feedbackCopy[lang].title }] : []),
    actions[0],
  ]

  const selectSituation = useCallback((index: number) => {
    setTopic(index)
    setOpened([situations[lang][index].area])
  }, [lang])

  function selectPractice(values: string[]) {
    setOpened(values)
    const index = messageTopics(lang).findIndex(item => item.area === values[0])
    if (index >= 0) setTopic(index)
  }

  // Apply fragments only on navigation so later manual choices survive language changes.
  const followFragment = useEffectEvent((hash: string, referrer?: string) => {
    if (hash === '#services' || hash === '#inquiry') {
      hash = hash === '#services' ? '#practice' : '#contact'
      window.history.replaceState(window.history.state, '', hash)
    }
    const target = document.getElementById(hash.slice(1))
    if (!target) return
    if (referrer && hash === '#contact') {
      const previous = referringPractice(referrer, window.location.origin)
      if (previous) {
        pendingTarget.current = target
        selectPractice([previous])
        return
      }
    }
    const area = practiceAreas[lang].find(({ id }) => hash === `#${practiceId}-${id}`)
    if (!area) {
      if (items.some(item => item.href === hash) || ['top', 'main-content', 'insights'].some(id => hash === `#${idPrefix}${id}`)) {
        followTarget(target)
      }
      return
    }
    pendingTarget.current = target
    selectPractice([area.id])
  })
  useEffect(() => {
    const follow = (event?: HashChangeEvent) => followFragment(window.location.hash, event ? undefined : document.referrer)
    follow()
    window.addEventListener('hashchange', follow)
    return () => window.removeEventListener('hashchange', follow)
  }, [practiceId])

  useLayoutEffect(() => {
    const target = pendingTarget.current
    if (!target) return
    pendingTarget.current = null
    // Native smooth scrolling may still be heading for the pre-collapse position.
    followTarget(target)
  }, [opened])

  return (
    <div lang={lang} className="landing-paper @container mx-auto max-w-6xl bg-background text-foreground">
      <header id={`${idPrefix}top`} tabIndex={-1}>
        <SiteNavigation
          lang={lang}
          items={items}
          languageSwitcher={<LanguageSwitcher inline value={lang} onValueChange={onLanguageChange} />}
        />
      </header>
      <main id={`${idPrefix}main-content`} tabIndex={-1}>
        <LandingHero {...hero} actions={actions} backdrop="scales" />
        <SituationDeck
          id={`${idPrefix}situations`}
          lang={lang}
          initialIndex={1}
          selectedIndex={topic !== undefined && topic < situations[lang].length ? topic : undefined}
          practiceId={practiceId}
          onSituationChange={selectSituation}
          onAreaSelect={area => selectPractice([area])}
        />
        <PracticeAreas
          id={practiceId}
          lang={lang}
          areas={practiceAreas[lang]}
          opened={opened}
          onOpenChange={selectPractice}
        />
        <ProcessSteps id={`${idPrefix}process`} lang={lang} steps={processSteps[lang]} topic={topic} />
        <DealGuides id={`${idPrefix}insights`} lang={lang} />
        <AboutSection id={`${idPrefix}about`} lang={lang} joined={!feedback} />
        <FeedbackSection id={`${idPrefix}feedback`} lang={lang} joined>{feedback}</FeedbackSection>
      </main>
      <ContactPanel id={`${idPrefix}contact`} lang={lang} tone="pine" topic={topic} joined {...officeNumbers} />
      <SiteFooter lang={lang} topHref={`#${idPrefix}top`} />
      <MobileContactBar lang={lang} topic={topic} {...officeNumbers} />
    </div>
  )
}
