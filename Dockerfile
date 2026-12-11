# University Course Management — Express REST API
FROM node:22-alpine

WORKDIR /app

# Эхлээд зөвхөн package файлуудыг хуулна → код өөрчлөгдсөн ч npm ci давхарга кешээс ирнэ
COPY package*.json ./
RUN npm ci --omit=dev

# Үлдсэн эх код (.dockerignore-д заасныг хасна: frontend, node_modules, .env ...)
COPY . .

ENV NODE_ENV=production \
    PORT=3000

EXPOSE 3000

# Root биш хэрэглэгчээр ажиллуулна (data/*.json руу бичих эрхтэй)
RUN chown -R node:node /app
USER node

CMD ["node", "server.js"]
