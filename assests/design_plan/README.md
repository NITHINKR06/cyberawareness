# WALRUS — design handoff

Exported from the WALRUS design canvas on 4 Dec 2026.
Each `.html` file is one artboard: a single component, layout rule, page blueprint or finished screen.
Styles are inline, so read each file for exact sizes, colours and spacing. Files are grouped in folders by canvas page; read them in folder order.

> The files use a small template syntax (`{{value}}`, `<sc-for>`, `<sc-if>`, `<dc-import>`) and the data at the bottom of each file in `renderVals()`. They are a design spec, not production React code — rebuild them as React + Tailwind components at the code path named under each title.

## 00 · Start here

- `00-Start-here/Index.html` — Start here (1440 × 2200)

## 01 · Plan & system

- `01-Plan-and-system/Foundations.html` — UI plan & system (1440 × 3200)

## 02 · Tokens

- `02-Tokens/Colors.html` — Colors (1100 × 1360)
- `02-Tokens/Typography.html` — Typography (1100 × 1360)
- `02-Tokens/Spacing.html` — Spacing, radius & elevation (1100 × 1360)

## 03 · Layout & grid

- `03-Layout-and-grid/LayoutShell.html` — Page shell (1400 × 1120)
- `03-Layout-and-grid/LayoutGrid.html` — Grid (1400 × 960)
- `03-Layout-and-grid/LayoutRhythm.html` — Vertical rhythm (760 × 1320)
- `03-Layout-and-grid/LayoutRows.html` — Row recipes (760 × 1240)
- `03-Layout-and-grid/LayoutBreakpoints.html` — Breakpoints (1400 × 1000)
- `03-Layout-and-grid/LayoutAlignment.html` — Alignment rules (760 × 1080)

## 04 · Components · Navigation

- `04-Components-Navigation/TopNav.html` — Component · TopNav (1440 × 88)
- `04-Components-Navigation/AdminNav.html` — Component · AdminNav (1440 × 88)
- `04-Components-Navigation/PublicHeader.html` — PublicHeader (760 × 760)
- `04-Components-Navigation/PageHeader.html` — PageHeader (760 × 1000)
- `04-Components-Navigation/BottomTabBar.html` — BottomTabBar (760 × 840)
- `04-Components-Navigation/Tabs.html` — Tabs & segmented control (760 × 920)
- `04-Components-Navigation/Pagination.html` — Back link & pagination (760 × 720)

## 05 · Components · Controls

- `05-Components-Controls/Button.html` — Button (1100 × 1240)
- `05-Components-Controls/IconButton.html` — IconButton (760 × 640)
- `05-Components-Controls/TextField.html` — TextField (1100 × 960)
- `05-Components-Controls/SelectTextarea.html` — Select & TextArea (760 × 800)
- `05-Components-Controls/CheckBar.html` — CheckBar (1100 × 1040)
- `05-Components-Controls/FilterChip.html` — FilterChip (760 × 680)
- `05-Components-Controls/Toggle.html` — Toggle (760 × 800)
- `05-Components-Controls/CheckboxRadio.html` — Checkbox, radio & code boxes (1100 × 680)
- `05-Components-Controls/QuizOption.html` — QuizOption (760 × 880)
- `05-Components-Controls/UploadDropzone.html` — UploadDropzone (1100 × 680)

## 06 · Components · Cards

- `06-Components-Cards/AreaTile.html` — AreaTile (1100 × 1080)
- `06-Components-Cards/WhiteCard.html` — WhiteCard (760 × 960)
- `06-Components-Cards/AnchorTile.html` — AnchorTile (760 × 840)
- `06-Components-Cards/StatTile.html` — StatTile (760 × 720)
- `06-Components-Cards/VerdictCard.html` — VerdictCard (760 × 1200)
- `06-Components-Cards/ListRow.html` — ListRow (760 × 1040)
- `06-Components-Cards/PostCard.html` — PostCard (760 × 1000)
- `06-Components-Cards/TicketCard.html` — TicketCard (760 × 760)
- `06-Components-Cards/RouteStop.html` — RouteStop (760 × 920)
- `06-Components-Cards/Stamp.html` — Stamp & badge (1100 × 800)
- `06-Components-Cards/FixCard.html` — FixCard (760 × 800)
- `06-Components-Cards/EraCard.html` — EraCard (1100 × 840)
- `06-Components-Cards/DataTable.html` — DataTable (760 × 920)
- `06-Components-Cards/FormCard.html` — FormCard (760 × 960)
- `06-Components-Cards/ExtensionPopup.html` — ExtensionPopup (760 × 960)

## 07 · Components · Feedback

- `07-Components-Feedback/Chip.html` — Chip (760 × 1000)
- `07-Components-Feedback/ProgressBar.html` — Progress (760 × 960)
- `07-Components-Feedback/StepTracker.html` — StepTracker (760 × 800)
- `07-Components-Feedback/RiskMeter.html` — RiskMeter (760 × 840)
- `07-Components-Feedback/Alert.html` — Alert (760 × 840)
- `07-Components-Feedback/Toast.html` — Toast (760 × 680)
- `07-Components-Feedback/EmptyState.html` — EmptyState (760 × 840)
- `07-Components-Feedback/Skeleton.html` — Skeleton (760 × 760)
- `07-Components-Feedback/Modal.html` — Modal (760 × 960)
- `07-Components-Feedback/Avatar.html` — Avatar (760 × 720)

## 08 · Page blueprints

- `08-Page-blueprints/BP-Landing.html` — Landing + guest check (760 × 1520)
- `08-Page-blueprints/BP-Login.html` — Sign in / register (760 × 1320)
- `08-Page-blueprints/BP-AdminLogin.html` — Admin sign in (760 × 1040)
- `08-Page-blueprints/BP-Home.html` — Home (760 × 1680)
- `08-Page-blueprints/BP-Check.html` — Check (analyzer) (760 × 1400)
- `08-Page-blueprints/BP-Learn.html` — Learn · route (760 × 1320)
- `08-Page-blueprints/BP-Lesson.html` — Lesson + quiz (760 × 1120)
- `08-Page-blueprints/BP-Rewards.html` — Rewards + leaderboard (760 × 1440)
- `08-Page-blueprints/BP-Community.html` — Community (760 × 1360)
- `08-Page-blueprints/BP-Report.html` — Report a scam (760 × 1360)
- `08-Page-blueprints/BP-Hygiene.html` — Hygiene score (760 × 1480)
- `08-Page-blueprints/BP-Sandbox.html` — AI sandbox (760 × 1400)
- `08-Page-blueprints/BP-TimeMachine.html` — Time Machine (760 × 1480)
- `08-Page-blueprints/BP-Profile.html` — Profile (760 × 1200)
- `08-Page-blueprints/BP-Settings.html` — Settings (760 × 1280)
- `08-Page-blueprints/BP-Extension.html` — Browser extension (760 × 1080)
- `08-Page-blueprints/BP-AdminOverview.html` — Admin overview (760 × 1640)
- `08-Page-blueprints/BP-AdminReports.html` — Admin · reports queue (760 × 1360)
- `08-Page-blueprints/BP-AdminUsers.html` — Admin · users (760 × 1160)
- `08-Page-blueprints/BP-AdminContent.html` — Admin · content (760 × 1280)
- `08-Page-blueprints/BP-AdminScams.html` — Admin · scam database (760 × 1280)
- `08-Page-blueprints/BP-MobileHome.html` — Mobile · home (760 × 1400)
- `08-Page-blueprints/BP-MobileCheck.html` — Mobile · check (760 × 1360)
- `08-Page-blueprints/BP-MobileLearn.html` — Mobile · learn (760 × 1200)

## 09 · Screens · Public & sign-in

- `09-Screens-Public-and-sign-in/Landing.html` — Landing + guest check (1440 × 1560)
- `09-Screens-Public-and-sign-in/Login.html` — Sign in / register (1440 × 920)
- `09-Screens-Public-and-sign-in/AdminLogin.html` — Admin sign in (1440 × 920)

## 10 · Screens · App

- `10-Screens-App/Main.html` — Home dashboard (1440 × 1460)
- `10-Screens-App/Analyzer.html` — Check (analyzer) (1440 × 1300)
- `10-Screens-App/Learning.html` — Learn · route (1440 × 1400)
- `10-Screens-App/Lesson.html` — Lesson + quiz (1440 × 1100)
- `10-Screens-App/Achievements.html` — Rewards + leaderboard (1440 × 1300)
- `10-Screens-App/Community.html` — Community (1440 × 1300)
- `10-Screens-App/Report.html` — Report a scam (1440 × 1500)
- `10-Screens-App/Hygiene.html` — Hygiene score (1440 × 1200)
- `10-Screens-App/Sandbox.html` — AI sandbox (1440 × 1200)
- `10-Screens-App/TimeMachine.html` — Time Machine (1440 × 1200)
- `10-Screens-App/Profile.html` — Profile (1440 × 1200)
- `10-Screens-App/Settings.html` — Settings (1440 × 1100)
- `10-Screens-App/Extension.html` — Browser extension (1240 × 1440)

## 11 · Screens · Admin

- `11-Screens-Admin/AdminDash.html` — Admin overview (1440 × 1400)
- `11-Screens-Admin/AdminUsers.html` — Admin · users (1440 × 1100)
- `11-Screens-Admin/AdminReports.html` — Admin · reports queue (1440 × 1200)
- `11-Screens-Admin/AdminContent.html` — Admin · content (1440 × 1100)
- `11-Screens-Admin/AdminScams.html` — Admin · scam database (1440 × 1100)

## 12 · Screens · Mobile

- `12-Screens-Mobile/MobileHome.html` — Mobile · home (390 × 844)
- `12-Screens-Mobile/MobileCheck.html` — Mobile · check (390 × 844)
- `12-Screens-Mobile/MobileLearn.html` — Mobile · learn (390 × 844)
