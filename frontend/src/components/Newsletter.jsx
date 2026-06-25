import './newsletter.css'

export default function Newsletter(){
  function onSubmit(e){e.preventDefault()}
  return (
    <section className="newsletter">
      <div className="newsletter-inner">
        <h3>Subscribe for updates</h3>
        <form onSubmit={onSubmit} className="row">
          <input type="email" required placeholder="your@email" />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  )
}
