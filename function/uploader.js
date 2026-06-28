const fs = require('fs')
const Crypto = require("crypto")
const ff = require('fluent-ffmpeg')
const webp = require("node-webpmux")
const axios = require('axios')
const BodyForm = require('form-data')

async function imageToWebp(media) {
  const tmpFileOut = `./options/sticker/${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
  const tmpFileIn = `./options/sticker/${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.jpg`

  fs.writeFileSync(tmpFileIn, media)

  await new Promise((resolve, reject) => {
    ff(tmpFileIn)
      .on("error", reject)
      .on("end", () => resolve(true))
      .addOutputOptions([
        "-vcodec",
        "libwebp",
        "-vf",
        "scale='min(320,iw)':min'(320,ih)':force_original_aspect_ratio=decrease,fps=15, pad=320:320:-1:-1:color=white@0.0, split [a][b]; [a] palettegen=reserve_transparent=on:transparency_color=ffffff [p]; [b][p] paletteuse"
      ])
      .toFormat("webp")
      .save(tmpFileOut)
  })

  const buff = fs.readFileSync(tmpFileOut)
  fs.unlinkSync(tmpFileOut)
  fs.unlinkSync(tmpFileIn)
  return buff
}

async function videoToWebp(media) {
  const tmpFileOut = `./options/sticker/${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
  const tmpFileIn = `./options/sticker/${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.mp4`

  fs.writeFileSync(tmpFileIn, media)

  await new Promise((resolve, reject) => {
    ff(tmpFileIn)
      .on("error", reject)
      .on("end", () => resolve(true))
      .addOutputOptions([
        "-vcodec",
        "libwebp",
        "-vf",
        "scale='min(320,iw)':min'(320,ih)':force_original_aspect_ratio=decrease,fps=15, pad=320:320:-1:-1:color=white@0.0, split [a][b]; [a] palettegen=reserve_transparent=on:transparency_color=ffffff [p]; [b][p] paletteuse",
        "-loop",
        "0",
        "-ss",
        "00:00:00",
        "-t",
        "00:00:05",
        "-preset",
        "default",
        "-an",
        "-vsync",
        "0"
      ])
      .toFormat("webp")
      .save(tmpFileOut)
  })

  const buff = fs.readFileSync(tmpFileOut)
  fs.unlinkSync(tmpFileOut)
  fs.unlinkSync(tmpFileIn)
  return buff
}

async function writeExifImg(media, metadata) {
  let wMedia = await imageToWebp(media)
  const tmpFileIn = `./options/sticker/${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
  const tmpFileOut = `./options/sticker/${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
  fs.writeFileSync(tmpFileIn, wMedia)

  if (metadata.packname || metadata.author) {
    const img = new webp.Image()
    const json = { "sticker-pack-id": `https://github.com/rtwone/chitandabot`, "sticker-pack-name": metadata.packname, "sticker-pack-publisher": metadata.author, "emojis": metadata.categories ? metadata.categories : [""] }
    const exifAttr = Buffer.from([0x49, 0x49, 0x2A, 0x00, 0x08, 0x00, 0x00, 0x00, 0x01, 0x00, 0x41, 0x57, 0x07, 0x00, 0x00, 0x00, 0x00, 0x00, 0x16, 0x00, 0x00, 0x00])
    const jsonBuff = Buffer.from(JSON.stringify(json), "utf-8")
    const exif = Buffer.concat([exifAttr, jsonBuff])
    exif.writeUIntLE(jsonBuff.length, 14, 4)
    await img.load(tmpFileIn)
    fs.unlinkSync(tmpFileIn)
    img.exif = exif
    await img.save(tmpFileOut)
    return tmpFileOut
  }
}

async function writeExifVid(media, metadata) {
  let wMedia = await videoToWebp(media)
  const tmpFileIn = `./options/sticker/${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
  const tmpFileOut = `./options/sticker/${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
  fs.writeFileSync(tmpFileIn, wMedia)

  if (metadata.packname || metadata.author) {
    const img = new webp.Image()
    const json = { "sticker-pack-id": `https://github.com/rtwone/chitandabot`, "sticker-pack-name": metadata.packname, "sticker-pack-publisher": metadata.author, "emojis": metadata.categories ? metadata.categories : [""] }
    const exifAttr = Buffer.from([0x49, 0x49, 0x2A, 0x00, 0x08, 0x00, 0x00, 0x00, 0x01, 0x00, 0x41, 0x57, 0x07, 0x00, 0x00, 0x00, 0x00, 0x00, 0x16, 0x00, 0x00, 0x00])
    const jsonBuff = Buffer.from(JSON.stringify(json), "utf-8")
    const exif = Buffer.concat([exifAttr, jsonBuff])
    exif.writeUIntLE(jsonBuff.length, 14, 4)
    await img.load(tmpFileIn)
    fs.unlinkSync(tmpFileIn)
    img.exif = exif
    await img.save(tmpFileOut)
    return tmpFileOut
  }
}

async function writeExif(media, metadata) {
  let wMedia = /webp/.test(media.mimetype) ? media.data : /image/.test(media.mimetype) ? await imageToWebp(media.data) : /video/.test(media.mimetype) ? await videoToWebp(media.data) : ""
  const tmpFileIn = `./options/sticker/${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
  const tmpFileOut = `./options/sticker/${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
  fs.writeFileSync(tmpFileIn, wMedia)

  if (metadata.packname || metadata.author) {
    const img = new webp.Image()
    const json = { "sticker-pack-id": `https://github.com/rtwone/chitandabot`, "sticker-pack-name": metadata.packname, "sticker-pack-publisher": metadata.author, "emojis": metadata.categories ? metadata.categories : [""] }
    const exifAttr = Buffer.from([0x49, 0x49, 0x2A, 0x00, 0x08, 0x00, 0x00, 0x00, 0x01, 0x00, 0x41, 0x57, 0x07, 0x00, 0x00, 0x00, 0x00, 0x00, 0x16, 0x00, 0x00, 0x00])
    const jsonBuff = Buffer.from(JSON.stringify(json), "utf-8")
    const exif = Buffer.concat([exifAttr, jsonBuff])
    exif.writeUIntLE(jsonBuff.length, 14, 4)
    await img.load(tmpFileIn)
    fs.unlinkSync(tmpFileIn)
    img.exif = exif
    await img.save(tmpFileOut)
    return tmpFileOut
  }
}

async function toUrl(input, extension = 'jpg') {
  return new Promise(async (resolve, reject) => {
    try {
      let buffer;
      if (Buffer.isBuffer(input)) {
        buffer = input;
      } else if (typeof input === 'string') {
        buffer = fs.readFileSync(input);
      } else {
        return reject(new Error('Input must be a buffer or a file path'));
      }
      
      const timestamp = Date.now();
      const random = Math.random().toString(36).substring(2, 8);
      const filename = `${timestamp}_${random}.${extension}`;
      
      const GITHUB_TOKEN = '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';
      const GITHUB_REPO = 'RonzzYT22/assets';
      const GITHUB_PATH = 'uploads';
      
      const base64Content = buffer.toString('base64');
      const filePath = `${GITHUB_PATH}/${filename}`;
      
      await axios.put(
        `https://api.github.com/repos/${GITHUB_REPO}/contents/${filePath}`,
        {
          message: `Upload image ${filename}`,
          content: base64Content,
          branch: 'main'
        },
        {
          headers: {
            Authorization: `token ${GITHUB_TOKEN}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const rawUrl = `https://raw.githubusercontent.com/${GITHUB_REPO}/main/${filePath}`;
      resolve(rawUrl);
    } catch (error) {
      let errorMsg = 'Gagal upload gambar!';
      if (error.response?.status === 401) {
        errorMsg = 'Token GitHub tidak valid. Cek lagi tokennya!';
      } else if (error.response?.status === 404) {
        errorMsg = 'Repo tidak ditemukan. Cek lagi nama reponya!';
      } else {
        errorMsg = `Error: ${error.message}`;
      }
      reject(new Error(errorMsg));
    }
  });
}

module.exports = { imageToWebp, videoToWebp, writeExifImg, writeExifVid, writeExif, toUrl }