import "server-only";
import { cacheLife } from "next/cache";
import type { RowDataPacket } from "mysql2/promise";
import { DEFAULT_LOCALE } from "@/app/lib/locales";
import { getDbPool } from "@/app/lib/db";
import type { SupportedLocale } from "@/types/locale";
import type {
	Project,
	ProjectFeature,
	ProjectGithubRepoType,
	ProjectGithubRepository,
	ProjectImage,
	ProjectStatusColor,
	ProjectTechCategoryKey,
	ProjectTechnologyGroup,
} from "@/types/project";

interface ProjectRow extends RowDataPacket {
	id: number;
	slug: string;
	number: string;
	icon_key: string;
	status_color: ProjectStatusColor;
	preview_gradient: string;
	live_demo_url: string | null;
	github_repo_type: ProjectGithubRepoType | null;
	architecture_image_src: string | null;
	name: string;
	category: string;
	short_description: string;
	description: string;
	overview: string;
	status: string;
	role: string;
	duration: string;
	project_type: string;
	architecture_image_alt: string | null;
}

interface RepositoryRow extends RowDataPacket {
	project_id: number;
	title: string;
	url: string;
}

interface ImageRow extends RowDataPacket {
	project_id: number;
	src: string;
	alt: string;
}

interface FeatureRow extends RowDataPacket {
	project_id: number;
	icon_key: string;
	title: string;
	description: string;
}

interface TechnologyRow extends RowDataPacket {
	project_id: number;
	category_key: ProjectTechCategoryKey;
	name: string;
	icon_key: string;
}

async function queryProjectsByLocale(
	locale: SupportedLocale,
): Promise<Project[]> {
	const pool = getDbPool();

	const [projectRows] = await pool.query<ProjectRow[]>(
		`SELECT
			p.id,
			p.slug,
			p.number,
			p.icon_key,
			p.status_color,
			p.preview_gradient,
			p.live_demo_url,
			p.github_repo_type,
			p.architecture_image_src,
			COALESCE(pt.name, pt_fb.name) AS name,
			COALESCE(pt.category, pt_fb.category) AS category,
			COALESCE(pt.short_description, pt_fb.short_description) AS short_description,
			COALESCE(pt.description, pt_fb.description) AS description,
			COALESCE(pt.overview, pt_fb.overview) AS overview,
			COALESCE(pt.status, pt_fb.status) AS status,
			COALESCE(pt.role, pt_fb.role) AS role,
			COALESCE(pt.duration, pt_fb.duration) AS duration,
			COALESCE(pt.project_type, pt_fb.project_type) AS project_type,
			COALESCE(pt.architecture_image_alt, pt_fb.architecture_image_alt) AS architecture_image_alt
		FROM projects p
		LEFT JOIN project_translations pt
			ON pt.project_id = p.id AND pt.locale = ?
		LEFT JOIN project_translations pt_fb
			ON pt_fb.project_id = p.id AND pt_fb.locale = ?
		WHERE p.is_published = 1
			AND COALESCE(pt.project_id, pt_fb.project_id) IS NOT NULL
		ORDER BY p.display_order ASC, p.id ASC`,
		[locale, DEFAULT_LOCALE],
	);

	if (projectRows.length === 0) {
		return [];
	}

	const projectIds = projectRows.map((row) => row.id);
	const placeholders = projectIds.map(() => "?").join(", ");

	const [[repoRows], [imageRows], [featureRows], [techRows]] =
		await Promise.all([
			pool.query<RepositoryRow[]>(
				`SELECT project_id, title, url
				FROM project_repositories
				WHERE project_id IN (${placeholders})
				ORDER BY project_id ASC, display_order ASC, id ASC`,
				projectIds,
			),
			pool.query<ImageRow[]>(
				`SELECT
					pi.project_id,
					pi.src,
					COALESCE(pit.alt, pit_fb.alt, '') AS alt
				FROM project_images pi
				LEFT JOIN project_image_translations pit
					ON pit.image_id = pi.id AND pit.locale = ?
				LEFT JOIN project_image_translations pit_fb
					ON pit_fb.image_id = pi.id AND pit_fb.locale = ?
				WHERE pi.project_id IN (${placeholders})
				ORDER BY pi.project_id ASC, pi.display_order ASC, pi.id ASC`,
				[locale, DEFAULT_LOCALE, ...projectIds],
			),
			pool.query<FeatureRow[]>(
				`SELECT
					pf.project_id,
					pf.icon_key,
					COALESCE(pft.title, pft_fb.title) AS title,
					COALESCE(pft.description, pft_fb.description) AS description
				FROM project_features pf
				LEFT JOIN project_feature_translations pft
					ON pft.feature_id = pf.id AND pft.locale = ?
				LEFT JOIN project_feature_translations pft_fb
					ON pft_fb.feature_id = pf.id AND pft_fb.locale = ?
				WHERE pf.project_id IN (${placeholders})
					AND COALESCE(pft.feature_id, pft_fb.feature_id) IS NOT NULL
				ORDER BY pf.project_id ASC, pf.display_order ASC, pf.id ASC`,
				[locale, DEFAULT_LOCALE, ...projectIds],
			),
			pool.query<TechnologyRow[]>(
				`SELECT
					pt.project_id,
					pt.category_key,
					t.name,
					t.icon_key
				FROM project_technologies pt
				INNER JOIN technologies t ON t.id = pt.technology_id
				WHERE pt.project_id IN (${placeholders})
				ORDER BY
					pt.project_id ASC,
					FIELD(pt.category_key, 'frontend', 'backend', 'database', 'devops', 'other') ASC,
					pt.display_order ASC,
					t.id ASC`,
				projectIds,
			),
		]);

	const reposByProject = new Map<number, ProjectGithubRepository[]>();
	for (const row of repoRows) {
		const list = reposByProject.get(row.project_id) ?? [];
		list.push({ title: row.title, link: row.url });
		reposByProject.set(row.project_id, list);
	}

	const imagesByProject = new Map<number, ProjectImage[]>();
	for (const row of imageRows) {
		const list = imagesByProject.get(row.project_id) ?? [];
		list.push({ src: row.src, alt: row.alt });
		imagesByProject.set(row.project_id, list);
	}

	const featuresByProject = new Map<number, ProjectFeature[]>();
	for (const row of featureRows) {
		const list = featuresByProject.get(row.project_id) ?? [];
		list.push({
			iconKey: row.icon_key,
			title: row.title,
			description: row.description,
		});
		featuresByProject.set(row.project_id, list);
	}

	const techGroupsByProject = new Map<number, ProjectTechnologyGroup[]>();
	for (const row of techRows) {
		const groups = techGroupsByProject.get(row.project_id) ?? [];
		let group = groups.find((item) => item.categoryKey === row.category_key);
		if (!group) {
			group = { categoryKey: row.category_key, data: [] };
			groups.push(group);
		}
		group.data.push({ name: row.name, iconKey: row.icon_key });
		techGroupsByProject.set(row.project_id, groups);
	}

	return projectRows.map((row) => {
		const repos = reposByProject.get(row.id) ?? [];
		const images = imagesByProject.get(row.id) ?? [];
		const features = featuresByProject.get(row.id) ?? [];

		return {
			slug: row.slug,
			number: row.number,
			name: row.name,
			category: row.category,
			shortDescription: row.short_description,
			description: row.description,
			overview: row.overview,
			status: row.status,
			statusColor: row.status_color,
			iconKey: row.icon_key,
			role: row.role,
			duration: row.duration,
			type: row.project_type,
			keyFeatures: features.length > 0 ? features : undefined,
			technologies: techGroupsByProject.get(row.id) ?? [],
			preview: row.preview_gradient,
			images: images.length > 0 ? images : undefined,
			systemArchitecture: row.architecture_image_src
				? {
						src: row.architecture_image_src,
						alt: row.architecture_image_alt ?? row.name,
					}
				: undefined,
			href: row.live_demo_url,
			github:
				row.github_repo_type && repos.length > 0
					? {
							type: row.github_repo_type,
							repository: repos,
						}
					: undefined,
		};
	});
}

export async function getCachedProjects(
	locale: SupportedLocale,
): Promise<Project[]> {
	"use cache";
	cacheLife({
		stale: 1800, // 30 minutes
		revalidate: 3600, // 1 hour
		expire: 86400, // 24 hours
	});

	return queryProjectsByLocale(locale);
}
