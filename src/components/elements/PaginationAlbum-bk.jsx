import Store from "../../store/Store";

function PaginationAlbum() {
    const dataStore = Store((s) => s.dataStore);
    const setPage   = Store((s) => s.setPage);

    const albumsArtist      = Store((s) => s.albumsArtist);
    const albumsTotal       = Store((s) => s.albumsTotal);
    const setAlbumsPage     = Store((s) => s.setAlbumsPage);

    const albumsPage        = Store((s) => s.albumsPage);
    const albumsLimit       = Store((s) => s.albumsLimit);

    console.log("albumsTotal:",albumsTotal);    

    let   total      = 0;
    if(albumsTotal !== null){
        total       = albumsTotal ?? 0;
    }   

    const totalPages = Math.ceil(total / albumsLimit);

    // console.log("setPages:",albumsPage);
    
    if (totalPages <= 1) return null;       // chỉ 1 trang thì không cần hiện

    const items = [];
    for (let p = 1; p <= totalPages; p++) {
        items.push(
            <li key={p} className={p === albumsPage ? 'active' : ''}>
                <a href="#" onClick={(e) => { e.preventDefault(); setAlbumsPage(p); }}>
                    {p}
                </a>
            </li>
        );
    }

    return (
        <div className="text-center">
            <ul className="pagination">
                <li className={albumsPage === 1 ? 'disabled' : ''}>
                    <a href="#" onClick={(e) => { e.preventDefault(); if (albumsPage > 1) setAlbumsPage(albumsPage - 1); }}>
                        &laquo;
                    </a>
                </li>

                {items}

                <li className={albumsPage === totalPages ? 'disabled' : ''}>
                    <a href="#" onClick={(e) => { e.preventDefault(); if (albumsPage < totalPages) setAlbumsPage(albumsPage + 1); }}>
                        &raquo;
                    </a>
                </li>
            </ul>
        </div>
    );
}

export default PaginationAlbum