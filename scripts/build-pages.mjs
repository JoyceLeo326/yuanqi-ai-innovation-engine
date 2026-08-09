process.env.PUBLIC_MIRROR_OUTPUT = 'pages-dist'
process.env.PUBLIC_MIRROR_URL = 'https://joyceleo326.github.io/yuanqi-ai-innovation-engine'
process.env.PUBLIC_MIRROR_REPOSITORY_LINK = 'https://github.com/JoyceLeo326/yuanqi-ai-innovation-engine'
process.env.PUBLIC_MIRROR_PATH = '/yuanqi-ai-innovation-engine/'
process.env.PUBLIC_MIRROR_SOURCE_VISIBILITY = 'public'
process.env.PUBLIC_MIRROR_PORTFOLIO_COPY = 'false'
process.env.PUBLIC_MIRROR_NOJEKYLL = 'false'

await import('./build-public-mirror.mjs')
