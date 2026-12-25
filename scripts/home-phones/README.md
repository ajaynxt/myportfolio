# Homepage phones

`main.js` holds the two scenes (`day` is the ring of six phones, `night` is the large phone), `phone.js` the phone model and its screens.
They are bundled with three.js into `/home-phones.js`, which `/home.js` loads only when a scene is close to the screen.

    npm install --no-save three@0.188 esbuild
    npx esbuild scripts/home-phones/main.js --bundle --minify --format=esm --target=es2020 --outfile=home-phones.js

The still pictures in `/assets/phones/{day,night}-{wide,slim}.webp` show until the scene is ready, and instead of it when WebGL is missing or less motion is asked for.
