import heroImg from '../../../shared/assets/hero.png'
import reactLogo from '../../../shared/assets/react.svg'
import viteLogo from '../../../shared/assets/vite.svg'

import { CounterWidget } from '../../CounterWidget'

export function HeroSectionWidget() {
  return (
    <section id="center">
      <div className="hero">
        <img src={heroImg} className="base" width="170" height="179" alt="" />
        <img src={reactLogo} className="framework" alt="React logo" />
        <img src={viteLogo} className="vite" alt="Vite logo" />
      </div>

      <div>
        <h1>Get started</h1>
        <p>
          Edit <code>src/pages/HomePage</code> and save to test <code>HMR</code>
        </p>
      </div>

      <CounterWidget />
    </section>
  )
}

