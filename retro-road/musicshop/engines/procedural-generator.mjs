export function createProceduralGenerator(data) {
    const GENRE_VOCABULARIES = data.GENRE_VOCABULARIES;
    const DEFAULT_VOCABULARY = data.DEFAULT_VOCABULARY;
    // Deduplication history ring to prevent repeating recently drawn prefixes or nouns
    const recentWordsHistory = [];
    const recentBandNamesHistory = [];
    const recentAlbumTitlesHistory = [];
    function pickNonRepeating(words) {
        if (words.length <= 1)
            return words[0] || "";
        // Try up to 6 times to pick a word not recently drawn
        for (let attempt = 0; attempt < 6; attempt++) {
            const chosen = words[Math.floor(Math.random() * words.length)];
            if (!recentWordsHistory.includes(chosen)) {
                recentWordsHistory.push(chosen);
                if (recentWordsHistory.length > 35) {
                    recentWordsHistory.shift();
                }
                return chosen;
            }
        }
        return words[Math.floor(Math.random() * words.length)];
    }
    // Never combine components that repeat a word, including in hyphenated phrases.
    function pickCompatible(words, existing) {
        const tokens = (s) => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
        const used = new Set(tokens(existing));
        const eligible = words.filter(word => {
            const parts = tokens(word);
            return parts.length > 0 && new Set(parts).size === parts.length && parts.every(part => !used.has(part));
        });
        return eligible.length ? pickNonRepeating(eligible) : "";
    }
    function assembleBandName(bin, year) {
        const vocab = (bin && GENRE_VOCABULARIES[bin.id]) || DEFAULT_VOCABULARY;
        const prefix = pickCompatible(vocab.prefixes, "");
        const noun = pickCompatible(vocab.nouns, prefix);
        const hasSuffix = Math.random() > 0.6; // Preserves 40% probability when a compatible suffix exists
        const selectedSuffix = hasSuffix && vocab.suffixes ? pickCompatible(vocab.suffixes, `${prefix} ${noun}`) : "";
        const suffix = selectedSuffix ? " " + selectedSuffix : "";
        return `${prefix} ${noun}${suffix}`.replace(/\s+/g, " ").trim();
    }
    function pickBandName(bin, year) {
        let candidate = assembleBandName(bin, year);
        for (let attempt = 0; attempt < 10; attempt++) {
            if (!recentBandNamesHistory.includes(candidate)) {
                break;
            }
            candidate = assembleBandName(bin, year);
        }
        recentBandNamesHistory.push(candidate);
        if (recentBandNamesHistory.length > 100) {
            recentBandNamesHistory.shift();
        }
        return candidate;
    }
    const ALBUM_VOCABULARIES = data.ALBUM_VOCABULARIES;
    const DEFAULT_ALBUM_VOCABULARY = data.DEFAULT_ALBUM_VOCABULARY;
    function assembleAlbumTitle(bin, year) {
        const vocab = (bin && ALBUM_VOCABULARIES[bin.id]) || DEFAULT_ALBUM_VOCABULARY;
        const prefix = pickCompatible(vocab.prefixes, "");
        const noun = pickCompatible(vocab.nouns, prefix);
        const hasSuffix = Math.random() > 0.6 && vocab.suffixes && vocab.suffixes.length > 0;
        let suffix = "";
        if (hasSuffix && vocab.suffixes) {
            const raw = pickCompatible(vocab.suffixes, `${prefix} ${noun}`).trim();
            if (raw)
                suffix = raw.startsWith("(") ? ` ${raw}` : ` (${raw})`;
        }
        return `${prefix} ${noun}${suffix}`.replace(/\s+/g, " ").trim();
    }
    function pickAlbumTitle(bin, year) {
        let candidate = assembleAlbumTitle(bin, year);
        for (let attempt = 0; attempt < 10; attempt++) {
            if (!recentAlbumTitlesHistory.includes(candidate)) {
                break;
            }
            candidate = assembleAlbumTitle(bin, year);
        }
        recentAlbumTitlesHistory.push(candidate);
        if (recentAlbumTitlesHistory.length > 100) {
            recentAlbumTitlesHistory.shift();
        }
        return candidate;
    }
    const TRACK_VOCABULARIES = data.TRACK_VOCABULARIES;
    const recentTrackTitlesHistory = [];
    const DEFAULT_TRACK_VOCABULARY = data.DEFAULT_TRACK_VOCABULARY;
    function assembleTrackTitle(bin, year) {
        const vocab = (bin && TRACK_VOCABULARIES[bin.id]) || DEFAULT_TRACK_VOCABULARY;
        const prefix = pickCompatible(vocab.prefixes, "");
        const noun = pickCompatible(vocab.nouns, prefix);
        return `${prefix} ${noun}`.replace(/\s+/g, " ").trim();
    }
    function pickTrackTitle(bin, year) {
        let candidate = assembleTrackTitle(bin, year);
        for (let attempt = 0; attempt < 10; attempt++) {
            if (!recentTrackTitlesHistory.includes(candidate)) {
                break;
            }
            candidate = assembleTrackTitle(bin, year);
        }
        recentTrackTitlesHistory.push(candidate);
        if (recentTrackTitlesHistory.length > 100) {
            recentTrackTitlesHistory.shift();
        }
        return candidate;
    }
    function pickReleaseYear(bin) {
        if (bin.id === "era_2020s") {
            return Math.floor(Math.random() * (2026 - 2020 + 1)) + 2020;
        }
        if (bin.yearRange) {
            const [minY, maxY] = bin.yearRange;
            return Math.floor(Math.random() * (maxY - minY + 1)) + minY;
        }
        // Genre bins that have no yearRange: 1980 through 2019 inclusive
        return Math.floor(Math.random() * (2019 - 1980 + 1)) + 1980;
    }
    const PRICES = data.PRICES;
    function pickPrice() {
        return PRICES[Math.floor(Math.random() * PRICES.length)];
    }
    const CONDITIONS = data.CONDITIONS;
    function pickCondition() {
        return CONDITIONS[Math.floor(Math.random() * CONDITIONS.length)];
    }
    function getDefaultLyricVibe(bin) {
        if (!bin || !bin.tags || bin.tags.length === 0) {
            return "poetic storytelling, authentic emotional depth, memorable melodic hooks";
        }
        return `${bin.tags.slice(0, 3).join(", ")} themes, authentic emotional depth, era-appropriate phrasing`;
    }
    function buildSoundPrompt(bin, year, bandName, albumTitle, isInstrumental = false, lyricVibe, stemVariant) {
        if (bin.stemInstrument) {
            const variant = bin.stemVariants?.includes(stemVariant || "") ? stemVariant : bin.stemVariants?.[0] || "natural expressive playing";
            return `Isolated ${bin.stemInstrument} stem. Performance: ${variant}. ${bin.description} Only ${bin.stemInstrument} is audible. No accompanying instruments, no backing track, no vocals, no singing, no spoken words, no crowd, no metronome. Clean dry studio recording, minimal room ambience, consistent tempo, clear start and natural decay. One solo instrument part, not a full song or mix.`;
        }
        const tagString = bin.tags.join(", ");
        const vibe = lyricVibe && lyricVibe.trim() ? lyricVibe.trim() : getDefaultLyricVibe(bin);
        if (isInstrumental) {
            return `${bin.name} instrumental music recorded in ${year}. ${bin.description}. Rich analog warmth, vintage vinyl production, dynamic arrangement featuring ${tagString}. Instrumental only, no vocals, no singing.`;
        }
        const titleHook = albumTitle?.trim() ? ` Anthemic vocal chorus hook singing "${albumTitle.trim()}".` : "";
        return `${bin.name} vocal music recorded in ${year}. ${bin.description}. Rich analog warmth, vintage vinyl production, dynamic arrangement featuring ${tagString}.${titleHook} Lyrical themes: ${vibe}.`;
    }
    function buildAlbumCoverPrompt(bin, year, bandName, albumTitle, vibe) {
        const tagString = bin.tags.join(", ");
        const genreStyle = bin.type === "era" ? tagString : `${bin.name} (${tagString})`;
        const visualTheme = vibe && vibe.trim() ? vibe.trim() : getDefaultLyricVibe(bin);
        return `Authentic ${year} vinyl album cover art for ${bandName} - "${albumTitle}". Style: ${genreStyle}. Visual theme, atmosphere and aesthetic: ${visualTheme}. Featuring iconic period-accurate ${year} album jacket graphic design, distinctive typography displaying artist and album title, era-appropriate printing texture. 1:1 square record cover art.`;
    }
    function buildTourPosterPrompt(bin, year, bandName, albumTitle, vibe) {
        const tagString = bin.tags.join(", ");
        const genreStyle = bin.type === "era" ? tagString : `${bin.name} (${tagString})`;
        const visualTheme = vibe && vibe.trim() ? vibe.trim() : getDefaultLyricVibe(bin);
        return `Authentic ${year} vertical concert tour poster for headliner ${bandName} performing their album "${albumTitle}". Musical style: ${genreStyle}. Visual theme, atmosphere and aesthetic: ${visualTheme}. Featuring bold period-accurate ${year} band logo typography, striking gig flyer layout, screenprint paper texture and authentic music promotional art. High resolution 2:3 vertical concert poster.`;
    }
    return { GENRE_VOCABULARIES, ALBUM_VOCABULARIES, TRACK_VOCABULARIES, PRICES, CONDITIONS, pickBandName, pickAlbumTitle, pickTrackTitle, pickReleaseYear, pickPrice, pickCondition, getDefaultLyricVibe, buildSoundPrompt, buildAlbumCoverPrompt, buildTourPosterPrompt };
}
