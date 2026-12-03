import mapMarker from "../assets/marker.png";

export default function Entry({image, country, map, entryTitle, tripDate, entryText}) {
  return (
    <article className="journal-entry">
      <div className="main-img-containter">
        <img className="main-img" src={image.src} alt={image.alt}/>
      </div>
      <div className="info-container">
        <img className="map-marker" src={mapMarker} alt="map marker icon" />
        <span className="country">{country}</span>
        <a href={map}>
          View on Google Maps
        </a>
        <h2 className="entry-title">{entryTitle}</h2>
        <p className="trip-dates">{tripDate}</p>
        <p className="entry-text">
          {entryText}
        </p>
      </div>
    </article>
  );
}
