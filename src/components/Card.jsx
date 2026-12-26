import { useState } from 'react'
import Button from './Button'

// Props: title, description, tag
// State: likes (each card keeps its own count)
export default function Card({ title, description, tag }) {
  const [likes, setLikes] = useState(0)

  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="card-footer">
        <span className="tag">{tag}</span>
        <Button variant="ghost" onClick={() => setLikes(likes + 1)}>
          Like ({likes})
        </Button>
      </div>
    </article>
  )
}
