import Link from "next/link";
import { profile } from "@/data/profile";

export function JournalCover() {
  return (
    <section
      id="top"
      className="journal-cover container-wide"
      aria-labelledby="cover-title"
    >
      <div className="cover-meta annotation">
        <span>Personal portfolio</span>
        <span>{profile.edition} / {profile.editionYear}</span>
      </div>

      <div className="cover-book">
        <div className="cover-page cover-page-left">
          <p className="cover-kicker annotation">A portfolio in five spreads</p>

          <div className="cover-name-wrap">
            <h1 id="cover-title" className="cover-title">Teslim<span>.</span></h1>
            <p className="cover-name-caption">{profile.name}</p>
          </div>

          <div className="cover-page-footer">
            <span className="annotation">Independent practice</span>
            <span className="cover-folio">01</span>
          </div>
        </div>

        <div className="cover-page cover-page-right">
          <div className="cover-art" aria-hidden="true">
            <span className="cover-art-orbit" />
            <span className="cover-art-card cover-art-card-one">IDEA</span>
            <span className="cover-art-card cover-art-card-two">SYSTEM</span>
            <span className="cover-art-line" />
            <span className="cover-art-caption">NOTES ON MAKING THINGS WORK</span>
          </div>

          <div className="cover-introduction">
            <p className="annotation cover-note-label">The work I do</p>

            <ul className="role-list">
              {profile.roles.map((role) => (
                <li key={role}>{role.replace(/\.$/, "")}</li>
              ))}
            </ul>

            <p className="cover-statement">{profile.statement}</p>

            <div className="cover-actions">
              <Link className="cover-action cover-action-primary" href="/work">
                Explore the work <span aria-hidden="true">↗</span>
              </Link>
              <Link className="cover-action" href="/about">
                About Teslim <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <div className="cover-page-footer">
            <span className="annotation">About · Work · Writing · Contact</span>
            <a className="annotation cover-index-link" href="#about">
              Turn the page <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
