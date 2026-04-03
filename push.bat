@echo off
echo === Setting Git Config ===
git config user.name "cavineetkirodiwal"
git config user.email "vineetkirodiwal@gmail.com"

echo === Checking Remote ===
git remote -v

echo === Adding Files ===
git add -A

echo === Committing ===
git commit -m "Push site to GitHub"

echo === Pushing to GitHub ===
git push -u origin master

echo === Done ===
