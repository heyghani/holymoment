#!/bin/bash

echo_time() {
    date +"[%Y-%m-%d_%H:%M] $(printf "%s " "$@" | sed 's/%/%%/g')"
}

cd ~/src

git clean -df
git checkout .
git fetch --all --prune
latestTag=$(git describe --tags `git rev-list --tags --max-count=1`)

echo_time "getting latest update"
echo_time "latest Tag : "$latestTag
git pull origin develop


echo_time "Building docker now"

docker compose stop

COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker compose build --no-cache

docker compose up -d

echo_time "Done"