# 宇宙只有一个月亮 · MV

一支用代码画出来的纸雕动画 MV，6 分 05 秒，1080p，24 帧。

没有视频生成，也没有实拍素材：每一帧都由 JavaScript 在 Canvas 上画出纸片、投影和灯光，再交给 ffmpeg 合成。

故事发生在一颗纸做的小星球上。每去过一个地方，星球上就长出一块；天上的月亮从细月牙慢慢变圆，最后落进星球空着的心口。

## 运行

需要 Node 20+、ffmpeg、Python 3.11+。

```sh
npm install
pip install -r requirements.txt
sh tools/fetch_fonts.sh        # 下载霞鹜文楷

# 看单帧或联系表，不需要歌曲
node src/film.js still 9.5 104 187.4           # 生成 t_9.5.jpg 等
node src/film.js sheet sheet.jpg 3 9.5 24 47   # 三列拼图

# 渲染整片：先把歌放到 audio/song.mp3
sh build.sh                    # 输出 build/film.mp4
```

双核机器渲染整片大约 25 分钟。每个镜头单独存成一个文件，改了哪场就只重渲哪场：

```sh
node tools/render.js wed room && sh build.sh
```

相邻镜头的转场画在后一个镜头里，所以改动一场时，把它后面那场也一起重渲。

## 结构

| 文件 | 内容 |
|---|---|
| `src/paper.js` | 纸片引擎：投影、受光边、纸纹、透光和辉光 |
| `src/people.js` | 两个纸偶：表情、手臂和腿、走坐跪、背影、各场景服装 |
| `src/planet.js` | 会逐块长大的小星球，以及外面的层层云 |
| `src/props.js` `plush.js` `kit.js` | 楼、树、舞台、毛绒玩具，烟花、花瓣、气泡等通用零件 |
| `src/scenes1.js` `scenes2.js` `scenes3.js` | 58 个镜头，按时间顺序排列 |
| `src/film.js` | 时间线、转场、逐字点亮的字幕，以及单帧和分段渲染 |
| `src/util.js` | 缓动函数和 106 BPM 的节拍网格 |
| `data/lyrics.json` | 每个字开始唱的时间 |
| `tools/asr.py` `align.py` | 语音识别，再按拼音把识别结果和歌词对齐 |
| `tools/cover_base.js` `covers.py` | 各平台封面 |

每个镜头都是一个函数 `(S, t, u, d)`：`t` 是歌曲时间，`u` 是镜头内的时间，`d` 是镜头长度。画面只由时间决定，任何一帧都能单独渲染，结果始终一样。

## 换成自己的版本

片头副标题、印章小字、结尾卡片的日期和视频作者栏，都从 `personal.json` 读取。没有这个文件时用默认文字。

```sh
cp personal.example.json personal.json
```

`personal.json`、歌曲、照片和渲染结果都在 `.gitignore` 里，不会被提交。

纸偶的发型、眼镜和衣服在 `src/people.js`，改完可以用 `npm run characters` 看造型表。

## 说明

- 歌曲文件不在仓库里。音乐由 Suno 生成。
- 代码和画面由 Claude 编写，风格参考了 [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) 的"纸雕灯影"。
- 字体：[霞鹜文楷](https://github.com/lxgw/LxgwWenKai)，SIL Open Font License 1.1。
