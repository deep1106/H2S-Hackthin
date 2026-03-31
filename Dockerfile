# Build stage
FROM node:20-slim AS build
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy source files and build
COPY . .
RUN npm run build

# Serve stage
FROM nginx:stable-alpine
# Copy the built files from the build stage to nginx's serve directory
COPY --from=build /app/dist /usr/share/nginx/html

# Cloud Run defaults to port 8080, so we configure nginx to listen there
RUN sed -i 's/listen \(.*\)80;/listen 8080;/g' /etc/nginx/conf.d/default.conf

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
