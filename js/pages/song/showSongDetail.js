import { renderRelationDetails }
from "../../components/relation/renderRelationDetails.js";

import { renderAggregateInfo }
from "../../components/aggregate/renderAggregateInfo.js";

export function showSongDetail(song, allRelations) {

    const detailContainer = document.getElementById("song-detail");

    if (!song) {

        detailContainer.innerHTML = `
            <h2>未找到曲目</h2>
        `;

        return;
    }

    const relations = allRelations.filter(r => r.th_id === song.th_id);

    detailContainer.innerHTML = `
        <h1>${song["曲名"]}</h1>

        <div class="song-meta">
            ${song.th_id} · maimai_id: ${song.maimai_id}
        </div>

        <div class="info-card">

            ${renderAggregateInfo(relations)}

        </div>

        ${renderRelationDetails(relations)}
    `;
}