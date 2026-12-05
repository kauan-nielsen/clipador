use rusqlite::{params, Connection};
use serde::Serialize;
use std::path::Path;

#[derive(Debug, Serialize)]
pub struct Project {
    pub id: i64,
    pub name: String,
    pub favorite: bool,
    pub opened: i64,
}

pub fn connect(path: &Path) -> Result<Connection, String> {
    let db = Connection::open(path).map_err(error)?;
    let version: i64 = db
        .query_row("PRAGMA user_version", [], |row| row.get(0))
        .map_err(error)?;
    match version {
        0 => db
            .execute_batch(
                "BEGIN IMMEDIATE;
            CREATE TABLE IF NOT EXISTS projects(id INTEGER PRIMARY KEY, name TEXT NOT NULL,
            favorite INTEGER NOT NULL DEFAULT 0, opened INTEGER NOT NULL DEFAULT(unixepoch()));
            PRAGMA user_version=1; COMMIT;",
            )
            .map_err(error)?,
        1 => (),
        _ => return Err("Versão de catálogo incompatível.".into()),
    }
    Ok(db)
}

fn error(err: rusqlite::Error) -> String {
    err.to_string()
}

pub fn list(db: &Connection) -> Result<Vec<Project>, String> {
    let mut query = db
        .prepare("SELECT id,name,favorite,opened FROM projects ORDER BY opened DESC,id DESC")
        .map_err(error)?;
    let rows = query
        .query_map([], |r| {
            Ok(Project {
                id: r.get(0)?,
                name: r.get(1)?,
                favorite: r.get(2)?,
                opened: r.get(3)?,
            })
        })
        .map_err(error)?;
    rows.collect::<Result<Vec<_>, _>>().map_err(error)
}

pub fn create(db: &Connection, name: &str) -> Result<i64, String> {
    let name = name.trim();
    if name.is_empty() || name.chars().count() > 120 || name.chars().any(char::is_control) {
        return Err("Use um nome de 1 a 120 caracteres sem controles.".into());
    }
    db.execute("INSERT INTO projects(name) VALUES (?)", [name])
        .map_err(error)?;
    Ok(db.last_insert_rowid())
}

pub fn update(db: &Connection, id: i64, favorite: Option<bool>) -> Result<(), String> {
    let changed = match favorite {
        Some(value) => db.execute(
            "UPDATE projects SET favorite=? WHERE id=?",
            params![value, id],
        ),
        None => db.execute("UPDATE projects SET opened=unixepoch() WHERE id=?", [id]),
    }
    .map_err(error)?;
    if changed == 0 {
        return Err("Projeto inexistente.".into());
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn reopen_catalog() {
        let path = std::env::temp_dir().join(format!(
            "clipador-test-{}-{}.sqlite",
            std::process::id(),
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let db = connect(&path).unwrap();
        assert!(create(&db, "  ").is_err());
        let id = create(&db, " Entrevista d'água ").unwrap();
        update(&db, id, Some(true)).unwrap();
        drop(db);
        let db = connect(&path).unwrap();
        update(&db, id, None).unwrap();
        let projects = list(&db).unwrap();
        assert_eq!(projects.len(), 1);
        assert_eq!(projects[0].name, "Entrevista d'água");
        assert!(projects[0].favorite);
        assert!(update(&db, id + 1, None).is_err());
        drop(db);
        std::fs::remove_file(path).unwrap();
    }
}
