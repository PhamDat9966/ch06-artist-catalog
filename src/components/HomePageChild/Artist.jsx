import { useState } from 'react'
import { BASE_BACKEND_ARTIST_THUMB_URL } from '../../constands/Config';

function Artist(props) {
    // console.log("propsArtist:",props);
    let ArtistID    = props.artist.id; 
    let ArtistName  = props.artist.name; 
    let thumbArtist = BASE_BACKEND_ARTIST_THUMB_URL + props.artist.thumb;
    let thumbAlt    = props.artist.name;    
    
    let ArtistUrl   = "artist/" + ArtistID;
    let genres      = '';
    let GenresArray = props.artist.genres;

    genres = GenresArray.map((genre, index) => (
            <span className="label label-warning" style={{ marginRight: 5 }} key={genre.id}>
                {genre.name}
            </span>
        ));

    return (
        <>
            <div className="col-xs-3 col-sm-3 col-md-3 col-lg-3">
                <div className="thumbnail">
                    <img
                        src={thumbArtist}
                        alt={thumbAlt}
                    />
                    <div className="caption">
                    <h3>
                        <a href={ArtistUrl}>{ArtistName}</a>
                    </h3>
                    <p>
                        {genres}
                    </p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Artist
