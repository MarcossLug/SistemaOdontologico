FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

FROM node:18-alpine
RUN apk add --no-cache dumb-init
WORKDIR /app
COPY --from=builder /app ./
EXPOSE 3000
ENTRYPOINT ["dumb-init", "--"]
CMD ["npx", "ts-node", "app.ts"]