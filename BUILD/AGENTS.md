# Working on Sharamoff

- Edit source files in `SRC/` and update `BUILD/` with the tasks in `gulpfile.js`. See [README.md](README.md) for assets that Gulp leaves in place.
- Open or change case directories whose names start with `_` only when explicitly asked. Source partials such as `_function.js` and `_content-projects.scss` are part of the regular editing workflow.
- Preview locally with `npx gulp` and its built-in BrowserSync server. For checks without a server, run `npx gulp build` or the task that handles the changed files. Keep the existing `BUILD/` contents during routine edits because the current build cannot restore every file or directory there.
- The large portfolio tiles use `.tile-project`, `.project-link`, and `.project-info`. Each description has its own `<template>` in `SRC/index.html`, and the tiles share one Project Info dialog. Use the corresponding `.project-link` as the destination for the dialog’s visit button. Keep descriptions in the order project name, project type, Brief, and My role. Include only confirmed contributions.
- When changing the tiles or dialog, check mouse, keyboard, and touch interaction, including narrow screens and landscape orientation. When changing URLs, check canonical URLs, links, and the sitemap. Verify `.htaccess` redirects on Apache/Plesk by checking the response status and `Location` header. BrowserSync serves the build files directly.
- Publish files or change Plesk settings only on request. `www.sharamoff.com` and `mg.sharamoff.com` have separate document roots and redirect rules.
