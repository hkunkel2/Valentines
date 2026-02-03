import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [showCelebration, setShowCelebration] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState({ top: 0, left: 0 })
  const [noClickCount, setNoClickCount] = useState(0)
  const [hearts, setHearts] = useState([])

  const moveNoButton = () => {
    const container = document.querySelector('.button-container')
    if (container) {
      const containerRect = container.getBoundingClientRect()
      const maxX = containerRect.width - 150
      const maxY = containerRect.height - 60

      const randomX = Math.random() * maxX
      const randomY = Math.random() * maxY

      setNoButtonPosition({ top: randomY, left: randomX })
    }
  }

  const handleNoClick = () => {
    setNoClickCount(prev => prev + 1)
    moveNoButton()
  }

  const handleYesClick = () => {
    setShowCelebration(true)
    createHearts()
  }

  const createHearts = () => {
    const newHearts = []
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const heart = {
          id: Math.random(),
          left: Math.random() * 100,
          delay: Math.random() * 2
        }
        setHearts(prev => [...prev, heart])
      }, i * 100)
    }
  }

  const getNoButtonText = () => {
    if (noClickCount === 0) return 'No'
    if (noClickCount === 1) return 'Are you sure?'
    if (noClickCount === 2) return 'Really?'
    if (noClickCount === 3) return 'Think again!'
    return 'Please?'
  }

  return (
    <div className="app">
      {!showCelebration ? (
        <div className="question-container">
          <h1 className="title">Hey Pookie! 💕</h1>
          <h2 className="question">Will you be my Valentine?</h2>
          <div className="button-container">
            <button
              className="btn yes-btn"
              onClick={handleYesClick}
            >
              Yes! 💖
            </button>
            <button
              className="btn no-btn"
              onClick={handleNoClick}
              onMouseEnter={moveNoButton}
              style={{
                position: 'absolute',
                top: `${noButtonPosition.top}px`,
                left: `${noButtonPosition.left}px`,
                transition: 'all 0.3s ease'
              }}
            >
              {getNoButtonText()}
            </button>
          </div>
        </div>
      ) : (
        <div className="celebration">
          <h1 className="celebration-title">🎉 YAY! 🎉</h1>
          <p className="celebration-text">I knew you'd say yes, Pookie! 💕</p>
          <p className="celebration-subtext">You just made me the happiest person ever! 🥰</p>
          <div className="hearts-container">
            {hearts.map(heart => (
              <div
                key={heart.id}
                className="heart"
                style={{
                  left: `${heart.left}%`,
                  animationDelay: `${heart.delay}s`
                }}
              >
                ❤️
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
