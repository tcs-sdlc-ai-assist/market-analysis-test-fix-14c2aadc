FROM node:22-alpine
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN chown -R appuser:appgroup /app

EXPOSE 3001

USER appuser
CMD ["npm", "run", "dev"]
