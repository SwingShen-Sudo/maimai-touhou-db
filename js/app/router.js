import { showSongDetail } from "../pages/song/showSongDetail.js";

import { showCharacterDetail } from "../pages/character/showCharacterDetail.js";

import { showWorkDetail } from "../pages/work/showWorkDetail.js";

import { showOriginalDetail } from "../pages/original/showOriginalDetail.js";

import { showStatsPage } from "../pages/stats/showStatsPage.js";

import { showSearchPage } from "../pages/search/showSearchPage.js";

//import { initSearch } from "./search/initSearch.js";

export function setupRouter(

    songsMetadata,
    songRelations

) {

    function handleRoute() {

        const hash = location.hash;

        // song 页面

        if (hash.startsWith("#/song/")) {

            const thId = hash.replace(

                "#/song/",
                ""

            );

            const song = songsMetadata.find(

                s => s.th_id === thId

            );

            showSongDetail(

                song,
                songRelations

            );

        }

        // character 页面

        else if (

            hash.startsWith("#/character/")

        ) {

            const characterName = decodeURIComponent(

                hash.replace(

                    "#/character/",
                    ""

                )

            );

            showCharacterDetail(

                characterName,
                songsMetadata,
                songRelations

            );

        }

        //work页面了吧
        else if (

            hash.startsWith("#/work/")
        
        ) {
        
            const workName = decodeURIComponent(
        
                hash.replace(
        
                    "#/work/",
                    ""
        
                )
        
            );
        
            showWorkDetail(
        
                workName,
                songsMetadata,
                songRelations
        
            );
        
        }

        //原曲，original页面了
        else if (

            hash.startsWith("#/original/")
        
        ) {
        
            const originalName = decodeURIComponent(
        
                hash.replace(
        
                    "#/original/",
                    ""
        
                )
        
            );
        
            showOriginalDetail(
        
                originalName,
                songsMetadata,
                songRelations
        
            );
        
        }

        //那么继续做统计页面，属于附属内容
        else if (

            hash === "#/stats"
        
        ) {
        
            showStatsPage(
        
                songsMetadata,
                songRelations
        
            );
        
        }

        //search页面，但我感觉我结构搞得怪怪的
        else if (

            hash.startsWith("#/search/")
        
        ) {
        
            const keyword = decodeURIComponent(
        
                hash.replace(
        
                    "#/search/",
                    ""
        
                )
        
            );
        
            showSearchPage(
        
                keyword,
                songsMetadata,
                songRelations
        
            );
        
        }

    }

    window.addEventListener(

        "hashchange",
        handleRoute

    );

    //initSearch();  //加的
    handleRoute();

}