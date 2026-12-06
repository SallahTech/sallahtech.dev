import { collection, config, fields } from "@keystatic/core";

/**
 * Keystatic: the writing editor at /keystatic.
 *
 * - Locally (`yarn dev`) it saves straight to content/articles on your disk.
 * - On the live site it signs you in with GitHub and commits each post to the repo,
 *   which triggers a Vercel deploy. That switches on once the GitHub app env vars
 *   are set (NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG and friends). See README.
 */
const useGitHub =
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github" ||
  Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG);
export default config({
  storage:
    useGitHub
      ? {
          kind: "github",
          // TODO: change if your repo has a different name
          repo: { owner: "SallahTech", name: "sallahtech.dev" },
          branchPrefix: "keystatic/",
        }
      : { kind: "local" },

  ui: {
    brand: { name: "sallah.tech" },
  },

  collections: {
    articles: collection({
      label: "Articles",
      slugField: "title",
      path: "content/articles/*",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["title", "date"],
      schema: {
        title: fields.slug({
          name: { label: "Title" },
          slug: { label: "URL", description: "The address of the post, e.g. linter-that-never-ran" },
        }),
        date: fields.date({
          label: "Date",
          defaultValue: { kind: "today" },
          validation: { isRequired: true },
        }),
        summary: fields.text({
          label: "Summary",
          description: "One or two sentences. Shown in lists and link previews.",
          multiline: true,
          validation: { length: { min: 20, max: 220 } },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          itemLabel: (props) => props.value,
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Drafts only show when you run the site locally.",
          defaultValue: true,
        }),
        content: fields.markdoc({
          label: "Content",
          extension: "md",
          options: {
            image: {
              directory: "public/articles",
              publicPath: "/articles/",
            },
          },
        }),
      },
    }),
  },
});
