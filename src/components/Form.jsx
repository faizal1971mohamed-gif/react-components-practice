import { useState } from 'react'
import Button from './Button'

// Props: tags (options for the select), onAdd (called with the new card)
// State: field values and an error message
export default function Form({ tags, onAdd }) {
  const [values, setValues] = useState({ title: '', description: '', tag: tags[0] })
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!values.title.trim() || !values.description.trim()) {
      setError('Enter a title and a description.')
      return
    }
    onAdd({ ...values, title: values.title.trim(), description: values.description.trim() })
    setValues({ title: '', description: '', tag: tags[0] })
    setError('')
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add a card</h2>

      <label htmlFor="title">Title</label>
      <input id="title" name="title" value={values.title} onChange={handleChange} />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        rows="3"
        value={values.description}
        onChange={handleChange}
      />

      <label htmlFor="tag">Topic</label>
      <select id="tag" name="tag" value={values.tag} onChange={handleChange}>
        {tags.map((tag) => (
          <option key={tag} value={tag}>{tag}</option>
        ))}
      </select>

      {error && <p className="error" role="alert">{error}</p>}

      <Button type="submit">Add card</Button>
    </form>
  )
}
