// Site-wide switches. Edit these, commit, and the site redeploys.

// Slide links stay hidden until every deck has been checked for kids' names and photos
// and its sharing is set to "Anyone with the link can view". Then set this to true.
export const SHOW_SLIDE_LINKS = true;

// Comments (Cusdis): anyone can comment without signing in; you approve comments in the Cusdis dashboard.
// Sign up free at https://cusdis.com, add a website, open "Embed Code" and paste the data-app-id here.
export const CUSDIS_APP_ID = '';

// (Old) Comments via Giscus, kept for reference. Fill these in from https://giscus.app after enabling Discussions
// on the repo and installing the giscus app. Until repoId is filled, the comment box
// shows a short "coming soon" note instead.
export const GISCUS = {
  repo: 'cocoj1115/promise-center-26fall',
  repoId: '',
  category: 'Comments',
  categoryId: '',
};
