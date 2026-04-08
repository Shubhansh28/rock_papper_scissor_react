import { useState } from 'react'
import './App.css'

function App() {
  const [score, setScore] = useState({ wins: 0, losses: 0, ties: 0 })
  const [rounds, setRounds] = useState(0)
  const [streak, setStreak] = useState(0)
  const [history, setHistory] = useState([])
  const [message, setMessage] = useState('Pick your move to start!')

  const play = (userMove) => {
    const moves = ['rock', 'paper', 'scissors']
    const computerMove = moves[Math.floor(Math.random() * 3)]
    
    let result = ''
    if (userMove === computerMove) {
      result = 'tie'
    } else if (
      (userMove === 'rock' && computerMove === 'scissors') ||
      (userMove === 'paper' && computerMove === 'rock') ||
      (userMove === 'scissors' && computerMove === 'paper')
    ) {
      result = 'win'
    } else {
      result = 'loss'
    }

    setRounds(prev => prev + 1)
    
    const icons = { rock: '🪨', paper: '📄', scissors: '✂️' }
    const resMsg = result === 'win' ? 'You Won!' : result === 'loss' ? 'You Lost!' : "It's a Tie!"
    setMessage(`${icons[userMove]} vs ${icons[computerMove]} - ${resMsg}`)

    if (result === 'win') {
      setScore(prev => ({ ...prev, wins: prev.wins + 1 }))
      setStreak(prev => prev + 1)
    } else if (result === 'loss') {
      setScore(prev => ({ ...prev, losses: prev.losses + 1 }))
      setStreak(0)
    } else {
      setScore(prev => ({ ...prev, ties: prev.ties + 1 }))
      setStreak(0)
    }

    setHistory(prev => [
      { userMove, computerMove, result, id: Date.now() },
      ...prev
    ].slice(0, 10))
  }

  const reset = () => {
    setScore({ wins: 0, losses: 0, ties: 0 })
    setRounds(0)
    setStreak(0)
    setHistory([])
    setMessage('Game Reset! Pick a move.')
  }

  return (
    <div className="app">
      <div className="header">
        <h1>Rock Papper Scissor</h1>
      </div>

      <div className="stats">
        <div className="stat-card">
          <span className="stat-value">{rounds}</span>
          <span className="stat-label">Rounds</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{streak}</span>
          <span className="stat-label">Streak</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{score.wins}</span>
          <span className="stat-label">Wins</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{score.losses}</span>
          <span className="stat-label">Losses</span>
        </div>
      </div>

      <div className="winner-display-box">
        {message}
      </div>

      <div className="moves-container">
        <button className="move-btn" onClick={() => play('rock')}>🪨</button>
        <button className="move-btn" onClick={() => play('paper')}>📄</button>
        <button className="move-btn" onClick={() => play('scissors')}>✂️</button>
      </div>

      <div className="history-section">
        <span className="history-title">Recent History</span>
        <div className="history-list">
          {history.map(item => (
            <div key={item.id} className="history-item">
              <span>{item.userMove} vs {item.computerMove}</span>
              <span className={`res-${item.result}`}>{item.result.toUpperCase()}</span>
            </div>
          ))}
          {history.length === 0 && <div className="history-item" style={{opacity: 0.5}}>No moves yet</div>}
        </div>
      </div>

      <button className="reset-btn" onClick={reset}>RESET GAME</button>
    </div>
  )
}

export default App
