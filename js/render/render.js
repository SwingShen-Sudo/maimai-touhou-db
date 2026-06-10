import { state } from "./state.js";
import {
    findSongById,
    findRelationById
} from "./utils.js";

export function renderSongList(filter = "") {

    const list = document.getElementById("song-list");

    const songs = state.songsMetadata.filter(song => {

        return song["曲名"]
            .toLowerCase()
            .includes(filter.toLowerCase());

    });

    list.innerHTML = songs.map(song => `

        <div class="song-card"
             onclick="location.hash='#/song/${song.th_id}'">

            <div class="song-title">
                ${song["曲名"]}
            </div>

            <div class="song-id">
                ${song.th_id}
            </div>

        </div>

    `).join("");

}

export function renderSongDetail(thId) {

    const detail = document.getElementById("song-detail");

    const song = findSongById(
        thId,
        state.songsMetadata
    );

    const relations = findRelationById(
        thId,
        state.songRelations
    );

    if (!song) {

        detail.innerHTML = `
            <h2>未找到歌曲</h2>
        `;

        return;

    }

    const allCharacters = [
        ...new Set(
            relations.flatMap(r => r["关联对象"] || [])
        )
    ];

    const allWorks = [
        ...new Set(
            relations.flatMap(r => r["原作"] || [])
        )
    ];

    const allOriginals = [
        ...new Set(
            relations.flatMap(r => r["原曲"] || [])
        )
    ];

    detail.innerHTML = `

        <h1>
            ${song["曲名"]}
        </h1>

        <p class="song-meta">
            ${song.th_id}
            ·
            maimai_id:
            ${song.maimai_id}
        </p>

        <div class="info-card">

            <h2>
                聚合信息
            </h2>

            <h3>
                相关角色
            </h3>

            <div class="tag-group">

                ${allCharacters.map(char => `
                    <span class="tag character-tag">
                        ${char}
                    </span>
                `).join("")}

            </div>

            <h3>
                相关原作
            </h3>

            <div class="tag-group">

                ${allWorks.map(work => `
                    <span class="tag work-tag">
                        ${work}
                    </span>
                `).join("")}

            </div>

            <h3>
                相关原曲
            </h3>

            <div class="tag-group">

                ${allOriginals.map(original => `
                    <span class="tag original-tag">
                        ${original}
                    </span>
                `).join("")}

            </div>

        </div>

    `;

}