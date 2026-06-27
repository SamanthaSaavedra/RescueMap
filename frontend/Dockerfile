FROM node:20-alpine

WORKDIR /app

COPY package.json tsconfig.json tsconfig.node.json vite.config.ts tailwind.config.ts postcss.config.cjs ./
COPY public ./public
COPY src ./src

RUN npm install

EXPOSE 5173

CMD ["npm", "run", "dev"]