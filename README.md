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

片子里有四处私人文字，都从项目根目录的 `personal.json` 读取。没有这个文件时，渲染出来的是公开版。

先复制模板：

```sh
cp personal.example.json personal.json
```

再改成自己的内容：

```json
{
  "subtitle": "小明  写给  小红",
  "stampNote": "2020.1.1",
  "cardDate": "2020.1.1",
  "artist": "小明 写给 小红"
}
```

| 字段 | 出现在哪里 | 不填时 |
|---|---|---|
| `subtitle` | 0:07 片名下面的小字 | 把我们唱成一首歌 |
| `stampNote` | 3:07 "小满"印章里的小字 | 持证上岗 |
| `cardDate` | 结尾桌上卡片的日期 | 画一颗爱心 |
| `artist` | 视频文件信息里的作者栏，画面上看不到 | 留空 |

四个字段都可以省略，只写想改的就行。

`personal.json`、歌曲、照片和渲染结果都在 `.gitignore` 里，不会被提交。真实信息只写进 `personal.json`，不要写进会被提交的 `personal.example.json`。

### 改完以后重新渲染

渲染过的镜头不会自动更新。新建或改了 `personal.json` 之后，重渲用到这些文字的四场：

```sh
node tools/render.js intro cert wed room && sh build.sh
```

### 同时保留私人版和公开版

有了 `personal.json`，默认渲染的就是私人版。加上 `PUB=1` 会忽略它，渲染公开版：

```sh
# 私人版
node tools/render.js intro cert wed room && sh build.sh
mv build/film.mp4 build/film_private.mp4

# 公开版
export PUB=1
node tools/render.js intro cert wed room && sh build.sh
mv build/film.mp4 build/film_public.mp4
unset PUB
```

两个版本都输出到 `build/film.mp4`，所以每渲完一版先改名，免得被下一版盖掉。

### 换形象

纸偶的发型、眼镜和衣服在 `src/people.js`，改完可以用 `npm run characters` 看造型表。

## 说明

- 歌曲文件不在仓库里。音乐由 Suno 生成。
- 代码和画面由 Claude 编写，风格参考了 [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) 的"纸雕灯影"。
- 字体：[霞鹜文楷](https://github.com/lxgw/LxgwWenKai)，SIL Open Font License 1.1。
