import { useState, useEffect, useRef } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%'

export default function ScrambleText({ text, className = '', trigger = true, duration = 800 }) {
  const [displayText, setDisplayText] = useState(text)
  const frameRef = useRef(null)

  useEffect(() => {
    if (!trigger) return

    let iteration = 0
    const totalIterations = Math.ceil(text.length * 1.5)
    const intervalTime = duration / totalIterations

    clearInterval(frameRef.current)

    frameRef.current = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' '
            if (i < iteration) return text[i]
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')
      )

      if (iteration >= text.length) {
        clearInterval(frameRef.current)
        setDisplayText(text)
      }

      iteration += 0.5
    }, intervalTime)

    return () => clearInterval(frameRef.current)
  }, [text, trigger, duration])

  return <span className={className}>{displayText}</span>
}
