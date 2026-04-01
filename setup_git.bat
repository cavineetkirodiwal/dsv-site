@echo off
git config user.name "cavineetkirodiwal"
git config user.email "vineetkirodiwal@gmail.com"
git remote remove origin
git remote add origin https://github.com/cavineetkirodiwal/dsv.git
echo Git configuration updated:
git config user.name
git config user.email
git remote -v
