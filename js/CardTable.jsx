import { useMemo } from 'react'
import Card from './Card.jsx'
import '../css/CardTable.css'

const ICONS = ['crown', 'diamond', 'key', 'moon', 'potion', 'skull', 'star', 'torch', 'wolf']

function shuffle(array) {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function CardTable() {
  const deck = useMemo(() => shuffle([...ICONS, ...ICONS]), [])

  return (
    <div className="card-table">
      {deck.map((icon, index) => (
        <Card key={index} icon={icon} />
      ))}
    </div>
  )
}

export default CardTable
