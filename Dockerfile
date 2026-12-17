# 開発・検査用のコンテナ（版は .nvmrc と同じにする。ずれは make check が止める）
FROM node:26.15.0-trixie-slim

WORKDIR /app

# 部品はロックファイルのとおりに入れる（npm ci）
COPY package.json package-lock.json .npmrc ./
RUN npm ci

COPY . .

EXPOSE 3000
CMD ["npm", "run", "dev"]
