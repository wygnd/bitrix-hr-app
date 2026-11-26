FROM node:26-alpine AS build-stage
WORKDIR /app
COPY package*.json pnpm-lock.yaml ./

RUN npm install -g pnpm@10.32.1
RUN pnpm install --frozen-lockfile\

COPY . .
RUN pnpm run build

FROM nginx:stable-alpine AS prod-stage
COPY --from=build-stage /app/dist /app
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 8080

CMD [ "nginx", "-g", "daemon off;" ]