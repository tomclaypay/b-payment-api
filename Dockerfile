FROM node:18-alpine

RUN mkdir -p /nestjs
WORKDIR /nestjs

# Build
COPY ./src ./src
COPY ./nest-cli.json .
COPY ./tsconfig.build.json .
COPY ./tsconfig.json .
COPY package.json .

RUN npm i

RUN npm run build

# Run
CMD ["node", "dist/main"]
