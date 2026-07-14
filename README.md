# P 승화 계산기 (아이폰 웹앱 / PWA)

적린(red P) 승화 1차반응 Arrhenius 계산기 — 데스크톱 tkinter 프로그램(`sublimation_calculator.py`)을
아이폰/브라우저에서 쓸 수 있도록 이식한 단일 웹앱. 계산 수치는 데스크톱과 1:1 동일.

- 데이터는 팀 공유 구글시트 '정리본'을 실시간으로 직접 불러옴(브라우저 CORS 허용됨).
- 3탭: 데이터&Arrhenius 피팅 / 정방향 예측 / 승온 스케줄러. 2단계(초기k·안정k) 모델.
- 입력값은 브라우저 localStorage에 저장돼 재방문 시 복원.

## 파일
`index.html`(앱 전체) · `manifest.webmanifest` · `sw.js`(오프라인 캐시) · `icon-*.png`(홈화면 아이콘)

## GitHub Pages 배포 (영구 URL)
1. github.com 에서 새 저장소 생성 (예: `p-sublimation`, Public).
2. 이 폴더의 **모든 파일**을 업로드(웹: "uploading an existing file"에 드래그, 또는 git push).
3. 저장소 **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/(root)` → Save**.
4. 1~2분 뒤 `https://<사용자명>.github.io/p-sublimation/` 접속.

## 아이폰에서 앱으로 설치
Safari로 위 URL 열기 → 하단 **공유 버튼** → **"홈 화면에 추가"** → 홈에 아이콘 생성.

## 로컬에서 미리보기
```
python -m http.server 8777
```
브라우저에서 http://127.0.0.1:8777/ 접속.
