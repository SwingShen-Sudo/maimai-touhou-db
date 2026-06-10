import {
    renderSearchSuggestions
}
from "../components/search/renderSearchSuggestions.js";

export function initSearch(
    songsMetadata,
    relationsMap
) {

    const searchInput =
        document.getElementById(
            "search-input"
        );

    if (!searchInput) return;

    // 回车搜索
    searchInput.addEventListener(
        "keydown",
        e => {

            if (e.key === "Enter") {

                const keyword =
                    searchInput.value.trim();

                if (!keyword) return;

                location.hash =
                    `#/search/${encodeURIComponent(keyword)}`;
            }
        }
    );

    // 实时联想
    searchInput.addEventListener(
        "input",
        () => {

            const keyword =
                searchInput.value.trim();

            renderSearchSuggestions(
                keyword,
                songsMetadata,
                relationsMap
            );
        }
    );
}