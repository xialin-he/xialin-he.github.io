import { FiArrowUpRight, FiAward } from 'react-icons/fi'

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
})

export const PublicationCard = ({
  title, authors, venue, thumbnail, links = {}, description, award, distinction, firstPosted, showDate
}) => (
  <article className="paper-entry">
    {thumbnail && (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="paper-thumb" src={thumbnail} alt="" loading="lazy" />
    )}
    <div>
      <p className="paper-venue">
        {venue}
        {showDate && (
          <span className="paper-date">
            First posted on arXiv <time dateTime={firstPosted}>{dateFormat.format(new Date(firstPosted))}</time>
          </span>
        )}
      </p>
      <h3>{title}</h3>
      {(award || distinction) && (
        <div className="paper-honors">
          {award && <span className="paper-award"><FiAward aria-hidden="true" />{award}</span>}
          {distinction && <span className="paper-distinction">{distinction}</span>}
        </div>
      )}
      <p className="paper-authors" dangerouslySetInnerHTML={{ __html: authors }} />
      {description && <p className="paper-description">{description}</p>}
      <div className="paper-links">
        {Object.entries(links).map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">
            {label === 'arxiv' ? 'arXiv' : label} <FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  </article>
)

export default PublicationCard
