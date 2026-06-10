export function showCharacterDetail(

    characterName,
    songsMetadata,
    songRelations

) {

    const detailContainer = document.getElementById("song-detail");

    // 找出所有有关这个角色的 relation

    const relatedRelations = songRelations.filter(r => {

        return (
            r["关联对象"] || []
        ).includes(characterName);

    });

    // 找出对应歌曲

    const relatedSongs = relatedRelations.map(r => {

        return songsMetadata.find(
            s => s.th_id === r.th_id
        );

    }).filter(Boolean);

    // 去重

    const uniqueSongs = [

        ...new Map(

            relatedSongs.map(song => [

                song.th_id,
                song

            ])

        ).values()

    ];

    // 聚合原作

    const works = [

        ...new Set(

            relatedRelations.flatMap(
                r => r["原作"] || []
            )

        )

    ];

    // 聚合原曲

    const originals = [

        ...new Set(

            relatedRelations.flatMap(
                r => r["原曲"] || []
            )

        )

    ];

    detailContainer.innerHTML = `

        <div class="song-header">

            <div class="song-detail-title">

                ${characterName}

            </div>

            <div class="song-detail-sub">

                角色页面

            </div>

        </div>

        <div class="info-card">

            <div class="detail-section-title">

                相关原作

            </div>

            <div class="tag-group">

                ${works.map(work => `

                    <span 
                        class="tag work-tag clickable"
                        onclick="location.hash='#/work/${encodeURIComponent(work)}'"
                    >

                        ${work}

                    </span>

                `).join("")}

            </div>

        </div>

        <div class="info-card">

            <div class="detail-section-title">

                相关原曲

            </div>

            <div class="tag-group">

                ${originals.map(original => `

                    <span 
                        class="tag original-tag clickable"
                        onclick="location.hash='#/original/${encodeURIComponent(original)}'"
                    >

                        ${original}

                    </span>

                `).join("")}

            </div>

        </div>

        <div class="info-card">

            <div class="detail-section-title">

                相关歌曲

            </div>

            <div class="song-grid">

                ${uniqueSongs.map(song => `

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
}