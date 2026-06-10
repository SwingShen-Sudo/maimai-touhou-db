export function renderSearchSuggestions(
    keyword,
    songsMetadata,
    relationsMap
) {

    let box =
        document.getElementById(
            "search-suggestions"
        );

    if (!box) {

        box =
            document.createElement("div");

        box.id =
            "search-suggestions";

        const input =
            document.getElementById(
                "search-input"
            );

        input.parentNode.appendChild(box);
    }

    box.innerHTML = "";

    if (!keyword.trim()) {
        return;
    }

    const lower =
        keyword.toLowerCase();

    const results = [];

    songsMetadata.forEach(song => {

        const title =
            song["曲名"] || "";

        if (
            title.toLowerCase()
            .includes(lower)
        ) {

            results.push({
                type: "song",
                label: title,
                href: `#/song/${song.th_id}`
            });
        }

        const relation =
            relationsMap[song.th_id];

        if (!relation) return;

        relation["关联对象"]?.forEach(character => {

            if (
                character.toLowerCase()
                .includes(lower)
            ) {

                results.push({
                    type: "character",
                    label: character,
                    href:
                        `#/character/${encodeURIComponent(character)}`
                });
            }
        });

        relation["原作"]?.forEach(work => {

            if (
                work.toLowerCase()
                .includes(lower)
            ) {

                results.push({
                    type: "work",
                    label: work,
                    href:
                        `#/work/${encodeURIComponent(work)}`
                });
            }
        });

        relation["原曲"]?.forEach(original => {

            if (
                original.toLowerCase()
                .includes(lower)
            ) {

                results.push({
                    type: "original",
                    label: original,
                    href:
                        `#/original/${encodeURIComponent(original)}`
                });
            }
        });

    });

    const uniqueResults =
        Array.from(
            new Map(
                results.map(item => [
                    item.href,
                    item
                ])
            ).values()
        ).slice(0, 8);

    if (uniqueResults.length === 0) {
        return;
    }

    // const box =
    //     document.createElement("div");

    // box.id = "search-suggestions";

    box.innerHTML =
        uniqueResults.map(item => `

        <a
            class="search-suggestion-item"
            href="${item.href}"
        >
            <span class="suggestion-type">
                ${item.type}
            </span>

            <span class="suggestion-label">
                ${item.label}
            </span>
        </a>

    `).join("");

    const input =
        document.getElementById(
            "search-input"
        );

    input.parentNode.appendChild(box);
}