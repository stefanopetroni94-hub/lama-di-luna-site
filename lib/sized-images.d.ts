// lib/sized-images.json is made by scripts/make-sizes.mjs before every build and is not in git.
// This line lets tsc run on a fresh checkout, before the first build has made the file.
declare module "*/sized-images.json"
