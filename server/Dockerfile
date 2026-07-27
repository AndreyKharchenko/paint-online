# Using an official Node.js base image
FROM node:22.22.0-alpine AS builder

# Working directory inside the container
WORKDIR /app

# Copying package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN yarn install

# Copying the rest of the application
COPY . .

# Build
RUN yarn build

FROM node:22.22.0-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./

RUN yarn install --production

COPY --from=builder /app/dist ./dist

RUN mkdir files

EXPOSE 5000

CMD ["node", "dist/main"]
