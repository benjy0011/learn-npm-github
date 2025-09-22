# NPM GitHub Registry

This repo is about my findings on hosting my own react components on GitHub NPM Registry. Feel free to correct me.


## Setup
Project initialization: 
```
npm init
npm install --save-dev react react-dom typescript @types/react @types/react-dom
```

This will initiate the project with React + Typescript (Typescript is better for writing a code base/library). And your file structure will look something like:


```
your-project
├── package.json
├── tsconfig.json
└── src
    ├── ExampleComponent.tsx
    └── index.ts 
```

Make sure these fields are included inside `package.json`:
```
"scripts": {
	"build": "tsc -p tsconfig.json",
	"prepare": "npm run build"
},
"main": "dist/index.js",
"types": "dist/index.d.ts",
"files": ["dist"],

"name": "@your-github-username/example-component-lib",
"version": "1.0.0",
"main": "dist/index.js",
"types": "dist/index.d.ts",
"repository": {
	"type": "git",
	"url": "https://github.com/your-github-username/example-component-lib.git"
},
"publishConfig": {
	"registry": "https://npm.pkg.github.com/"
}

// rest of deps/devDeps/peerDeps, etc...

```

## Publishing

### Option A (`.npmrc`)
In the root of your project, create the `.npmrc` file:
```
@your-github-username:registry=https://npm.pkg.github.com/
//npm.pkg.github.com/:_authToken=YOUR_PERSONAL_ACCESS_TOKEN
```
To generate a **Personal Access Token (PAT)** in GitHub:

-   Go to _Settings → Developer settings → Personal access tokens_
    
-   Make sure the token has at least **`write:packages`** scope (also `read:packages` if you want others to consume), and possibly `repo` if private repos.

Then, in terminal enter
```
npm publish
```


### Option B (cli login)
In terminal, enter
```
npm login --scope=@your-github-username --registry=https://npm.pkg.github.com
```
then paste your key *(refer to option A)* when prompted.



Then, in terminal enter
```
npm publish
```

## Usage

In another project, enter
```
npm install @your-github-username/your-lib-repo@version
``` 

Example:
```
npm install @benjy0011/learn-npm-github@1.0.0
```

## Note
For this repo, I have three different kinds of `<Button />` with different naming. 

1. `<SimpleButton />`
	- A simple button written on pure TSX.
2. `<BTN />`
	- A button exported from **Shadcn**, a tailwind-css based react component library.
	- The styling of this button is not exported as tailwind css will interfere with existing project's root css. Will require the project that imported this button to have their own tailwind css configured.
3. `<AntBTN />`
	- A button exported from **AntD**, another react component library. But this library's styling is done by inline-css, so it can be integrated seamlessly. The only drawback is it required the whole AntD library to be downloaded, which might increase memory overhead.
