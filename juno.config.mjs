import { defineConfig } from "@junobuild/config";

/** @type {import('@junobuild/config').JunoConfig} */
export default defineConfig({
  satellite: {
    // allusion.be runs here as an Astro site on Juno (Internet Computer).
    // `juno deploy` runs the Astro build (predeploy) then uploads dist/.
    ids: {
      development: "<DEV_SATELLITE_ID>",
      production: "u4saf-bqaaa-aaaal-as2aq-cai",
    },
    hosting: {
      source: "dist",
      predeploy: ["npm run build"],
    },
    // Legacy pages from the pre-Astro site: permanent redirects to the matching section of the new one-pager.
    // Apply with `juno config apply`. NB: run it again after `juno hosting prune` — pruning the old files
    // drops the certification of these redirect paths (gateway 503) until the config is re-applied.
    storage: {
      redirects: [
        { source: "/about.html", location: "/", code: 301 },
        { source: "/contact.html", location: "/#contact", code: 301 },
        { source: "/ventures.html", location: "/#ventures", code: 301 },
        { source: "/infrastructure.html", location: "/#infra", code: 301 },
      ],
    },
  },
});
