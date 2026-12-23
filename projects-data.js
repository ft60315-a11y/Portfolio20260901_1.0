// ============================================================
// 共享作品集数据源 (main 与 retro-windows 两个分支共用)
// 只需在 main 分支修改此文件，推送后将自动同步到 retro-windows
// ============================================================

/* Category Sorting Order */
const categorySortOrder = ['3d', 'character', 'storyboard', 'scene', 'illustration', 'work'];

/* --- 1. Background Slider --- */
const heroBackgrounds = [
    { type: 'image', src: 'Background/IMG_3832.jpeg' },
    { type: 'image', src: 'Background/IMG_6123.jpeg' },
    { type: 'image', src: 'Background/IMG_9363(1).jpeg' },
    { type: 'image', src: 'Background/IMG_9951.jpeg' },
    { type: 'image', src: 'Background/2.jpg' },
    { type: 'image', src: 'Background/7 105606.png' },
    { type: 'image', src: 'Background/IMG_6302.jpeg' },
    { type: 'image', src: 'Background/39.jpg' },
    { type: 'image', src: 'Background/1.jpg' },
    { type: 'image', src: 'Background/4851.png' },
    { type: 'video', src: 'Background/The Last Duel.mp4', poster: 'Background/17 113403.jpg' },
    { type: 'video', src: 'Background/The Last Duel_2.mp4', poster: 'Background/123.png' }
];

        const uiTranslations = {
            zh: {
                footerSubtitle: "田繁易個人作品集",
                aboutHeader: "ABOUT ME",
                aboutGreeting: "HI, I'M YEEE.",
                aboutBio: `
            目前就讀雲林科技大學數位媒體設計系 大三
            持續接觸各領域的美術工作。累積了許多不同的專案經驗，包含遊戲、動畫、影像、插畫等。

            實習經歷
            再現影像製作股份有限公司
            犀牛坨文化传播（天津）有限公司

            參與專案
            《變形者集結：虎姑婆》前期視覺開發
            《絕區零》伊德海莉的深夜來電｜怪談故事2《深海之眼》
            《絕區零》盧西婭EP｜DAMIDAMI
            《斗南物語2》-漫畫製作
            《算甚麼AI》-短片製作


            `,
                aboutSkillsLabel: "SOFTWARE SKILLS:",
                contactMeBtn: "CONTACT ME",
                watchVideoBtn: "WATCH FULL VIDEO",
                shareLinkBtn: "COPY PROJECT LINK / 複製作品連結",
                copiedLinkToast: "已複製作品連結",
                copiedEmailToast: "已複製 Email：ft60315@gmail.com",
                tocTitle: "章節快速跳轉",
                categoryLabel: "CATEGORY",
                toolsLabel: "TOOLS"
            },
            en: {
                footerSubtitle: "Fanyi Tian — Personal Portfolio",
                aboutHeader: "ABOUT ME",
                aboutGreeting: "HI, I'M YEEE.",
                aboutBio: `Junior in Digital Media Design at NYUST (National Yunlin University of Science and Technology).
Continuously exploring diverse areas of visual art and building hands-on experience across games, animation, video production, and illustration.

Internship Experience
Theiahm (Re-Appearance Visual Production Co., Ltd.)
Xiniutuo Cultural Communication (Tianjin) Co., Ltd.

Selected Projects
"Transformers Unite: Aunt Tigress" — Visual Development
"Zenless Zone Zero" Idhari's Late Night Call | Ep.2 "Eye of the Deep Sea"
"Zenless Zone Zero" Lucia EP | DAMIDAMI
"Dounan Story 2" — Comic Production
"What Kind of AI" — Animated Short Film Production`,
                aboutSkillsLabel: "SOFTWARE SKILLS:",
                contactMeBtn: "CONTACT ME",
                watchVideoBtn: "WATCH FULL VIDEO",
                shareLinkBtn: "COPY PROJECT LINK",
                copiedLinkToast: "Project link copied",
                copiedEmailToast: "Email copied: ft60315@gmail.com",
                tocTitle: "JUMP TO SECTION",
                categoryLabel: "CATEGORY",
                toolsLabel: "TOOLS"
            }
        };

        /* --- 2. Projects Database --- */
        /* 💡 顯示開關說明：將任一作品的 visible: true 改為 visible: false，即可在頁面上隱藏該作品（不需刪除資料） */
        /* 💡 雙語修改說明：title / description 為中文；titleEn / descriptionEn 為英文（支援 ## 小標題語法） */
        const projects = [
            {
                id: 1,
                order: 1,
                visible: true,
                title: "《算甚麼AI》｜動畫短片製作",
                titleEn: "Just One Click? | Animated Short Film Production",
                type: ["3d", "work", "scene", "character"],
                videoFile: "3D/AI_BUILD/Ambition 30Sec2 Final_01.mp4",
                poster: "3D/AI_BUILD/0830_03.jpg",
                youtubeLink: "#",
                description: `## 作品介紹
校內產學合作動畫短片《算什麼AI？ (Just One Click?)》，探討 AI 與環保議題。
出品／發行：財團法人電路板環境公益基金會
製作：國立雲林科技大學 數位媒體設計系
在四人團隊中主要負責美術設定、色彩腳本（Color Script）、場景與角色概念設計、3D 資產建置、部分動畫與燈光渲染。

## 收錄內容分類
1. 30 秒預告短片與主視覺海報（Trailer & Posters）
2. 色彩腳本與前期概念設定（Color Script & Early Concept）
3. 劇照與鏡頭渲染（Key Renders）
4. 虛擬城市場景設計（CITY）
5. 現實房間與環境設計（REAL）
6. 內部結構與設施設計（F）
7. 角色與會議廳設定（CH）
8. 3D 資產模型與貼圖（ASSET）`,
                descriptionEn: `## Project Overview
"Just One Click? (算什麼AI？)" is a university-industry collaboration animated short film exploring AI and environmental sustainability.
Presented by: TPCF (Taiwan Printed Circuit Board Environment Foundation)
Produced by: Department of Digital Media Design, NYUST
In a four-person team, I was primarily responsible for art direction, Color Script, environment & character concept art, 3D asset creation, animation segments, and lighting.

## Included Sections
1. 30s Trailer & Key Visual Posters
2. Color Script & Early Concept Boards
3. Key Still Renders
4. Virtual City Environment Concept (CITY)
5. Real-World Room & Props Concept (REAL)
6. Facility & Structure Concept (F)
7. Character & Conference Hall Concept (CH)
8. 3D Models & Texture Assets (ASSET)`,
                software: "Photoshop, MAYA, Substance Painter",
                images: [
                    // --- 1. 預告短片與主視覺海報 (Trailer & Posters) ---
                    "## 預告短片與主視覺海報 / Trailer & Key Visual Posters",
                    "3D/AI_BUILD/Ambition 30Sec2 Final_01.mp4",
                    "3D/AI_BUILD/-17 123833.png",
                    "3D/AI_BUILD/1-17 123849.png",

                    // --- 2. 色彩腳本與前期概念設定 (Color Script & Concept) ---
                    "## 色彩腳本與前期概念設定 / Color Script & Early Concept",
                    "3D/AI_BUILD/CS.JPG",
                    "3D/AI_BUILD/01.JPG",
                    "3D/AI_BUILD/02.JPG",
                    "3D/AI_BUILD/03.JPG",
                    "3D/AI_BUILD/04.JPG",

                    // --- 3. 劇照與鏡頭渲染 (Key Renders) ---
                    "## 劇照與鏡頭渲染 / Key Renders",
                    "3D/AI_BUILD/0830_01.png",
                    "3D/AI_BUILD/0830_02.png",
                    "3D/AI_BUILD/0830_03.png",
                    "3D/AI_BUILD/0830_04.png",
                    "3D/AI_BUILD/0830_06.png",
                    "3D/AI_BUILD/0830_05.png",

                    // --- 2. 虛擬城市場景設定 (CITY) ---
                    "## 虛擬城市場景設定 / City Environment (CITY)",
                    "3D/AI_BUILD/CITY/IMG_6313.jpg",
                    "3D/AI_BUILD/CITY/IMG_6314.jpg",
                    "3D/AI_BUILD/CITY/IMG_6320.jpg",
                    "3D/AI_BUILD/CITY/IMG_6329.jpg",
                    "3D/AI_BUILD/CITY/IMG_6336.jpg",
                    "3D/AI_BUILD/CITY/IMG_6337.jpg",

                    // --- 3. 現實房間與環境設定 (REAL) ---
                    "## 現實房間與環境設定 / Real-World Environment (REAL)",
                    "3D/AI_BUILD/REAL/IMG_6327.jpg",
                    "3D/AI_BUILD/REAL/IMG_6328.jpg",
                    "3D/AI_BUILD/REAL/IMG_6330.jpg",
                    "3D/AI_BUILD/REAL/IMG_6334.jpg",

                    // --- 4. 內部結構與設施設定 (F) ---
                    "## 內部結構與設施設定 / Facility & Structure (F)",
                    "3D/AI_BUILD/F/IMG_6317.jpg",
                    "3D/AI_BUILD/F/IMG_6318.jpg",
                    "3D/AI_BUILD/F/IMG_6319.jpg",
                    "3D/AI_BUILD/F/IMG_6321.jpg",
                    "3D/AI_BUILD/F/IMG_6322.jpg",
                    "3D/AI_BUILD/F/IMG_6323.jpg",
                    "3D/AI_BUILD/F/IMG_6324.jpg",
                    "3D/AI_BUILD/F/IMG_6325.jpg",
                    "3D/AI_BUILD/F/IMG_6326.jpg",
                    "3D/AI_BUILD/F/IMG_6335.jpg",

                    // --- 5. 角色與會議廳設定 (CH) ---
                    "## 角色與會議廳設定 / Character & Hall (CH)",
                    "3D/AI_BUILD/CH/IMG_6315.jpg",
                    "3D/AI_BUILD/CH/IMG_6316.jpg",
                    "3D/AI_BUILD/CH/IMG_6332.jpg",
                    "3D/AI_BUILD/CH/IMG_6333.jpg",

                    // --- 6. 3D 資產模型與貼圖建置 (ASSET) ---
                    "## 3D 資產模型與貼圖 / 3D Assets (ASSET)",
                    "3D/AI_BUILD/ASSET/012.png",
                    "3D/AI_BUILD/ASSET/0124.png",
                    "3D/AI_BUILD/ASSET/140500.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 140401.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 140423.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 140441.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 140527.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 173336.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 173357.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 173413.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 173441.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 173455.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 173514.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 182632.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 182655.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 182722.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 182741.png",
                    "3D/AI_BUILD/ASSET/2026-08-31 182905.png",
                    "3D/AI_BUILD/ASSET/2150.png",
                    "3D/AI_BUILD/ASSET/245.png",
                    "3D/AI_BUILD/ASSET/4.png",
                    "3D/AI_BUILD/ASSET/451.png",
                    "3D/AI_BUILD/ASSET/456.png",
                    "3D/AI_BUILD/ASSET/4578.png",
                    "3D/AI_BUILD/ASSET/465.png",
                    "3D/AI_BUILD/ASSET/4658.png",
                    "3D/AI_BUILD/ASSET/5466.png",
                    "3D/AI_BUILD/ASSET/645.png",
                    "3D/AI_BUILD/ASSET/778.png"
                ]
            },
            {
                id: 13,
                order: 10,
                visible: true,
                title: "《絕區零》盧西婭EP｜DAMIDAMI-插圖",
                titleEn: "Zenless Zone Zero — Lucia EP | DAMIDAMI (Illustration)",
                type: ["work"],
                videoFile: "work/GOAT_EP/081.mp4",
                poster: "work/GOAT_EP/29.png",
                youtubeLink: "https://youtu.be/XcbcfNDCUF8?si=kh4DFkFFrMFF0CRz",
                description: `
參與手遊「絕區零」角色EP製作，繪製背景與處裡拆件
完整影片在本頁底部`,
                descriptionEn: `## Production Role
Participated in the character EP production for the mobile game "Zenless Zone Zero", responsible for background painting and layer separation for animation.
Full video linked below.`,
                software: "Photoshop",
                images: ["work/GOAT_EP/29.png", "work/GOAT_EP/sc0310v11.png", "work/GOAT_EP/025.png", "work/GOAT_EP/Sc0330-V6.png", "work/GOAT_EP/47.png", "work/GOAT_EP/Sc0342V5-8.png", "work/GOAT_EP/433.png", "work/GOAT_EP/SC0390Vok.png"]
            },
            {
                id: 11,
                order: 20,
                visible: true,
                title: "《絕區零》伊德海莉的深夜來電｜怪談故事1《午夜琴謎》-插圖",
                titleEn: "Zenless Zone Zero — Idhari's Late Night Call | Ep.1 Midnight Piano Mystery",
                type: ["work"],
                videoFile: "work/optus_EP1/25211.mp4",
                poster: "work/optus_EP1/1-2_31.png",
                youtubeLink: "https://youtu.be/tfnG1Hno1LU?si=dbKCdBtO7cUENUE7",
                description: `參與手遊「絕區零」角色故事製作，繪製背景與處裡拆件

完整影片在本頁底部
`,
                descriptionEn: `## Production Role
Participated in the character story video production for "Zenless Zone Zero", responsible for background illustration and layer separation for animation.

Full video linked below.`,
                software: "Photoshop",
                images: ["work/optus_EP1/03.jpg", "work/optus_EP1/1-2_03.png", "work/optus_EP1/1-2_13.png", "work/optus_EP1/1-2_31.png"]
            },
            {
                id: 14,
                order: 30,
                visible: true,
                title: "《絕區零》伊德海莉的深夜來電｜怪談故事2《深海之眼》》-插圖",
                titleEn: "Zenless Zone Zero — Idhari's Late Night Call | Ep.2 Eye of the Deep Sea",
                type: ["work"],
                videoFile: "work/optus_EP2/408.mp4",
                poster: "work/optus_EP2/sea30.png",
                youtubeLink: "https://youtu.be/FkvjWCE06xM?si=-bZl8CBfr6g8P-Zx",
                description: `參與手遊「絕區零」角色故事製作，繪製背景與處裡拆件

完整影片在本頁底部
`,
                descriptionEn: `## Production Role
Participated in the character story video production for "Zenless Zone Zero", responsible for background illustration and layer separation for animation.

Full video linked below.`,
                software: "Photoshop",
                images: ["work/optus_EP2/sea01.png", "work/optus_EP2/sea06.png", "work/optus_EP2/sea30.png"]
            },
            {
                id: 1,
                order: 4,
                visible: true,
                title: "場景練習-古客家械鬥士",
                titleEn: "Environment Study — Ancient Hakka Gladiators",
                type: ["3d", "scene"],
                videoFile: "3D/FIGHT2/NewLevelSequence21.mp4",
                poster: "3D/FIGHT2/02.png",
                youtubeLink: "#",
                description: `## 概念發想
由客家土樓聯想到同為圓形的羅馬競技場，因此設計了一座土樓競技場，再加上兩名分別代表各自勢力（閩、粵）的鬥士在場內決戰。
## 製作方式
模型皆由我繪製草圖設計後使用ai生成，再使用Zbrush繪製貼圖，unreal搭建建築與打光運鏡

## 音效與配樂
西螺七劍
`,
                descriptionEn: `## Concept
Inspired by the circular architecture shared by traditional Hakka Tulou and the Roman Colosseum, I designed a Tulou Arena where two gladiators representing rival clans (Min and Yue) clash in a decisive duel.
## Production Workflow
All models were sketched and designed by me, generated into base meshes via AI, textured in ZBrush, and assembled in Unreal Engine for environment building, lighting, and cinematography.

## Sound & Music
Seven Swords of Xiluo`,
                software: " Zbrush/Premiere/Unreal ",
                images: ["3D/FIGHT2/NewLevelSequence2.mp4", "3D/FIGHT2/450.png", "3D/FIGHT2/752.png", "3D/FIGHT2/1f38.jpg", "3D/FIGHT2/540.png", "3D/FIGHT2/7.png", "3D/FIGHT2/232.png",
                    "3D/FIGHT2/253.png",]
            },
            {
                id: 1,
                order: 10,
                visible: true,
                title: "動態美術圖-knight",
                titleEn: "Animated Illustration — Knight",
                type: ["3d"],
                videoFile: "3D/knight/Duel_2.mp4",
                poster: "3D/knight/450.jpg",
                youtubeLink: "#",
                description: `
將自己繪製的插畫透過3D軟體製作成動態美術圖

完整影片在本頁底部
`,
                descriptionEn: `## Overview
Transformed my original 2D illustration into a 3D animated key visual using Blender.

Full video shown below.`,
                software: " Blender/Premiere ",
                images: ["3D/knight/043400.png", "3D/knight/final.mp4"]
            },
            {
                id: 1,
                order: 3,
                visible: true,
                title: "片頭動畫-沒視新聞台",
                titleEn: "Title Sequence — Nothing-To-See News",
                type: ["3d"],
                videoFile: "3D/TABLE/2311.mp4",
                poster: "3D/TABLE/25.png",
                youtubeLink: "#",
                description: `
## 企劃作業
模仿早期電視台開頭動畫製作
參與拍攝與3D製作
`,
                descriptionEn: `## Project Overview
A retro broadcast title sequence paying homage to early television news intros.
Responsible for live-action filming and 3D production.`,
                software: "MAYA/Premiere",
                images: ["3D/TABLE/021.mp4", "3D/TABLE/532.png", "3D/TABLE/942.png", "3D/TABLE/934.png"]
            },

            {
                id: 18,
                order: 2,
                visible: true,
                title: "角色設計-神子2.0",
                titleEn: "Character Design — Son of God 2.0",
                type: ["3d"],
                imageFile: "3D/GOD_SON/000.png",
                youtubeLink: "#",
                description: `
對高中設計的模型角色進行重製（1.0請看CHARACTER-神子1.0）

## 故事設定
在中世紀從天而降的不明異形，渾身的皮膚在墜落途中與大氣層摩擦燃燒殆盡，肌肉與骨骼隨時暴露在空氣中，牠並沒有帶有惡意，但人類對於他痛苦嚎叫的錯誤詮釋，使成為他從天而降，上帝派來拯救人類的第二位使徒，瘋狂開始在異性的獸性與宗教賦予的神性中滋生，一個瘋狂的時代開始了....

## 設計理念
繪製第一版正視圖後使用ai生成多版不同造型做參考，整體發想以「神聖與畸變共存」為主軸，透過宗教造型與生物的融合設計讓怪物有既神聖又扭曲的感受。`,
                descriptionEn: `A full remake of a character I originally designed in high school (see CHARACTER — Son of God 1.0 for the original version).

## Lore & Setting
An unknown alien entity fell from the heavens during the Middle Ages. Its skin burned away from atmospheric friction during descent, leaving raw muscle and bone exposed to the air. Though it bore no malice, humanity misinterpreted its agonizing howls as a divine revelation—hailing it as the second apostle sent by God to save mankind. Madness began to breed between the creature's primal bestiality and the divinity projected onto it by religion, ushering in an age of fanaticism...

## Design Concept
After sketching the initial front orthographic view, I explored multiple silhouette variations and focused on the core theme of "the coexistence of sanctity and mutation"—fusing religious iconography with organic anatomy to evoke both holiness and grotesque distortion.`,
                software: "ZBrush",
                images: ["3D/GOD_SON/000.png", "3D/GOD_SON/111.png", "3D/GOD_SON/222.png", "3D/GOD_SON/777.png"]
            },
            {
                id: 2,
                order: 10,
                visible: false,
                title: "動態繪本-雪水消融的季節:The Last Duel",
                titleEn: "Animatic Picture Book — After Spring, the Tamaki Family: The Last Duel",
                type: ["storyboard"],
                videoFile: "storyboard/The_Last_Duel/The Last Duel_2.mp4",
                poster: "storyboard/The_Last_Duel/123.png",
                youtubeLink: "",
                description: `## 課堂小組作業
對台灣紀錄片 ”雪水消融的季節 ”重新改編詮釋
負責部分：分鏡設計與部分精稿繪製

## 改編方向
紀錄片原本講述一對情侶被困山中，透過倖存者的視角探討人們面對生命的逝去，以及如何面對剩下的悲傷與承諾。
我們小組將故事主題聚焦於兩人在山洞中的最後幾天，完全替換兩人的個性，用決定讓誰活下去的決鬥編寫一段全新故事。
## 分鏡理念
用大量的物品符號表現兩人最後的心境；用火柴代表希望，餅乾與瓦斯代表存活的機會，象徵主角A（成都超）的玩具士兵擺出攻擊姿態，顯示他不顧一切活下去的決心，象徵主角B（仁baby）的玩具士兵從始至終高舉著手臂，為心中那份至死不渝的愛甘願永遠消失在世上

完整影片如下`,
                descriptionEn: `## Group Project
A dramatic reinterpretation of the Taiwanese documentary "After Spring, the Tamaki Family" (雪水消融的季節).
My Role: Storyboard Design & Key Frame Illustration.

## Adaptation Direction
While the original documentary explores grief, survival, and lingering promises after two hikers are stranded in the mountains, our team focused on their final days inside the cave—reimagining their personalities and crafting a new story around a fateful duel to decide who gets to live.
## Storyboard Concept
Visual metaphors and props mirror their inner states: matches symbolize hope, while biscuits and gas canisters represent the chance of survival. Protagonist A's toy soldier assumes an aggressive stance, reflecting a desperate will to live at all costs; Protagonist B's toy soldier keeps its arms raised from beginning to end, willing to vanish forever out of undying love.

Full video below.`,
                software: "After Effects / Premiere",
                images: ["storyboard/The_Last_Duel/The Last Duel.mp4", "storyboard/The_Last_Duel/555.png", "storyboard/The_Last_Duel/666.png"]
            },
            {
                id: 3,
                order: 1,
                visible: true,
                title: "角色設計-ASHWORKS",
                titleEn: "Character Design — ASHWORKS",
                type: ["character"],
                imageFile: "CHARACTER/ASH_WORKS/2026-11-17 105751.png",
                youtubeLink: "#",
                description: `## 系列企劃：ASHWORKS（機械×黑手黨角色設計）
結合機械結構、武器符號與黑手黨幫派主題的系列角色設計作業。

 1. ASH Molone
（香煙×機械×黑手黨）
以香煙造形設計武器與視覺母題。

2. Ivory Jack
（左輪手槍×機械×黑手黨）
以左輪手槍彈巢作為手臂揮拳的推進動力。

3. Enzo Doom
（大象×機械×黑手黨）
以象鼻造形發想設計武器外型與重裝外輪廓。

4. Celestina Vale
（機械母體反派）
設計作為機械母體的反派，能源源不斷地產生彈殼怪；背部的裝置靈感來自於椎間盤的結構，擠出脫落的彈殼會變形成彈殼怪。`,
                descriptionEn: `## Series Concept: ASHWORKS (Mecha × Mafia Character Design)
A character design series combining mechanical anatomy, weapon motifs, and mafia syndicate aesthetics.

1. ASH Molone (Cigarette × Mecha × Mafia)
Weapons and silhouette motifs are designed around the shape of cigarettes.

2. Ivory Jack (Revolver × Mecha × Mafia)
Uses revolving cylinder chambers built into the arms as explosive propulsion for punches.

3. Enzo Doom (Elephant × Mecha × Mafia)
Weapon forms and heavy silhouette are inspired by an elephant's trunk and tusks.

4. Celestina Vale (Mechanical Matriarch Villain)
Designed as the mechanical matriarch villain capable of endlessly spawning bullet-casing minions. Her dorsal apparatus is inspired by human intervertebral discs—ejecting spent casings that transform into minions.`,
                software: "procreate",
                images: [
                    "CHARACTER/ASH_WORKS/IMG_2217.jpg",
                    "CHARACTER/ASH_WORKS/222.png",
                    "CHARACTER/ASH_WORKS/2.png",
                    "CHARACTER/ASH_WORKS/IMG_2216.png",
                    "CHARACTER/ASH_WORKS/5.png",
                    "CHARACTER/ASH_WORKS/3.png",
                    "CHARACTER/ASH_WORKS/2026-11-17 105751.png",
                    "CHARACTER/ASH_WORKS/IMG_2549(1).png",
                    "CHARACTER/ASH_WORKS/8.png"
                ]
            },
            {
                id: 6,
                order: 9,
                visible: true,
                title: "模型-神子1.0",
                titleEn: "Concept & Model — Son of God 1.0",
                type: ["character"],
                imageFile: "CHARACTER/GOD_SON_1.0/5202.png",
                youtubeLink: "#",
                description: `## 角色設計練習
嘗試將機械與肌肉做融合做出「受到裝甲拘束並消弭獸性的野獸」的感覺並在機械與進怪獸中嘗試加入一些宗教有關的元素 手腳的骨釘、背上形似翅膀的推進器和十字架，想創作一個如耶穌般降臨人間替人承受傷痛（戰爭）的化身
`,
                descriptionEn: `## Character Design Study
An exploration fusing mechanical armor with organic musculature to evoke "a beast restrained by armor, its savagery suppressed." Religious motifs—bone nails piercing the limbs, wing-like thrusters on the back, and a cross structure—were integrated to portray an avatar descending like Christ to bear humanity's suffering and war.`,
                software: "procreate",
                images: ["CHARACTER/GOD_SON_1.0/1307.png", "CHARACTER/GOD_SON_1.0/5202.png", "CHARACTER/GOD_SON_1.0/201317.png", "CHARACTER/GOD_SON_1.0/329.png",]
            },

            {
                id: 4,
                order: 5,
                visible: false,
                title: "角色設計-ENzo doom",
                titleEn: "Character Design — Enzo Doom",
                type: ["character"],
                imageFile: "CHARACTER/ASH_WORKS/5.png",
                youtubeLink: "#",
                description: `## 角色設計課作業3：
器大象+機械+黑手黨角色設計
以象鼻造形發想設計武器外型與外輪廓`,
                descriptionEn: `## Character Design Assignment 3
Elephant + Mecha + Mafia character concept.
Weapon forms and overall silhouette are inspired by an elephant's trunk.`,
                software: "procreate",
                images: ["CHARACTER/ASH_WORKS/5.png"]
            },
            {
                id: 44,
                order: 2,
                visible: false,
                title: "角色設計-Ivory jack",
                titleEn: "Character Design — Ivory Jack",
                type: ["character"],
                imageFile: "CHARACTER/ASH_WORKS/2.png",
                youtubeLink: "#",
                description: `## 角色設計課作業2
左輪手槍+機械+黑手黨角色設計
以左輪手槍作為手臂揮拳的推進動力`,
                descriptionEn: `## Character Design Assignment 2
Revolver + Mecha + Mafia character concept.
Uses revolving cylinder chambers built into the arms as explosive propulsion for punches.`,
                software: "procreate",
                images: ["CHARACTER/ASH_WORKS/2.png", "CHARACTER/ASH_WORKS/IMG_2216.png"]
            },
            {
                id: 444,
                order: 3,
                visible: false,
                title: "角色設計-Celestina Vale",
                titleEn: "Character Design — Celestina Vale",
                type: ["character"],
                imageFile: "CHARACTER/ASH_WORKS/3.png",
                youtubeLink: "#",
                description: `## 角色設計課作業4
設計作為機械母體的反派，能源源不斷的產生彈殼怪，背部的裝置靈感來自於椎間盤的結構，擠出脫落的彈殼會變形成彈殼怪`,
                descriptionEn: `## Character Design Assignment 4
Designed as the mechanical matriarch villain capable of endlessly spawning bullet-casing minions. Her dorsal apparatus is inspired by human intervertebral discs—ejecting spent casings that transform into minions.`,
                software: "procreate",
                images: ["CHARACTER/ASH_WORKS/3.png", "CHARACTER/ASH_WORKS/IMG_2549(1).png"]
            },
            {
                id: 5,
                order: 20,
                visible: true,
                title: "遊戲預告-Breaking toys-syuff MR.Potato ",
                titleEn: "Game Trailer — Breaking Toys: Stuff Mr. Potato",
                type: ["storyboard"],
                videoFile: "storyboard/toy_story/11.4Finalcut02.mp4",
                poster: "storyboard/toy_story/6.png",
                youtubeLink: "#",
                description: `## 課堂小組作業
挑選知名ip重新創造故事，我們小組選擇改編「玩具總動員」ip並製作成遊戲，將胡迪丟進毒品與腐敗橫行的墨西哥，為了拯救主人成為一方大毒梟
個人負責部分；分鏡設計、音效設計、概念圖繪製

## 預告劇情大綱
胡迪從小陪著安德烈成長，但受迫于於環境，安德烈成為一名毒販，但本性善良的安德烈顯然不適合這行，多次鋌而走險的他只剩下了最後一次機會；使用彈頭先生運送大量毒品越過邊境，但這個計畫依舊被警官察覺了，胡迪為了主人，只能賭上一切...

完整影片如下
`,
                descriptionEn: `## Group Project
A dark game adaptation of a famous IP. Our team reimagined "Toy Story" in crime-ridden Mexico, where Woody rises as a drug lord to save his owner.
My Role: Storyboard Design, Sound Design, and Concept Art.

## Trailer Synopsis
Woody grew up alongside Andy, who was forced by circumstance into the cartel trade. Too kind-hearted for the criminal underworld, Andy is down to his last chance: smuggling narcotics across the border inside Mr. Potato Head. When the police catch wind of the operation, Woody must risk everything to save his owner...

Full video below.`,
                software: "Photoshop",
                images: ["storyboard/toy_story/11.4Final.mp4", "storyboard/toy_story/555.png", "storyboard/toy_story/666.mp4"]
            },
            {
                id: 7,
                order: 30,
                visible: true,
                title: "動態分鏡-bulb",
                titleEn: "Animatic Storyboard — BULB",
                type: ["storyboard"],
                videoFile: "storyboard/bulb/1_2.mp4",
                poster: "storyboard/bulb/18 005425.png",
                youtubeLink: "#",
                description: `## 分鏡設計練習
「我缺少了哪部分，或是改變到那個程度，我就不是我了呢？」

## 核心主旨
物品其實更容易出現這個情況，當一個物品失去了原本的功能，它存在的意義又是什麼呢，漫無目的活著是很痛苦的，片中主角選擇用激進的方式完成他的與生俱來的使命；照亮所有人，彰顯了自己的存在，但也就此消散，以近乎欺瞞自己的方式為自己重新找到意義。

完整影片如下`,
                descriptionEn: `## Storyboard Study
"What part of me must go missing—or how much must I change—before I am no longer myself?"

## Core Theme
Objects face this existential question even more starkly than humans: when an object loses its intended function, what is the meaning of its existence? Living without purpose is agonizing. The protagonist chooses a radical path to fulfill its innate mission—illuminating everyone to prove its existence, only to burn out and vanish in a bittersweet act of self-redemption.

Full video below.`,
                software: "Photoshop",
                images: ["storyboard/bulb/BUlB.mp4", "storyboard/bulb/IMG_2686.png", "storyboard/bulb/IMG_2688.png"]
            },
            {
                id: 7,
                order: 40,
                visible: true,
                title: "手機廣告-poco C65-Indesteructible",
                titleEn: "Commercial Storyboard — POCO C65: Indestructible",
                type: ["storyboard"],
                videoFile: "storyboard/poco_C65/poco C65-cut.mp4",
                poster: "storyboard/poco_C65/20255.png",
                youtubeLink: "#",
                description: `## 手機創意廣告分鏡練習
設定主題為「Poco c65-無堅不摧」

## 故事設定
設定了一隻邪惡機器人入侵了城市，機器人摧毀了一切，但手機透過堅固的外殼反殺了機器人，凸顯手機的堅不可摧。

完整影片如下
`,
                descriptionEn: `## Creative Commercial Storyboard
Theme: "POCO C65 — Indestructible"

## Synopsis
A giant evil robot invades and devastates the city, only to be defeated by the sheer durability of the phone's rugged shell—highlighting the device's indestructible build.

Full video below.`,
                software: "Photoshop/premiere pro",
                images: ["storyboard/poco_C65/poco C65-ok.mp4", "storyboard/poco_C65/1.png", "storyboard/poco_C65/2.png", "storyboard/poco_C65/3.png", "storyboard/poco_C65/4.png", "storyboard/poco_C65/5.png", "storyboard/poco_C65/6.png"]
            },
            {
                id: 177,
                order: 10,
                visible: false,
                title: "概念設計-Breaking toys-syuff MR.Potato",
                titleEn: "Concept Design — Breaking Toys: Stuff Mr. Potato",
                type: ["illustration", "scene"],
                videoFile: "illustration/Breaking_toy!stuff/The Last Duel_3.mp4",
                poster: "illustration/Breaking_toy!stuff/LOGO.png",
                youtubeLink: "#",
                description: `## 課堂小組專案
挑選知名ip重新創造故事，我們小組選擇改編「玩具總動員」ip並製作成遊戲，將胡迪丟進毒品與腐敗橫行的墨西哥，為了拯救主人成為一方大毒梟

## 負責部分
遊戲地圖設計、概念圖繪製
使用組員搭建的地圖blocking繪製色彩概念圖，確定遊戲色調
以下為遊戲展示影片與概念圖色彩參考
`,
                descriptionEn: `## Group Project
A dark game adaptation of "Toy Story" set in cartel-controlled Mexico, where Woody becomes a drug kingpin to rescue his owner.

## My Role
Level Map Design & Color Key Concept Art.
Painted color keys over 3D level blockouts built by teammates to establish the game's mood and lighting palette.
Gameplay showcase and color concept references below.`,
                software: "Photoshop",
                images: ["illustration/Breaking_toy!stuff/The Last Duel_1.mp4", "illustration/Breaking_toy!stuff/01.jpg", "illustration/Breaking_toy!stuff/03.png", "illustration/Breaking_toy!stuff/333.jpg", "illustration/Breaking_toy!stuff/factory_refMap.jpg"]
            },
            {
                id: 178,
                order: 111,
                visible: true,
                title: "原創插畫-浩☆瀚☆無☆垠☆",
                titleEn: "Original Illustration — Boundless Expanse",
                type: ["illustration"],
                imageFile: "illustration/me/5948.png",
                youtubeLink: "#",
                description: `「交雜生長的高樓聳立於不見蹤影的地面，而你卻只能蝸居在這罐頭中。」

此圖為香港旅遊的觀後感。`,
                descriptionEn: `"Tangled skyscrapers tower above a ground nowhere to be seen, while you are confined inside this tiny tin can."

An illustration inspired by my travels in Hong Kong.`,
                software: "Photoshop",
                images: ["illustration/me/Pt2.png", "illustration/me/IMG_3862.jpeg", "illustration/me/IMG_3863.jpeg", "illustration/me/IMG_3864.jpeg"]
            },
            {
                id: 18,
                order: 6,
                visible: true,
                title: "角色設計-紙上談兵",
                titleEn: "Character Design — Paper Warfare",
                type: ["character"],
                videoFile: "CHARACTER/FIGHT/431123.mp4",
                poster: "CHARACTER/FIGHT/185011.png",
                youtubeLink: "https://youtu.be/bqWo5JO5nlQ?si=zNkxkHbOH6qYhYG1",
                description: `## 遊戲企劃設計作業
立法院&塔防
立法院的混亂事件被放大成為一場紙上戰爭。角色以剪貼報紙風呈現，象徵資訊混亂、政治碰撞與輿論交鋒。

## 設計理念
"紙上談兵"遊戲名稱還有雙關之意，角色與場景皆由報紙剪貼而成，象徵民眾所能見到立院內發生的一切也都是透過不同媒體主觀理解後產生的，也有官員作秀之意

## 負責工作
角色設計、動畫
傅崐萁、柯建銘：坦克
沈伯洋、許巧芯：射手
王定宇、馬文君：戰士
韓國瑜：主席台主堡

玩法展示在本頁底部`,
                descriptionEn: `## Game Design Project
Legislative Yuan & Tower Defense.
Chaotic parliamentary clashes are amplified into a literal paper war. Characters are crafted in a newspaper-cutout collage style, symbolizing media chaos, political collision, and public opinion battles.

## Design Concept
The title "Paper Warfare" (紙上談兵) is a double entendre: both characters and stages are assembled from newspaper clippings, reflecting how everything the public witnesses in parliament is filtered through subjective media narratives and political theatrics.

## My Role
Character Design & Animation
Fu Kun-chi, Ker Chien-ming: Tanks
Puma Shen, Hsu Chiao-hsin: Rangers
Wang Ting-yu, Ma Wen-chun: Fighters
Han Kuo-yu: Podium Main Base

Gameplay demo linked at the bottom.`,
                software: "Photoshop",
                images: ["CHARACTER/FIGHT/12.png", "CHARACTER/FIGHT/622_loop.mp4",
                    "CHARACTER/FIGHT/534_loop.mp4",
                    "CHARACTER/FIGHT/554_loop.mp4",
                    "CHARACTER/FIGHT/829_loop.mp4",
                    "CHARACTER/FIGHT/22_loop.mp4",
                    "CHARACTER/FIGHT/11_loop.mp4",]
            },
            {
                id: 17,
                order: 10,
                visible: true,
                title: "場景設計-Biomimetic Murder",
                titleEn: "Environment Design — Biomimetic Murder",
                type: ["scene", "illustration"],
                videoFile: "scene/FUTURE/The Last Duel_21.mp4",
                poster: "scene/FUTURE/33.png",
                youtubeLink: "#",
                description: `## 設計理念場景練習
由雪山實驗室開始的一連串針對仿生人的謀殺，一切線索似乎都指向某種狂熱的信仰`,
                descriptionEn: `## Environment Concept Study
A string of serial murders targeting androids begins at a snow-mountain laboratory—every clue pointing toward a fanatical cult.`,
                software: "Photoshop",
                images: ["scene/FUTURE/2911.png", "scene/FUTURE/33.png", "scene/FUTURE/007.png", "scene/FUTURE/17.png"]
            }
        ];
