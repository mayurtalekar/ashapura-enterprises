import Reveal from '../Reveal'
import './StoryChapter.css'

export default function StoryChapter({ period, title, body }) {
  return (
    <Reveal as="article" className="story-chapter">
      <span className="story-chapter__period">{period}</span>
      <h2>{title}</h2>
      {body.map((block) =>
        Array.isArray(block) ? (
          <ul key={block.join()}>{block.map((item) => <li key={item}>{item}</li>)}</ul>
        ) : (
          <p key={block}>{block}</p>
        ),
      )}
    </Reveal>
  )
}
