#!/bin/sh
docker build --squash --compress -t registry.gitlab.com/malartu-admin/malartu.js/staging:latest  -f jenkins/staging/staging.Dockerfile .

docker push registry.gitlab.com/malartu-admin/malartu.js/staging:latest