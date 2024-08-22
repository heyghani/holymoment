#!/bin/bash
echo_time() {
    date +"[%Y-%m-%d_%H:%M] $(printf "%s " "$@" | sed 's/%/%%/g')"
}

# move to folder
cd ~/src

# Pull the latest changes from the git repository
# git reset --hard
git clean -df
git checkout .
git fetch --all --prune
latestTag=$(git describe --tags `git rev-list --tags --max-count=1`)

echo_time "getting latest update"
echo_time "latest Tag : "$latestTag
git pull origin main

# update / install npm dependencies
echo_time "installing npm depedencies"
npm install

# build app
echo_time "build app"
npm run build

echo_time "deployed"
pm2 restart ecosystem.config.js