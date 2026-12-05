#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
use clipador::{connect, create, list, update, Project};
use std::path::PathBuf;
use tauri::{Manager, State};

#[tauri::command]
fn projects(path: State<PathBuf>) -> Result<Vec<Project>, String> {
    list(&connect(&path)?)
}
#[tauri::command]
fn new_project(path: State<PathBuf>, name: String) -> Result<i64, String> {
    create(&connect(&path)?, &name)
}
#[tauri::command]
fn change_project(path: State<PathBuf>, id: i64, favorite: Option<bool>) -> Result<(), String> {
    update(&connect(&path)?, id, favorite)
}
fn main() {
    tauri::Builder::default()
        .setup(|app| {
            let dir = app.path().app_data_dir()?;
            std::fs::create_dir_all(&dir)?;
            app.manage(dir.join("catalog.sqlite3"));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            projects,
            new_project,
            change_project
        ])
        .run(tauri::generate_context!())
        .expect("Falha ao iniciar o Clipador");
}
