// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]


use tauri::Manager;

fn  add_mask(mask_type: String) -> String {
    println!("Adding mask of type: {}", mask_type);
    format!("Mask '{}' added!", mask_type)
}

fn main() {
    tauri::Builder::default()
    .invoke_handler(tauri::generate_handler![add_mask])
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}
