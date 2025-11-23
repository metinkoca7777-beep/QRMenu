FROM node:20-alpine
WORKDIR /app
COPY ../../package.json ../../turbo.json ../../tsconfig.base.json ./
COPY ./package.json ./
RUN npm install
COPY . .
RUN npm run build || true
CMD ["npm", "run", "start"]
