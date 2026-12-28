# 10X10 Renewal

텐바이텐 앱 UI/UX 리뉴얼 프로젝트 소개 페이지입니다. 빌드 과정이 없는 정적 사이트라 파일을 고쳐 올리면 바로 반영됩니다.

## 구조

| 위치 | 내용 |
| --- | --- |
| `index.html` | 페이지 내용(글, 이미지 순서). 섹션마다 주석이 있습니다. |
| `css/style.css` | 디자인. 맨 아래 `모바일` 영역이 1100px 이하 화면용입니다. |
| `js/main.js` | 스크롤 등장 효과, 로고 필기, 손그림 움직임, 맨 위로 버튼 |
| `images/` | 이미지 |
| `fonts/` | Pretendard, Min Sans, 온글잎 박다현체 |

## 이미지 교체하기

**같은 폴더에 같은 파일 이름으로 덮어쓰면** 코드 수정 없이 바뀝니다. 형식은 WebP이고, 다른 형식을 쓰려면 `index.html`에서 해당 파일의 확장자도 바꿔 주세요.

| 폴더 | 쓰이는 곳 | 권장 크기(px) |
| --- | --- | --- |
| `images/hero/` | 첫 화면 배경(`hero-bg`)과 소품. `hero-bg`는 모바일에서 CSS로도 불러옵니다. | 배경 1920×1070, 소품은 투명 배경 |
| `images/photo/` | 큰 이미지: `phones-before`, `project-goal`, `phones-after`, `closing` | 기존 비율 유지, 가로 1920 이상 |
| `images/screens/` | As is(`-before`) / To be(`-after`) 앱 화면 | 786×1704 (393×852의 2배) |
| `images/uikit/` | UI Kit 카드 | 시안의 2배 |
| `images/moodboard/` | 무드보드 `mood-1` ~ `mood-7` | 시안의 2배 |
| `images/icons/` | 아이콘 15종 | 투명 배경, 가로 약 390 |
| `images/persona/` | 퍼소나 얼굴 | 투명 배경, 시안의 2배 |
| `images/journey/` | 저니맵 표정, 그래프 | 투명 배경 |
| `images/doodles/` | 손그림 장식 | 투명 배경 |

## 움직임

`css/style.css`의 `움직임` 영역에서 속도와 크기를 조절합니다. 기기에서 "동작 줄이기"를 켜면 모두 멈춥니다.

첫 화면 로고의 필기 효과는 지금 로고 모양에 맞춰 만든 선(`index.html`의 `logo-mask`)을 씁니다. 로고 모양이 바뀌면 이 선도 다시 만들어야 합니다.

## 크기 단위

데스크톱은 1920px 시안 기준 `1rem = 10px`입니다. 피그마의 280px은 `28rem`으로 쓰면 됩니다.

## 배포

GitHub 저장소의 **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** 로 게시합니다.
