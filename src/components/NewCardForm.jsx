
import { useState } from 'react'

function NewCardForm({ onSubmit }) {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    // Remove extra spaces from the beginning and end
    const trimmedMessage = message.trim()

    // Check if the message is empty
    if (!trimmedMessage) {
      setError('Message cannot be empty.')
      return
    }

    // Check if the message is longer than 40 characters
    if (trimmedMessage.length > 40) {
      setError('Message cannot exceed 40 characters.')
      return
    }

    // Clear the error and send the message to the parent
    setError('')
    onSubmit(trimmedMessage)
    setMessage('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Write your inspiration..."
      />

      <button type="submit">Add Card</button>

      {error && <p className="error">{error}</p>}
    </form>
  )
}

export default NewCardForm
