/**
 * storageHelpers.js - Phase 2 Robust Persistence Layer using IndexedDB
 */

const DB_NAME = 'VisionBoardDB';
const DB_VERSION = 2;
const BOARDS_STORE = 'boards';

let dbPromise;

function getDBPromise() {
    if (!dbPromise) {
        if (typeof idb === 'undefined') {
            return Promise.reject(new Error('idb library not found'));
        }
        
        dbPromise = idb.openDB(DB_NAME, DB_VERSION, {
            upgrade(db, oldVersion, newVersion) {
                if (!db.objectStoreNames.contains(BOARDS_STORE)) {
                    const store = db.createObjectStore(BOARDS_STORE, { keyPath: 'id' });
                    store.createIndex('updatedAt', 'updatedAt');
                } else {
                    const store = db.transaction.objectStore(BOARDS_STORE);
                    if (!store.indexNames.contains('updatedAt')) {
                        store.createIndex('updatedAt', 'updatedAt');
                    }
                }
            },
        });
    }
    return dbPromise;
}

/**
 * Save a board to IndexedDB
 */
async function saveBoard(board) {
    try {
        const db = await getDBPromise();
        const updatedBoard = {
            ...board,
            updatedAt: new Date().toISOString()
        };
        await db.put(BOARDS_STORE, updatedBoard);
        return updatedBoard;
    } catch (error) {
        console.error('Failed to save board:', error);
        throw error;
    }
}

/**
 * Get all boards from IndexedDB
 */
async function getAllBoards() {
    try {
        const db = await getDBPromise();
        try {
            return await db.getAllFromIndex(BOARDS_STORE, 'updatedAt');
        } catch (e) {
            return await db.getAll(BOARDS_STORE);
        }
    } catch (error) {
        console.error('Failed to get boards:', error);
        return [];
    }
}

/**
 * Get a single board by ID
 */
async function getBoard(id) {
    try {
        const db = await getDBPromise();
        return await db.get(BOARDS_STORE, id);
    } catch (error) {
        console.error('Failed to get board:', error);
        return null;
    }
}

/**
 * Delete a board by ID
 */
async function deleteBoard(id) {
    try {
        const db = await getDBPromise();
        await db.delete(BOARDS_STORE, id);
        return true;
    } catch (error) {
        console.error('Failed to delete board:', error);
        return false;
    }
}

/**
 * Export board to JSON string
 */
function exportBoardToJSON(board) {
    return JSON.stringify(board);
}

/**
 * Import board from JSON string
 */
async function importBoardFromJSON(jsonString) {
    try {
        const board = JSON.parse(jsonString);
        if (!board.id || !board.name) throw new Error('Invalid board format');
        return await saveBoard(board);
    } catch (error) {
        console.error('Failed to import board:', error);
        throw error;
    }
}
