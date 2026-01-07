#!/bin/bash
# Git 저장소 초기화 및 커밋 스크립트

cd "/c/Users/bohoo/OneDrive/바탕 화면/vibe-coding/netflix"

# Git 저장소 초기화
git init

# 파일 추가
git add index.html style.css script.js .gitignore

# 상태 확인
git status

# 커밋
git commit -m "Initial commit: Netflix-style movie website"

echo "Git 저장소 설정이 완료되었습니다!"
echo "원격 저장소에 푸시하려면 다음 명령어를 실행하세요:"
echo "  git remote add origin <원격저장소URL>"
echo "  git branch -M main"
echo "  git push -u origin main"

