import mapMarker from "../assets/marker.png";

export default function Entry(props) {
  return (
    <article className="journal-entry">
      <div className="main-img-containter">
        <img className="main-img" src={props.image} alt="mount fuji" />
      </div>
      <div className="info-container">
        <img className="map-marker" src={mapMarker} alt="map marker icon" />
        <span className="country">{props.country}</span>
        <a href={props.map}>
          View on Google Maps
        </a>
        <h2 className="entry-title">{props.entryTitle}</h2>
        <p className="trip-dates">{props.tripDate}</p>
        <p className="entry-text">
          {props.entryText}
        </p>
      </div>
    </article>
  );
}
