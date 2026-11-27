import type { Project } from "../../types/content";
import { frameNo9 } from "./frame-no-9";
import { laserlab } from "./laserlab";
import { petra } from "./petra";
import { pixardia } from "./pixardia";

/** Display order on the home page. Add a new project file and list it here. */
export const projects: Project[] = [pixardia, frameNo9, laserlab, petra];
