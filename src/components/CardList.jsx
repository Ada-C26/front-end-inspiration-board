import Card from './Card'

function CardList({ cards, onLike, onDelete }) {
  return (
    <div className="card-list">
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          onLike={onLike}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default CardList