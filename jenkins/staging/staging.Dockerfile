FROM alpine:latest

RUN apk add --no-cache git bash inotify-tools nodejs yarn && apk update
RUN yarn global add ember-cli@3.17.0

WORKDIR /app

ENV DEPLOY_TARGET=${DEPLOY_TARGET}

COPY . /app  
RUN yarn install
RUN yarn build

# reloacte to proper dir
# COPY /app/dist /app
CMD /bin/bash