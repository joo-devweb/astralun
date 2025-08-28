import search from 'yt-search';
import axios from 'axios';
import setting from '../setting.js';

async function getYouTubeData(url) {
   try {
    
       const apiKey = setting.apiKeys.betaBotz;
       if (!apiKey) {
           throw new Error('API key untuk BetaBotz tidak ditemukan di file setting.js');
       }
       
       const { data } = await axios.get(`https://api.betabotz.eu.org/api/download/yt?url=${url}&apikey=${apiKey}`);
       
       if (data.status && data.result && data.result.mp3) {
           return data;
       } else {
           throw new Error(data.message || 'Format respons API tidak valid atau gagal mendapatkan link MP3.');
       }
   } catch (e) {
       throw new Error(`Gagal menghubungi API: ${e.message}`);
   }
}

export const handle = {
    command: ['play', 'song', 'ytplay'],
    help: ['song <judul lagu>'],
    tag: ['music'],
    run: async ({ sock, msg, args, botState }) => {
        const query = args.join(' ');
        if (!query) {
    
            throw `Masukkan judul lagu atau link YouTube!\n\n*Contoh:*\n${botState.prefix}play a wonderful world`;
        }
        
        const searchResult = await search(query);
        const video = searchResult.videos[0];

        if (!video) throw 'Lagu tidak ditemukan. Coba gunakan kata kunci yang lain.';
        if (video.seconds >= 3600) throw 'Video berdurasi lebih dari 1 jam tidak diizinkan.';

        const downloadData = await getYouTubeData(video.url);
        
        const caption = `
┌─「 *YouTube Play* 」

│ ✑ *Judul:* ${video.title}

│ ✑ *Durasi:* ${video.timestamp}

│ ✑ *Artis:* ${video.author.name}

└────
        `;

        await sock.sendMessage(msg.key.remoteJid, {
            text: caption,
            contextInfo: {
                externalAdReply: {
                    title: video.title,
                    body: `Durasi: ${video.timestamp} | Penonton: ${video.views.toLocaleString()}`,
                    thumbnailUrl: video.image,
                    sourceUrl: video.url,
                    mediaType: 1,
                    renderLargerThumbnail: true
                }
            }
        }, { quoted: msg });
        
        await sock.sendMessage(msg.key.remoteJid, {
            audio: { url: downloadData.result.mp3 },
            mimetype: 'audio/mpeg',
            fileName: `${video.title}.mp3`,
            ptt: true
        }, { quoted: msg });
    }
};