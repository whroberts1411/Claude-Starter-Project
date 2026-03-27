// this page should be used only as a splash page to decide where a user should be navigated to
// when logged in --> to /heists
// when not logged in --> to /login

import { Clock8 } from "lucide-react"

export default function Home() {
  return (
    <div className="center-content">
      <div className="page-content">
        <h1>
          P<Clock8 className="logo" strokeWidth={2.75} />cket Heist
        </h1>
        <div>Tiny missions. Big office mischief.</div>
        <p className="intro-text">
          Welcome to Pocket Heist — the game where your coworkers are the
          target and your pockets are the arsenal. Complete sneaky micro-missions,
          earn points, and crown yourself the ultimate office trickster.
          No experience required. Questionable judgment encouraged.
        </p>
      </div>
    </div>
  )
}
