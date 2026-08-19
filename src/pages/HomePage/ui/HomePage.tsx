import { HeroSectionWidget } from '../../../widgets/HeroSectionWidget'
import { NextStepsWidget } from '../../../widgets/NextStepsWidget'

export function HomePage() {
  return (
    <>
      <HeroSectionWidget />
      <div className="ticks"></div>
      <NextStepsWidget />
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

