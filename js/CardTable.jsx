import Card from './Card.jsx'
import '../css/CardTable.css'

function CardTable({ cards, onCardClick }) {
  return (
    <div className="card-table">
      {cards.map((card, index) => (
        <Card
          key={index}
          icon={card.icon}
          faceUp={card.faceUp}
          matched={card.matched}
          onClick={() => onCardClick(index)}
        />
      ))}
    </div>
  )
}

export default CardTable
