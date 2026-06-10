import {
    loadSongsMetadata,
    loadSongRelations
} from "../data/dataLoader.js";

import { renderSongList }
from "../components/songList/renderSongList.js";

import { setupRouter }
from "./router.js";

import { initSearch }
from "../search/initSearch.js";

async function init() {

    const songsMetadata =
        await loadSongsMetadata();

    const songRelations =
        await loadSongRelations();

    renderSongList(songsMetadata);

    setupRouter(
        songsMetadata,
        songRelations
    );

    initSearch(
        songsMetadata,
        songRelations
    );

}

init();