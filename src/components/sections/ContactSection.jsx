import React, { useState } from 'react'
import { useAudio } from '../../hooks/useAudio'
import { useGame } from '../../hooks/useGameProgress'
import { playerData } from '../../data/playerData'

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle, sending, success, error
  const [resultMessage, setResultMessage] = useState('')
  
  const { playSound } = useAudio()
  const { gainXP, gainCoins, unlockAchievement } = useGame()

  // 🌟 REMPLACE PAR TA NOUVELLE CLÉ ICI !
  const ACCESS_KEY = "ta-nouvelle-clé-web3forms" 

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.message) {
      playSound('doh')
      return
    }
    
    setStatus('sending')
    playSound('woohoo')

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `📩 QUÊTE de ${formData.name} - Portfolio Simpson`,
          to_email: playerData.email, // ← TON EMAIL
          from_name: formData.name,
          replyto: formData.email
        })
      })

      const data = await response.json()
      
      if (data.success) {
        // ✅ VRAI SUCCÈS - LE MESSAGE EST PARTI !
        setStatus('success')
        setResultMessage(`🎉 QUÊTE ENVOYÉE ! Vérifie ta boîte, Landry !`)
        
        // 🎮 RÉCOMPENSES UNIQUEMENT SI ENVOI RÉUSSI
        gainXP(30)
        gainCoins(50)
        playSound('excellent')
        unlockAchievement('recruteur')
        
        // Reset formulaire
        setFormData({ name: '', email: '', message: '' })
        
      } else {
        // ❌ ERREUR API
        setStatus('error')
        setResultMessage(`❌ Erreur: ${data.message || "Réessaie !"}`)
        playSound('doh')
      }
    } catch (error) {
      setStatus('error')
      setResultMessage(`❌ Problème de connexion`)
      playSound('ay-caramba')
    }
  }

  return (
    <div id="contact" className="simpson-card bg-[#FFD90F] relative">
      
      {/* 🔥 BADGE "VRAI ENVOI" */}
      <div className="absolute -top-3 -right-3 bg-green-600 border-4 border-black px-3 py-1 rounded-full z-10">
        <span className="text-white font-press text-xs">✅ VÉRIFIÉ</span>
      </div>
      
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">📜</span>
        <h2 className="font-press text-lg">BUREAU DU MAIRE</h2>
      </div>

      {/* 📨 EXPLICATION CLAIRE - OÙ VONT LES QUÊTES */}
      <div className="bg-[#1e1e1e] border-6 border-[#FFD90F] p-4 mb-6 rounded-xl">
        <div className="flex items-start gap-3">
          <span className="text-4xl">📍</span>
          <div>
            <h3 className="font-press text-sm text-[#FFD90F] mb-2">DESTINATION DES QUÊTES</h3>
            <div className="space-y-2 text-white text-sm">
              <div className="flex items-center gap-2">
                <span className="text-green-400">➤</span>
                <span className="font-bold">Email :</span>
                <span className="bg-black px-2 py-1 border-2 border-[#FFD90F]">
                  {playerData.email}
                </span>
                <span className="text-xs bg-green-600 px-2 py-1">✅ ACTIF</span>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                ⚡ Les quêtes envoyées arrivent DIRECTEMENT dans la boîte mail de Landry !
                Tu recevras une réponse dans les 24-48h ⏳
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FORMULAIRE D'ENVOI RÉEL */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <label className="absolute -top-3 left-4 bg-[#FFD90F] px-2 font-press text-xs border-4 border-black">
            👤 NOM DU HÉROS
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="Ton nom"
            required
            disabled={status === 'sending'}
            className="w-full bg-[#fff9c4] border-4 border-black p-4 mt-2 font-press text-sm"
          />
        </div>

        <div className="relative">
          <label className="absolute -top-3 left-4 bg-[#FFD90F] px-2 font-press text-xs border-4 border-black">
            📧 TON EMAIL
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            placeholder="ton@email.com"
            required
            disabled={status === 'sending'}
            className="w-full bg-[#fff9c4] border-4 border-black p-4 mt-2 font-press text-sm"
          />
        </div>

        <div className="relative">
          <label className="absolute -top-3 left-4 bg-[#FFD90F] px-2 font-press text-xs border-4 border-black">
            📜 DESCRIPTION DE LA QUÊTE
          </label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            placeholder="Décris ta mission / offre / projet..."
            rows="4"
            required
            disabled={status === 'sending'}
            className="w-full bg-[#fff9c4] border-4 border-black p-4 mt-2 font-press text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'sending' || status === 'success'}
          className={`w-full py-5 border-6 border-black font-press text-lg
            ${status === 'success' ? 'bg-green-600 text-white' : 
              'bg-[#b71c1c] text-white hover:scale-105'}`}
        >
          {status === 'sending' ? '⏳ ENVOI...' : 
           status === 'success' ? '✓ QUÊTE ENVOYÉE !' : 
           '📨 LANCER LA QUÊTE'}
        </button>

        {resultMessage && (
          <div className={`p-4 border-6 border-black font-press text-sm text-center
            ${status === 'success' ? 'bg-green-600 text-white' : 
              'bg-[#b71c1c] text-white'}`}>
            {resultMessage}
          </div>
        )}
      </form>

      {/* RAPPEL : COMMENT TU RETROUVES LES QUÊTES */}
      <div className="mt-6 bg-white border-4 border-black p-4 rounded-lg">
        <p className="font-bold text-sm mb-2">📬 COMMENT LANDRY REÇOIT TES QUÊTES ?</p>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-2xl">📧</span>
          <span>1. Tu envoies → </span>
          <span className="text-2xl">☁️</span>
          <span>2. Web3Forms → </span>
          <span className="text-2xl">📨</span>
          <span>3. Gmail de Landry</span>
        </div>
        <p className="text-xs text-gray-600 mt-2">
          ⚡ Il ouvre Gmail, il voit ta quête, il te répond ! 
          C'est aussi simple que ça.
        </p>
      </div>
    </div>
  )
}

export default ContactSection