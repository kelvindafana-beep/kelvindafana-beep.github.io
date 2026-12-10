# Publish this portfolio with GitHub Pages

This package contains the complete static portfolio, including the project images and three videos. Extract the ZIP before using it.

1. Create a free GitHub account if you do not have one, then install GitHub Desktop from https://desktop.github.com and sign in.
2. In GitHub Desktop, choose File > New repository. Name it YOUR-USERNAME.github.io, replacing YOUR-USERNAME with your actual GitHub username in lowercase. Create the repository in a location you can find.
3. Choose Repository > Show in Explorer (or Show in Finder on a Mac). Copy every file and the assets folder from the extracted ZIP into that repository folder. index.html should be directly inside the repository folder, alongside the assets folder. Preserve every folder inside assets.
4. Return to GitHub Desktop. Enter Add portfolio as the summary and click Commit to main.
5. Click Publish repository. Uncheck Keep this code private, select your personal account, and click Publish Repository. This makes the website source and its media public.
6. Choose Repository > View on GitHub. In your browser, open Settings > Pages. Under Build and deployment, set Source to Deploy from a branch, Branch to main, and Folder to /(root). Click Save.
7. Wait for publication (GitHub says this can take up to 10 minutes). Settings > Pages will display your live website link, normally https://YOUR-USERNAME.github.io/.

GitHub stores your files in a repository (a project folder). A commit is a saved set of changes. Pushing or publishing sends those changes from your computer to GitHub. Pages turns the website files into the live website.

To update your site later, edit or replace the files in the repository folder, commit the changes in GitHub Desktop, then click Push origin. Pages republishes the update automatically.

The empty .nojekyll file tells GitHub to publish these ready-made website files directly. No build system is needed. The ZIP itself is a download package; extract and publish its contents.

Official instructions:
- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/desktop/overview/creating-your-first-repository-using-github-desktop
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
