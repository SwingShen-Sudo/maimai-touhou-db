export function showSearchPage(

    keyword,
    songsMetadata,
    songRelations

) {

    const detailContainer = document.getElementById(

        "song-detail"

    );

    const lowerKeyword = keyword.toLowerCase();

    // =========================
    // Songs
    // =========================

    const songResults = songsMetadata.filter(song => {

        return (

            song["曲名"] || ""

        ).toLowerCase().includes(lowerKeyword);

    });

    // =========================
    // Characters
    // =========================

    const characterSet = new Set();

    songRelations.forEach(r => {

        (r["关联对象"] || []).forEach(v => {

            if (

                v.toLowerCase().includes(lowerKeyword)

            ) {

                characterSet.add(v);

            }

        });

    });

    // =========================
    // Works
    // =========================

    const workSet = new Set();

    songRelations.forEach(r => {

        (r["原作"] || []).forEach(v => {

            if (

                v.toLowerCase().includes(lowerKeyword)

            ) {

                workSet.add(v);

            }

        });

    });

    // =========================
    // Originals
    // =========================

    const originalSet = new Set();

    songRelations.forEach(r => {

        (r["原曲"] || []).forEach(v => {

            if (

                v.toLowerCase().includes(lowerKeyword)

            ) {

                originalSet.add(v);

            }

        });

    });

    // =========================
    // Render
    // =========================

    detailContainer.innerHTML = `

        <div class="song-header">

            <div class="song-detail-title">

                搜索结果

            </div>

            <div class="song-detail-sub">

                ${keyword}

            </div>

        </div>

        ${renderTagSection(

            "角色",

            [...characterSet],

            "character",

            "character-tag"

        )}

        ${renderTagSection(

            "原作",

            [...workSet],

            "work",

            "work-tag"

        )}

        ${renderTagSection(

            "原曲",

            [...originalSet],

            "original",

            "original-tag"

        )}

        <div class="info-card">

            <div class="detail-section-title">

                歌曲

            </div>

            <div class="song-grid">

                ${songResults.map(song => `

                    <div
                        class="song-item"
                        onclick="location.hash='#/song/${song.th_id}'"
                    >

                        <div class="song-title">

                            ${song["曲名"]}

                        </div>

                        <div class="song-id">

                            ${song.th_id}

                        </div>

                    </div>

                `).join("")}

            </div>

        </div>

    `;

    // =========================
    // Tag Section
    // =========================

    function renderTagSection(

        title,
        items,
        type,
        tagClass

    ) {

        return `

            <div class="info-card">

                <div class="detail-section-title">

                    ${title}

                </div>

                <div class="tag-group">

                    ${items.map(v => `

                        <a
                            href="#/${type}/${encodeURIComponent(v)}"
                            class="tag ${tagClass}"
                        >

                            ${v}

                        </a>

                    `).join("")}

                </div>

            </div>

        `;
    }

}