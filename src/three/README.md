# Three.js feature boundary

P1 installs the rendering dependencies but does not initialize WebGL or create
robot models. Later scene code belongs in dedicated Client Components and must
remain separate from page layout.
