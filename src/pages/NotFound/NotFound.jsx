import Button from '../../components/common/Button/Button'
import usePageTitle from '../../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page Not Found')
  return (
    <section className="pattern-dark" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: '6rem 1.25rem' }}>
      <div>
        <h1 style={{ color: 'var(--color-primary)', fontSize: 'clamp(4rem, 15vw, 9rem)', lineHeight: 1 }}>404</h1>
        <h2 style={{ color: 'var(--on-hero)', margin: '1rem 0 0.5rem' }}>404 – Page Not Found</h2>
        <p style={{ color: 'var(--on-hero-muted)', marginBottom: '2rem' }}>The page you are looking for doesn’t exist or has been moved.</p>
        <Button to="/">Back to Home</Button>
      </div>
    </section>
  )
}
