# 몹 탐험 수첩 · Mob Notes

[공개 도감](https://dflashh.github.io/mob-notes/)은 자바 에디션 26.4.1용 한국어 몹 도감입니다. 몹 91종을 영문 ID, 드랍 아이템, 바이옴으로 찾을 수 있습니다. 저장함은 브라우저에 보관합니다.

## 실행

이 폴더에서 `python -m http.server 8080`을 실행한 뒤 `http://localhost:8080`을 엽니다. 별도 빌드나 API 키가 필요 없습니다. GitHub Pages가 이 저장소의 `main` 브랜치 루트에서 도감을 게시합니다.

## 구성

- index.html, style.css, app.js가 화면과 검색을 담당합니다.
- data.js의 mobs에는 등록 ID, 한영 이름, 행동, 출현 조건, 전리품이 있습니다. drops의 각 항목은 아이템 ID, 조건, 약탈 0~3의 [확률(%), 성공 시 수량] 배열입니다.
- recipes에는 결과 ID, 제작 방식, 재료 칸, 결과 수량, 설명, 대체 또는 추가 재료가 들어갑니다. 제작대 칸은 왼쪽 위부터 행 우선이며 빈 문자열은 빈칸입니다.
- mobs.webp는 k 값 순서대로 10열, items.png는 items 키 순서대로 24열입니다. 공유 링크는 몹과 아이템 ID, 조합법 배열의 인덱스를 쓰므로 기존 순서를 유지하세요.
- Node.js가 있으면 `node test.cjs`로 데이터 연결과 대표 확률을 검사할 수 있습니다.

## 사용 범위와 출처

[게임 데이터](https://github.com/misode/mcmeta/tree/26.4.1-data-json/data/minecraft)와 [언어 및 아이템 텍스처](https://github.com/misode/mcmeta/tree/26.4.1-assets/assets/minecraft)를 바탕으로 전리품, 생물군계, 레시피를 정리했습니다. 대표 무기와 특수 드랍을 포함하며 장비 전체, 습득한 아이템, 거래, 모든 양조 조합을 망라하지 않습니다. 약탈의 수량 보너스는 기본 수량에 레벨별 보너스를 더할 때 1개 이상일 확률로 계산했습니다. 동시에 얻을 수 없는 조건은 행을 나누어 표시합니다.

몹 그림은 [Minecraft Wiki](https://minecraft.wiki/w/Mob) 각 몹 문서의 대표 렌더를 정지 이미지로 축소해 합쳤습니다. 각 상세 화면에서 원문으로 연결됩니다. 일부 아이템 이미지도 Minecraft Wiki에서 가져왔습니다. [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/)과 개별 파일의 권리 표시를 따릅니다. 게임 그래픽의 권리는 Mojang 및 Microsoft에 있습니다. 표지 풍경은 AI로 제작했습니다. [갈무리11 Bold](https://galmuri.quiple.dev/)의 라이선스는 OFL.txt에 있습니다.

비공식 팬 도감입니다. Mojang 및 Microsoft가 승인하거나 제작한 사이트가 아닙니다.
