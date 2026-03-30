import { useState, useEffect } from 'react'
import {
  Phone,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Pause,
  Play,
  MessageSquareText,
  X,
  Sparkles,
} from 'lucide-react'

export default function ActiveCall({ contact, onEndCall }) {
  const [duration, setDuration] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [isSpeaker, setIsSpeaker] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [showTranscript, setShowTranscript] = useState(false)

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => setDuration((d) => d + 1), 1000)
      return () => clearInterval(interval)
    }
  }, [isPaused])

  const formatTime = (s) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
  }

  const transcriptLines = [
    { speaker: 'AI', text: 'Connected. Call initiated with ' + (contact?.name || 'Unknown'), time: '00:00' },
    { speaker: 'You', text: 'Hi, this is a follow-up regarding our previous conversation...', time: '00:05' },
    { speaker: contact?.name?.split(' ')[0] || 'Contact', text: 'Yes, I remember. I was looking into your offer.', time: '00:12' },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-[420px] glass rounded-3xl p-8 relative animate-scale-in">
        {/* Close */}
        <button
          onClick={onEndCall}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-surface-light/50 transition-all cursor-pointer"
        >
          <X className="w-4 h-4 text-text-muted" />
        </button>

        {/* Avatar & Info */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4 animate-pulse-glow">
            {contact?.avatar || 'NC'}
          </div>
          <h2 className="text-xl font-bold text-text-primary">{contact?.name || 'New Call'}</h2>
          <p className="text-sm text-text-muted mt-1">{contact?.phone || 'Dialing...'}</p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-success">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Wave Animation */}
        <div className="flex items-center justify-center gap-1 mb-8 h-8">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="w-1 bg-primary-light/60 rounded-full animate-wave"
              style={{
                height: `${Math.random() * 24 + 8}px`,
                animationDelay: `${i * 0.08}s`,
                animationDuration: `${0.8 + Math.random() * 0.8}s`,
              }}
            />
          ))}
        </div>

        {/* AI Insight */}
        <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-3 mb-6">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-secondary" />
            <span className="text-[11px] font-semibold text-secondary">AI Live Insight</span>
          </div>
          <p className="text-xs text-text-secondary">
            Sentiment: Positive. Lead shows interest in pricing discussion. Recommend offering the Q2 discount.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
              isMuted ? 'bg-danger/20 text-danger' : 'bg-surface-light/60 text-text-secondary hover:text-text-primary'
            }`}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
          <button
            onClick={onEndCall}
            className="w-16 h-16 rounded-2xl bg-danger flex items-center justify-center text-white hover:bg-danger/80 transition-all cursor-pointer glow"
            style={{ boxShadow: '0 0 20px rgba(239,68,68,0.4)' }}
          >
            <PhoneOff className="w-6 h-6" />
          </button>
          <button
            onClick={() => setIsSpeaker(!isSpeaker)}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
              isSpeaker ? 'bg-primary/20 text-primary-light' : 'bg-surface-light/60 text-text-secondary hover:text-text-primary'
            }`}
          >
            {isSpeaker ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-light/50 text-xs text-text-secondary hover:text-text-primary transition-all cursor-pointer"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            {isPaused ? 'Resume' : 'Hold'}
          </button>
          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-light/50 text-xs text-text-secondary hover:text-text-primary transition-all cursor-pointer"
          >
            <MessageSquareText className="w-3.5 h-3.5" />
            Transcript
          </button>
        </div>

        {/* Transcript */}
        {showTranscript && (
          <div className="mt-4 p-3 rounded-xl bg-surface/50 border border-border/20 max-h-[160px] overflow-y-auto animate-slide-up">
            <div className="space-y-2">
              {transcriptLines.map((line, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded shrink-0 ${
                    line.speaker === 'AI' ? 'bg-secondary/20 text-secondary' :
                    line.speaker === 'You' ? 'bg-primary/20 text-primary-light' :
                    'bg-success/20 text-success'
                  }`}>
                    {line.speaker}
                  </span>
                  <p className="text-xs text-text-secondary">{line.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
