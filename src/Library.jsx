import { useState } from "react";
import { books } from "./books";
import Catalog from "./Catalog";
import Favorites from "./Favorites";

export default function Library() {
    const [favoriteIds, setFavoriteIds] = useState([]);
    function addFavorite(id) {
        setFavoriteIds(prev =>
            prev.includes(id) ? prev : [...prev, id]);
    }
    function removeFavorite(id) {
        setFavoriteIds(prev => prev.filter(x => x !== id));
    }
    return <>
        <p>Избранных книг: {favoriteIds.length}</p>
        <Catalog books={books} onAdd={addFavorite} />
        <Favorites books={books} favoriteIds={favoriteIds}
            onRemove={removeFavorite} />
    </>
}