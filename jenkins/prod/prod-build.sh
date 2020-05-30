#!/bin/sh
docker build --squash --compress -t registry.gitlab.com/malartu-admin/malartu.js/prod:latest  -f jenkins/prod/prod.Dockerfile .

docker push registry.gitlab.com/malartu-admin/malartu.js/prod:latest