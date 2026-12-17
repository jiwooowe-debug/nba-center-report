# NBA 센터 포지션 분석 보고서 웹사이트

이 저장소는 업로드한 보고서를 바탕으로 만든 정적 웹사이트입니다. 별도 서버나 빌드 과정 없이 GitHub Pages로 공개할 수 있습니다.

## 파일 구성
- `index.html`: 보고서 본문과 목차
- `style.css`: 디자인 및 반응형 레이아웃
- `script.js`: 모바일 목차와 현재 섹션 표시
- `assets/`: 원본 DOCX에 포함된 그래프 및 선수별 슛 차트

## GitHub Pages로 공개하는 방법
1. GitHub에서 새 Repository를 만듭니다. 예: `nba-center-report`
2. 이 폴더 안의 파일과 `assets` 폴더를 저장소 최상위(root)에 업로드합니다.
3. 저장소의 **Settings → Pages**로 이동합니다.
4. **Build and deployment**에서 `Deploy from a branch`를 선택합니다.
5. Branch는 `main`, 폴더는 `/ (root)`로 설정하고 **Save**를 누릅니다.
6. 잠시 기다리면 Pages 주소가 표시됩니다. 보통 `https://사용자아이디.github.io/저장소이름/` 형식입니다.

## 수정할 때
- 보고서 문장: `index.html`
- 색상·글꼴·배치: `style.css`
- 목차 동작: `script.js`
- 그래프 교체: `assets/`의 이미지 파일을 같은 파일명으로 교체

## 데이터 관련 참고
웹사이트의 표와 설명은 제출된 보고서에 기재된 값을 반영했습니다. 원자료를 다시 계산하거나 통계값을 검증한 것은 아닙니다. 보고서 본문에서 분석 기간은 1996-97~2023-24시즌으로 설정되어 있어 웹사이트도 해당 기간을 기준으로 표시했습니다.
