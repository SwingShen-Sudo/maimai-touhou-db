export function showWorkDetail(

    workName,
    songsMetadata,
    songRelations

) {

    const detailContainer = document.getElementById("song-detail");

    // 找 relation

    const relatedRelations = songRelations.filter(r => {

        return (
            r["原作"] || []
        ).includes(workName);

    });

    // 找 song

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

    // 聚合角色

    const characters = [

        ...new Set(

            relatedRelations.flatMap(
                r => r["关联对象"] || []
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

                ${workName}

            </div>

            <div class="song-detail-sub">

                原作页面

            </div>

        </div>

        <div class="info-card">

            <div class="detail-section-title">

                相关角色

            </div>

            <div class="tag-group">

                ${characters.map(char => `

                    <span
                        class="tag character-tag clickable"
                        onclick="location.hash='#/character/${encodeURIComponent(char)}'"
                    >

                        ${char}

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