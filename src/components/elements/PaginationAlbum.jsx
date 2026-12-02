import Store from "../../store/Store";

function PaginationAlbum() {
    const albumsPage    = Store((s) => s.albumsPage);
    const albumsLimit   = Store((s) => s.albumsLimit);
    const albumsTotal   = Store((s) => s.albumsTotal);
    const setAlbumsPage = Store((s) => s.setAlbumsPage);

    const totalPages = Math.ceil(albumsTotal / albumsLimit);

    if (totalPages <= 1) return null;

    const go = (e, p) => {
        e.preventDefault();
        if (p >= 1 && p <= totalPages && p !== albumsPage) setAlbumsPage(p);
    };

    const items = [];
    for (let p = 1; p <= totalPages; p++) {
        items.push(
            <li key={p} className={p === albumsPage ? 'active' : ''}>
                <a href="#" onClick={(e) => go(e, p)}>{p}</a>
            </li>
        );
    }

    return (
        <div className="text-center">
            <ul className="pagination">
                <li className={albumsPage === 1 ? 'disabled' : ''}>
                    <a href="#" onClick={(e) => go(e, albumsPage - 1)}>&laquo;</a>
                </li>
                {items}
                <li className={albumsPage === totalPages ? 'disabled' : ''}>
                    <a href="#" onClick={(e) => go(e, albumsPage + 1)}>&raquo;</a>
                </li>
            </ul>
        </div>
    );
}

export default PaginationAlbum