'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  color: string
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particles = useRef<Particle[]>([])
  const mouse = useRef({ x: 0, y: 0, radius: 100 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    // Initialize particles
    const initParticles = () => {
      particles.current = []
      const particleCount = Math.min(100, Math.floor((window.innerWidth * window.innerHeight) / 10000))
      
      const colors = [
        'rgba(236, 72, 153, 0.5)', // Pink
        'rgba(168, 85, 247, 0.5)', // Purple
        'rgba(249, 168, 212, 0.3)', // Light pink
        'rgba(192, 132, 252, 0.3)', // Light purple
      ]

      for (let i = 0; i < particleCount; i++) {
        const size = Math.random() * 2 + 0.5
        particles.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          color: colors[Math.floor(Math.random() * colors.length)]
        })
      }
    }

    // Mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.x
      mouse.current.y = e.y
    }

    // Animation
    let animationId: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Update and draw particles
      particles.current.forEach((particle, i) => {
        // Move particle
        particle.x += particle.speedX
        particle.y += particle.speedY
        
        // Bounce off walls
        if (particle.x > canvas.width || particle.x < 0) particle.speedX *= -1
        if (particle.y > canvas.height || particle.y < 0) particle.speedY *= -1
        
        // Mouse interaction
        const dx = mouse.current.x - particle.x
        const dy = mouse.current.y - particle.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < mouse.current.radius) {
          const angle = Math.atan2(dy, dx)
          const force = (mouse.current.radius - distance) / mouse.current.radius
          particle.x -= Math.cos(angle) * force * 5
          particle.y -= Math.sin(angle) * force * 5
        }
        
        // Draw particle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.fill()
        
        // Draw connections
        particles.current.slice(i + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x
          const dy = particle.y - otherParticle.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          
          if (distance < 100) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(236, 72, 153, ${0.2 * (1 - distance/100)})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(otherParticle.x, otherParticle.y)
            ctx.stroke()
          }
        })
      })
      
      // Draw gradient overlay
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, 'rgba(168, 85, 247, 0.05)')
      gradient.addColorStop(0.5, 'rgba(236, 72, 153, 0.03)')
      gradient.addColorStop(1, 'rgba(249, 168, 212, 0.05)')
      
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      animationId = requestAnimationFrame(animate)
    }

    // Event listeners
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove)
    
    // Initialize
    resize()
    animate()

    // Cleanup
    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ 
        background: 'radial-gradient(circle at 20% 50%, rgba(168, 85, 247, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)'
      }}
    />
  )
}
