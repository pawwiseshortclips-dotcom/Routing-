export default function ContactPage() {
  return (
    <main className="page-panel">
      <article>
        <p className="eyebrow">Contact</p>
        <h1 className="page-title">Reach out with questions or feedback.</h1>
        <p className="page-copy">
          Need support or want to share ideas? Use the contact details below to get in touch with the portal team.
        </p>

        <div className="contact-grid">
          <div className="info-card">
            <h2>Email</h2>
            <p>support@studentportal.example</p>
          </div>
          <div className="info-card">
            <h2>Office</h2>
            <p>Remote-friendly support with quick reply times.</p>
          </div>
        </div>

        <a className="button-primary" href="mailto:support@studentportal.example">
          Send email
        </a>
      </article>
    </main>
  );
}
