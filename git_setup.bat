@echo off
git config user.name "cavineetkirodiwal"
git config user.email "vineetkirodiwal@gmail.com"
git remote remove origin
git remote add origin https://github.com/cavineetkirodiwal/dsv.git
git add -A
git commit -m "Initial commit"
git push -u origin master
echo Done!
git remote -v
git config user.name
git config user.email
