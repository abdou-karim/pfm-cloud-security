FROM node:20-alpine

WORKDIR /app

# Création un utilisateur non-root dédié
RUN addgroup -g 10001 -S app && adduser -S -D -u 10001 -G app app

COPY package*.json ./
RUN npm ci --omit=dev

COPY server.js ./

USER app
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "server.js"]
