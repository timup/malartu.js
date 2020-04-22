#!/bin/sh
docker build --squash --compress -t docker.pkg.github.com/malartu-platform/malartu.js/staging:latest -f jenkins/staging/staging.Dockerfile .

docker push docker.pkg.github.com/malartu-platform/malartu.js/staging:latest