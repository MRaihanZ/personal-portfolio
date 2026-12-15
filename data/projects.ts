import type { Project } from "@/types/project";

import { subcommerce } from "./subcommerce";
import { applylog } from "./applylog";
import { personalPortfolio } from "./personal-portfolio";

export const projects: Project[] = [subcommerce, applylog, personalPortfolio];
