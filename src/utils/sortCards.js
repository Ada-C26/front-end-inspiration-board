function sortCards(cards, sortBy) {
  // Make a copy so we do not change the original array
  const sortedCards = [...cards]

  if (sortBy === 'most-liked') {
    return sortedCards.sort(
      (a, b) => b.likes_count - a.likes_count
    )
  }

  if (sortBy === 'least-liked') {
    return sortedCards.sort(
      (a, b) => a.likes_count - b.likes_count
    )
  }

  if (sortBy === 'alphabetical') {
    return sortedCards.sort((a, b) =>
      a.message.localeCompare(b.message)
    )
  }

  return sortedCards
}

export default sortCards