// src/pages/Leaderboard.jsx
// Page "Leaderboard" : affiche le classement (jeu: quiz) depuis le serveur leaderboard.
// On charge les scores au montage, et on gère loading + erreur de manière simple.

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getQuizLeaderboard } from '../leaderboardApi.js'

function Leaderboard() {
  const [scores, setScores] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadLeaderboard() {
      try {
        setIsLoading(true)
        setError(null)

        const data = await getQuizLeaderboard()

        const sorted = Array.isArray(data)
          ? [...data].sort((a, b) => (b.score || 0) - (a.score || 0))
          : []

        setScores(sorted)
      } catch (err) {
        console.error('Erreur leaderboard:', err)
        setError(err?.message || "Impossible de charger le leaderboard.")
      } finally {
        setIsLoading(false)
      }
    }

    loadLeaderboard()
  }, [])

  return (
    <div className="results-page">
      <main className="results">
        <h2>Leaderboard — Quiz 🏆</h2>

        <p className="results__message">
          Classement global des meilleurs scores (jeu : <strong>quiz</strong>).
        </p>

        {isLoading && <p className="quiz__status">Chargement du classement...</p>}

        {error && !isLoading && (
          <p className="quiz__status quiz__status--error">{error}</p>
        )}

        {!isLoading && !error && scores.length === 0 && (
          <p className="quiz__status">
            Aucun score enregistré pour le moment. Sois le premier 👀
          </p>
        )}

        {!isLoading && !error && scores.length > 0 && (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '0.6rem 0.4rem' }}>#</th>
                  <th style={{ textAlign: 'left', padding: '0.6rem 0.4rem' }}>Joueur</th>
                  <th style={{ textAlign: 'left', padding: '0.6rem 0.4rem' }}>Score</th>
                  <th style={{ textAlign: 'left', padding: '0.6rem 0.4rem' }}>Date</th>
                </tr>
              </thead>

              <tbody>
                {scores.slice(0, 10).map((row, index) => (
                  <tr key={`${row.username}-${row.created_at}-${index}`}>
                    <td style={{ padding: '0.6rem 0.4rem' }}>{index + 1}</td>
                    <td style={{ padding: '0.6rem 0.4rem' }}>
                      <strong>{row.username}</strong>
                    </td>
                    <td style={{ padding: '0.6rem 0.4rem' }}>{row.score}</td>
                    <td style={{ padding: '0.6rem 0.4rem' }}>{row.created_at || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="results__buttons">
          <Link to="/" className="results__button results__button--secondary">
            Retour à l’accueil
          </Link>
        </div>
      </main>
    </div>
  )
}

export default Leaderboard