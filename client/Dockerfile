# Stage 1 - build
# Using an official Node.js base image
FROM node:22.22.0-alpine AS build

# Working directory inside the container
WORKDIR /app

# Copying package.json
COPY package.json /app

# Install dependencies
RUN yarn install

# Copying the rest of the application
COPY . .

ARG REACT_APP_API_BASE_URL
ARG REACT_APP_WEBSOCKET_BASE_URL

ENV REACT_APP_API_BASE_URL=$REACT_APP_API_BASE_URL
ENV REACT_APP_WEBSOCKET_BASE_URL=$REACT_APP_WEBSOCKET_BASE_URL

# Build
RUN yarn build

# Stage 2 - final
FROM nginx:alpine

COPY --from=build /app/build /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]