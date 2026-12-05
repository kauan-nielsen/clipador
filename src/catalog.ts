import { invoke } from "@tauri-apps/api/core";

export interface Project {
  id: number;
  name: string;
  favorite: boolean;
  opened: number;
}
export const listProjects = () => invoke<Project[]>("projects");
export const createProject = (name: string) =>
  invoke<number>("new_project", { name });
export const openProject = (id: number) =>
  invoke<void>("change_project", { id, favorite: null });
export const setFavorite = (id: number, favorite: boolean) =>
  invoke<void>("change_project", { id, favorite });
