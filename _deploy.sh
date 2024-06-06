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

docker stop $(docker ps -q --filter ancestor=hw-fe)

docker build --no-cache -t hw-moment-fe-dev .

docker run -d -p 4000:3000 --name hw-fe hw-moment-fe-dev

echo_time "Done"