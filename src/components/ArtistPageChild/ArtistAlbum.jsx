import { useState } from 'react'
import { BASE_ALBUM_THUMB_URL } from '../../constands/Config';

function ArtistAlbumList(props) {

    // console.log("props albums:",props);

    let albumID     = props.album.id; 
    let albumURL    = "/album/" + albumID;
    let albumName   = props.album.name;
    let albumThumb  = BASE_ALBUM_THUMB_URL + props.album.thumb;

    // console.log("albumThumb",albumThumb);

    return (
        <>
            <div className="col-xs-3 col-sm-3 col-md-3 col-lg-3">
                <div className="thumbnail">
                    <img
                        src={albumThumb}
                        alt={albumName}
                        className="img-responsive"
                    />
                    <div className="caption">
                    <h5>
                        <a href={albumURL}>
                            {albumName}
                        </a>
                    </h5>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ArtistAlbumList
