import { useState } from 'react'
import Header from './components/Header'
import Card from './components/Card'
import Form from './components/Form'
import Footer from './components/Footer'

const TAGS = ['HTML', 'CSS', 'React']

const INITIAL_CARDS = [
  { id: 1, title: 'Personal portfolio', description: 'A responsive portfolio page with About, Education, Projects and Contact sections.', tag: 'HTML' },
  { id: 2, title: 'Responsive layout', description: 'Flexbox and grid layouts that adjust from phone to desktop screens.', tag: 'CSS' },
  { id: 3, title: 'Reusable components', description: 'Header, Footer, Card, Button and Form built once and used with props.', tag: 'React' },
]

export default function App() {
  const [cards, setCards] = useState(INITIAL_CARDS)
  const [activeTag, setActiveTag] = useState('All')

  function addCard(newCard) {
    setCards([...cards, { ...newCard, id: Date.now() }])
  }

  const visibleCards =
    activeTag === 'All' ? cards : cards.filter((card) => card.tag === activeTag)

  return (
    <>
      <Header
        title="React Components Practice"
        tags={['All', ...TAGS]}
        activeTag={activeTag}
        onSelect={setActiveTag}
      />

      <main className="main">
        <section aria-label="Cards">
          <p className="count">
            Showing {visibleCards.length} of {cards.length} cards
          </p>
          {visibleCards.length === 0 ? (
            <p className="empty">No cards for this topic yet. Add one using the form.</p>
          ) : (
            <div className="card-grid">
              {visibleCards.map((card) => (
                <Card
                  key={card.id}
                  title={card.title}
                  description={card.description}
                  tag={card.tag}
                />
              ))}
            </div>
          )}
        </section>

        <Form tags={TAGS} onAdd={addCard} />
      </main>

      <Footer
        name="Mohamed Faizal"
        links={[
          { label: 'GitHub', url: 'https://github.com/faizal1971mohamed-gif' },
          { label: 'Portfolio', url: '../personal-portfolio/' },
        ]}
      />
    </>
  )
}
