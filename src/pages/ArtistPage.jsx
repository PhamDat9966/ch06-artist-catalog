import { useEffect  } from 'react'
import { useParams } from "react-router-dom";
import ArtistInfo from '../components/ArtistPageChild/ArtistInfo'
import ArtistAlbum from '../components/ArtistPageChild/ArtistAlbum'
import Store from '../store/Store'
import NotfoundPage from './NotfoundPage';

import Pagination from '../components/elements/Pagination';
import PaginationAlbum from '../components/elements/PaginationAlbum';

function ArtistPage() {

    const { artistId } = useParams();           // "1" khi vào /artist/1

    // Thông tin nghệ sĩ:
    const artistStore           = Store((s) => s.artist);
    const artistLoading         = Store((s) => s.artistLoading);
    const artistError           = Store((s) => s.artistError);
    const loadingComplete       = Store((s) => s.loadingComplete);

    // Thông tin các albums của nghệ sĩ đó:
    const albumsArtist          = Store((s) => s.albumsArtist);
    const albumsLoading         = Store((s) => s.albumsLoading);
    const albumsError           = Store((s) => s.albumsError);
    const albumsPage            = Store((s) => s.albumsPage);

    /* Các phương thức lấy dữ liệu */
    const AxiosArtist           = Store((s) => s.AxiosArtist);
    const AxiosArtistAlbums     = Store((s) => s.AxiosArtistAlbums);

    const setAlbumsPage = Store((s) => s.setAlbumsPage);

    /* Lấy thông tin nghệ sĩ với axios */
    useEffect(() => {
        AxiosArtist(artistId);
        setAlbumsPage(1);
    }, [artistId, AxiosArtist, setAlbumsPage]);
    // useEffect(() => {
    //     AxiosArtist(artistId);
    // }, [artistId, AxiosArtist]);                // đổi id thì tải lại    

    useEffect(() => {
        AxiosArtistAlbums(artistId);
    }, [artistId, AxiosArtistAlbums,albumsPage]);                // đổi id thì tải lại   
    /* 
        - Ở đây: albumsPage để phục vụ cho tính năng PaginationAlbum.
        - Tại PaginationAlbum, việc click vào pagi nào đó sẽ thay đổi thực hiện tính năng setAlbumsPage để thay đổi albumsPage.
        - Khi albumsPage thay đổi thì tại đây sẽ load lại dữ liệu mới, kèm với `limit` và `offset` mới tương ứng với albumPage.
     */
 
    const setBreadcrumb = Store((s) => s.setBreadcrumb);

    useEffect(() => {
        if (artistError === "404") {
            setBreadcrumb([{ label: 'Home', to: '/' }, { label: 'Không tìm thấy nghệ sĩ' }]);
            return;
        }
        setBreadcrumb([
            { label: 'Home', to: '/' },
            { label: artistStore?.name ?? 'Đang tải...' },
        ]);
    }, [artistStore, artistError, setBreadcrumb]);

    // useEffect(() => {

    //     if(artistStore !== null){
    //         setBreadcrumb([
    //             { label: 'Home', to: '/' },
    //             { label: artistStore?.name ?? 'Đang tải...' },
    //         ]);
    //     }
        
    // }, [artistStore, setBreadcrumb]);

    if(artistError !== null){

        if(artistError === "404"){
            let message = "Nghệ sĩ không tồn tại";
            return (
                        <>  
                            <NotfoundPage message={message}/>
                        </>
                    )
        }

    }

    let artist = {
        id: null,
        name: null,
        thumb: null,
        albums : []
    };
    
    // console.log("artistStore:",artistStore);

    if (artistStore === null || artistStore === undefined) {
        artist = {
                    id: null,
                    name: null,
                    thumb: null,
                    albums : []
                };
    } else {
        artist = artistStore;
    }

    /* Lấy albums theo ID nghệ sĩ với axios */

    let ArtistAlbumList = null;
    let Albums          = [];
    Albums              = (albumsArtist) ? albumsArtist : [];   

    // console.log("albums:",Albums);

    if(Albums.length > 0){
        ArtistAlbumList = Albums.map((album, index) => (
            <ArtistAlbum order={index + 1} album={album} key={album.id} />
        ));
    }else{
        if(loadingComplete == false){
            return (  
                <>  
                    <div className="text-center">
                        <img
                            src="/images/loading.gif"
                            alt="Loading..."
                        />
                        <div>Loading...</div>
                    </div>
                </>
            )
        }else{
            ArtistAlbumList =(<div className="text-center">
                                <h3>Nghệ sĩ chưa cập nhật album nào!</h3>
                              </div>);
        }
    }

    return (
        <>
            <div className="panel panel-info">
                <div className="panel-body">
                    <ArtistInfo artist={artist} />
                    <div className="col-sm-8 col-md-8">
                        <div className="panel panel-danger">
                            <div className="panel-heading">
                                <h3 className="panel-title">List Albums</h3>
                            </div>

                            <div className="panel-body list-albums">
                                {ArtistAlbumList}
                            </div>
                            <div className="panel-body">
                                <PaginationAlbum />
                            </div>   
                        </div>
                    </div>
               </div>
            </div>
        </>
    )
}

export default ArtistPage
