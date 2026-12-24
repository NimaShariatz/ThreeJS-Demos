- Helix with ThreeJS
- Mountains
- Both in a page



# gh-pages
- yarn add -D gh-pages
- base: '/ThreeJS-Demos/',
- add <HashRouter> to main.tsx
- "deploy": "yarn build && copy dist\\index.html dist\\404.html && gh-pages -d dist",
- yarn deploy