import type { Stage } from "../components/MyBadage";

export interface Project {
  id_project: number;
  name: string;
  project_phase: Stage;
}
