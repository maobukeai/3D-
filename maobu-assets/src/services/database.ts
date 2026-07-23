import initSqlJs, { type Database } from 'sql.js';

export class DatabaseService {
  private db: Database | null = null;
  private initialized = false;

  async initialize(dbPath?: ArrayBuffer): Promise<void> {
    if (this.initialized) return;

    const SQL = await initSqlJs({
      locateFile: (file: string) => `https://sql.js.org/dist/${file}`
    });

    if (dbPath) {
      this.db = new SQL.Database(dbPath);
    } else {
      this.db = new SQL.Database();
    }

    this.createTables();
    this.initialized = true;
  }

  private createTables(): void {
    if (!this.db) throw new Error('Database not initialized');

    this.db.run(`
      CREATE TABLE IF NOT EXISTS assets (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        file_path TEXT NOT NULL,
        file_type TEXT NOT NULL,
        thumbnail_path TEXT,
        tags TEXT DEFAULT '[]',
        metadata TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS tags (
        id TEXT PRIMARY KEY,
        name TEXT UNIQUE NOT NULL,
        color TEXT NOT NULL,
        asset_count INTEGER DEFAULT 0
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS libraries (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        root_path TEXT NOT NULL,
        asset_count INTEGER DEFAULT 0,
        last_scan_at INTEGER
      )
    `);

    this.db.run(`
      CREATE INDEX IF NOT EXISTS idx_assets_file_type ON assets(file_type)
    `);

    this.db.run(`
      CREATE INDEX IF NOT EXISTS idx_assets_name ON assets(name)
    `);
  }

  insertAsset(asset: any): void {
    if (!this.db) throw new Error('Database not initialized');

    this.db.run(
      `INSERT OR REPLACE INTO assets 
       (id, name, file_path, file_type, thumbnail_path, tags, metadata, created_at, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        asset.id,
        asset.name,
        asset.filePath,
        asset.fileType,
        asset.thumbnailPath || null,
        JSON.stringify(asset.tags),
        JSON.stringify(asset.metadata),
        asset.createdAt,
        asset.updatedAt,
      ]
    );
  }

  getAllAssets(): any[] {
    if (!this.db) throw new Error('Database not initialized');

    const stmt = this.db.prepare('SELECT * FROM assets');
    const assets: any[] = [];

    while (stmt.step()) {
      const row = stmt.getAsObject();
      assets.push({
        ...row,
        tags: JSON.parse(row.tags as string),
        metadata: JSON.parse(row.metadata as string),
      });
    }
    stmt.free();

    return assets;
  }

  searchAssets(query: string): any[] {
    if (!this.db) throw new Error('Database not initialized');

    const stmt = this.db.prepare(
      'SELECT * FROM assets WHERE name LIKE ? OR file_path LIKE ?'
    );
    const searchTerm = `%${query}%`;
    stmt.bind([searchTerm, searchTerm]);

    const assets: any[] = [];
    while (stmt.step()) {
      const row = stmt.getAsObject();
      assets.push({
        ...row,
        tags: JSON.parse(row.tags as string),
        metadata: JSON.parse(row.metadata as string),
      });
    }
    stmt.free();

    return assets;
  }

  deleteAsset(id: string): void {
    if (!this.db) throw new Error('Database not initialized');
    this.db.run('DELETE FROM assets WHERE id = ?', [id]);
  }

  insertTag(tag: any): void {
    if (!this.db) throw new Error('Database not initialized');

    this.db.run(
      'INSERT OR REPLACE INTO tags (id, name, color, asset_count) VALUES (?, ?, ?, ?)',
      [tag.id, tag.name, tag.color, tag.assetCount]
    );
  }

  getAllTags(): any[] {
    if (!this.db) throw new Error('Database not initialized');

    const stmt = this.db.prepare('SELECT * FROM tags ORDER BY name');
    const tags: any[] = [];

    while (stmt.step()) {
      tags.push(stmt.getAsObject());
    }
    stmt.free();

    return tags;
  }

  insertLibrary(library: any): void {
    if (!this.db) throw new Error('Database not initialized');

    this.db.run(
      'INSERT OR REPLACE INTO libraries (id, name, root_path, asset_count, last_scan_at) VALUES (?, ?, ?, ?, ?)',
      [library.id, library.name, library.rootPath, library.assetCount, library.lastScanAt]
    );
  }

  getAllLibraries(): any[] {
    if (!this.db) throw new Error('Database not initialized');

    const stmt = this.db.prepare('SELECT * FROM libraries');
    const libraries: any[] = [];

    while (stmt.step()) {
      libraries.push(stmt.getAsObject());
    }
    stmt.free();

    return libraries;
  }

  saveToFile(): Uint8Array {
    if (!this.db) throw new Error('Database not initialized');
    return this.db.export();
  }

  close(): void {
    if (this.db) {
      this.db.close();
      this.db = null;
      this.initialized = false;
    }
  }
}

export const dbService = new DatabaseService();
