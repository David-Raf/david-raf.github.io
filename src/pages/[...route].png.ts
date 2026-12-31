import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { generateOgImage } from "../utils/generateOgImage";
import { SITE_TITLE, SITE_DESCRIPTION } from "../consts";
import projectsData from "../data/projects.json";

export async function getStaticPaths() {
    const posts = await getCollection('blog');

    // Base static pages
    const staticPages = [
        { params: { route: 'og' }, props: { title: SITE_TITLE, subtitle: SITE_DESCRIPTION } },
        { params: { route: 'about' }, props: { title: 'About', subtitle: SITE_TITLE } },
        { params: { route: 'coursework' }, props: { title: 'Relevant Coursework', subtitle: SITE_TITLE } },
        { params: { route: 'research' }, props: { title: 'Research', subtitle: SITE_TITLE } },
        { params: { route: 'projects' }, props: { title: 'Projects', subtitle: SITE_TITLE } },
        { params: { route: 'experience' }, props: { title: 'Experience', subtitle: SITE_TITLE } },
        { params: { route: 'photos' }, props: { title: 'Photos', subtitle: SITE_TITLE } },
        { params: { route: 'blog' }, props: { title: 'Journal', subtitle: SITE_TITLE } },
    ];

    // Dynamic blog posts
    const blogPages = posts.map((post) => ({
        params: { route: `blog/${post.id}` },
        props: { title: post.data.title, subtitle: 'Journal Entry' },
    }));

    const projectPages = (projectsData as { id: string; title: string }[]).map((project) => ({
        params: { route: `projects/${project.id}` },
        props: { title: project.title, subtitle: 'Project' },
    }));

    return [...staticPages, ...blogPages, ...projectPages];
}

export const GET: APIRoute = async ({ props }) => {
    const safeTitle = (props.title as string).replace(/&/g, 'and');
    return new Response(await generateOgImage(safeTitle, props.subtitle as string), {
        headers: { "Content-Type": "image/png" },
    });
};
