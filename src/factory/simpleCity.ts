import * as THREE from "three";
import type { StrcutureType, SongType } from "@/types";
import type { ICity } from "./cityFactory";

/**
 * ============================================================
 * SIMPLE CITY CONSTRUCTION RULES
 * ============================================================
 *
 * HIERARCHY:
 *   City → Districts (genres) → Blocks (artists) → Buildings (songs)
 *
 * LAYOUT:
 *   - Districts are placed in a grid, 3 per row (DISTRICTS_PER_ROW)
 *   - Each district has a fixed slot size, regardless of content
 *   - Within a district, artist blocks are placed in a 3×3 grid (ARTISTS_PER_ROW)
 *   - Within a block, song buildings are placed in a row grid (BUILDINGS_PER_ROW)
 *   - If a district has fewer than 9 artists, remaining slots are empty land
 *
 * POSITIONING:
 *   building.x = districtOffsetX + blockOffsetX + songOffsetX
 *   building.z = districtOffsetZ + blockOffsetZ + songOffsetZ
 *   building.y = height / 2  (so bottom sits on ground plane at y=0)
 *
 * SIZING:
 *   - Building width/depth: fixed (BUILDING_WIDTH)
 *   - Building height: song.hoursListened / PLAY_COUNT_SCALE
 *   - Block footprint: BUILDINGS_PER_ROW * BUILDING_SPACING
 *   - District footprint: ARTISTS_PER_ROW * (BLOCK_SIZE + BLOCK_GAP)
 *
 * GROUND PLANE:
 *   - Dynamically sized based on number of districts
 *   - planeWidth  = cols * DISTRICT_SIZE
 *   - planeDepth  = rows * DISTRICT_SIZE
 *
 * COLORS:
 *   - Each building gets its artist's color (from Deezer album art extraction)
 *
 * FUTURE EXTENSIONS:
 *   - Parks in empty block slots
 *   - Roads between districts
 *   - Cranes for newly discovered artists
 *   - Ground coloring per district
 * ============================================================
 */

// --- CONSTANTS ---
const BUILDING_WIDTH = 4;       // footprint of one song building
const BUILDING_SPACING = 6;     // center-to-center gap between buildings
const BUILDINGS_PER_ROW = 3;

const BLOCK_GAP = 8;            // gap between artist blocks
const ARTISTS_PER_ROW = 3;
const MAX_ARTISTS_PER_DISTRICT = 9;

const PLAY_COUNT_SCALE = 2;     // smaller = taller buildings
const DISTRICTS_PER_ROW = 3;
const DISTRICT_PADDING = 20;    // breathing room between districts

// Derived sizes
const BLOCK_SIZE = BUILDINGS_PER_ROW * BUILDING_SPACING;
const DISTRICT_SIZE = ARTISTS_PER_ROW * (BLOCK_SIZE + BLOCK_GAP) + DISTRICT_PADDING;

// --- BUILDING CREATOR ---
function createBuilding(
    song: SongType,
    color: string,
    x: number,
    z: number,
    artistName: string,
    genre: string
): THREE.Mesh {
    const height = Math.max(song.hoursListened / PLAY_COUNT_SCALE, 4); // min height of 4
    const geo = new THREE.BoxGeometry(BUILDING_WIDTH, height, BUILDING_WIDTH);
    const mat = new THREE.MeshStandardMaterial({ color });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, height / 2, z);
    mesh.userData = {
        type: "building",
        song: song.name,
        album: song.album,
        artist: artistName,
        genre,
        playCount: song.playCount,
        hoursListened: song.hoursListened,
    };
    return mesh;
}

// --- GROUND PLANE CREATOR ---
// Sizes and centers the ground based on the real bounding box of the city.
function createGround(
    minX: number,
    maxX: number,
    minZ: number,
    maxZ: number
): THREE.Mesh {
    const margin = 20;
    const width = (maxX - minX) + margin * 2;
    const depth = (maxZ - minZ) + margin * 2;
    const centerX = (minX + maxX) / 2;
    const centerZ = (minZ + maxZ) / 2;

    const geo = new THREE.PlaneGeometry(width, depth);
    const mat = new THREE.MeshStandardMaterial({ color: "#c8b89a" });
    const ground = new THREE.Mesh(geo, mat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(centerX, 0, centerZ);
    return ground;
}

// --- MAIN CITY GENERATOR ---
export class SimpleCity implements ICity {
    generateCity(data: StrcutureType[]): THREE.Mesh[] {
        const buildings: THREE.Mesh[] = [];

        // Track the bounding box of all buildings for ground sizing
        let minX = Infinity, maxX = -Infinity;
        let minZ = Infinity, maxZ = -Infinity;

        // Generate buildings district by district
        data.forEach((district, districtIdx) => {
            // District position on world grid
            const districtCol = districtIdx % DISTRICTS_PER_ROW;
            const districtRow = Math.floor(districtIdx / DISTRICTS_PER_ROW);
            const districtX = districtCol * DISTRICT_SIZE;
            const districtZ = districtRow * DISTRICT_SIZE;

            // Cap artists per district
            const artists = district.artist.slice(0, MAX_ARTISTS_PER_DISTRICT);

            artists.forEach((artist, artistIdx) => {
                // Block position within district
                const blockCol = artistIdx % ARTISTS_PER_ROW;
                const blockRow = Math.floor(artistIdx / ARTISTS_PER_ROW);
                const blockX = districtX + blockCol * (BLOCK_SIZE + BLOCK_GAP);
                const blockZ = districtZ + blockRow * (BLOCK_SIZE + BLOCK_GAP);

                artist.songs.forEach((song, songIdx) => {
                    // Building position within block
                    const col = songIdx % BUILDINGS_PER_ROW;
                    const row = Math.floor(songIdx / BUILDINGS_PER_ROW);
                    const x = blockX + col * BUILDING_SPACING;
                    const z = blockZ + row * BUILDING_SPACING;

                    // Update bounding box (account for building footprint)
                    minX = Math.min(minX, x - BUILDING_WIDTH / 2);
                    maxX = Math.max(maxX, x + BUILDING_WIDTH / 2);
                    minZ = Math.min(minZ, z - BUILDING_WIDTH / 2);
                    maxZ = Math.max(maxZ, z + BUILDING_WIDTH / 2);

                    buildings.push(
                        createBuilding(song, artist.color, x, z, artist.name, district.genre)
                    );
                });
            });
        });

        // Fallback bounds if there are no buildings
        if (!isFinite(minX)) {
            minX = 0; maxX = 0; minZ = 0; maxZ = 0;
        }

        const ground = createGround(minX, maxX, minZ, maxZ);

        // Ground first, then buildings
        return [ground, ...buildings];
    }
}
