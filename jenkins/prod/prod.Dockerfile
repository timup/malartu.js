FROM alpine:latest

RUN apk add --no-cache git bash inotify-tools nodejs yarn && apk update

ENV DEPLOY_TARGET=production

RUN echo $DEPLOY_TARGET

RUN yarn global add ember-cli@3.23.0

WORKDIR /app



COPY . /app  
RUN yarn install
RUN yarn build

CMD ["sleep", "infinity"]