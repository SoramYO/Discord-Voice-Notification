require('dotenv').config();

const { Client, GatewayIntentBits, Events } = require('discord.js');
const {
    joinVoiceChannel,
    createAudioPlayer,
    createAudioResource,
    AudioPlayerStatus,
    VoiceConnectionStatus
} = require('@discordjs/voice');
const gTTS = require('gtts');
const fs = require('fs');
const path = require('path');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

const activeConnections = new Map();
const audioQueues = new Map();

const PREFIX = '!';

// ===== TEXT TO SPEECH =====
function generateSpeech(text, outputPath) {
    return new Promise((resolve) => {
        try {
            const gtts = new gTTS(text, 'vi');
            gtts.save(outputPath, err => {
                resolve(!err);
            });
        } catch {
            resolve(false);
        }
    });
}

// ===== AUDIO QUEUE =====
async function playAudio(connection, audioPath) {
    const guildId = connection.joinConfig.guildId;

    if (!audioQueues.has(guildId)) {
        audioQueues.set(guildId, []);
    }

    const queue = audioQueues.get(guildId);
    queue.push(audioPath);

    if (queue.length === 1) {
        processQueue(connection, guildId);
    }
}

async function processQueue(connection, guildId) {
    const queue = audioQueues.get(guildId);
    if (!queue || queue.length === 0) return;

    const audioPath = queue[0];
    if (!fs.existsSync(audioPath)) {
        queue.shift();
        return processQueue(connection, guildId);
    }

    const player = createAudioPlayer();
    const resource = createAudioResource(audioPath);

    player.play(resource);
    connection.subscribe(player);

    player.on(AudioPlayerStatus.Idle, () => {
        queue.shift();
        fs.existsSync(audioPath) && fs.unlinkSync(audioPath);
        if (queue.length > 0) {
            processQueue(connection, guildId);
        }
    });

    player.on('error', () => {
        queue.shift();
        if (queue.length > 0) {
            processQueue(connection, guildId);
        }
    });
}

// ===== COMMAND =====
client.on(Events.MessageCreate, async (message) => {
    if (message.author.bot) return;
    if (!message.content.startsWith(PREFIX)) return;

    const command = message.content.slice(1).toLowerCase();

    if (command === 'join') {
        const voiceChannel = message.member.voice.channel;
        if (!voiceChannel) {
            return message.reply('Bạn cần vào voice channel trước');
        }

        if (activeConnections.has(message.guild.id)) {
            return message.reply('Bot đã ở trong voice rồi');
        }

        const connection = joinVoiceChannel({
            channelId: voiceChannel.id,
            guildId: message.guild.id,
            adapterCreator: message.guild.voiceAdapterCreator,
        });

        activeConnections.set(message.guild.id, {
            connection,
            channelId: voiceChannel.id
        });

        connection.on(VoiceConnectionStatus.Ready, () => {
            console.log('Bot đã vào voice');
        });

        message.reply('Bot đã vào voice');
    }

    if (command === 'leave') {
        const data = activeConnections.get(message.guild.id);
        if (!data) return;

        data.connection.destroy();
        activeConnections.delete(message.guild.id);
        audioQueues.delete(message.guild.id);
        message.reply('Bot đã rời voice');
    }
    if(command === 'speak'){
        const text = message.content.slice(6).trim();
        const data = activeConnections.get(message.guild.id);
        if (!data) {
            return message.reply('Bot chưa vào voice channel');
        }
        const file = path.join(__dirname, `tts_${Date.now()}.mp3`);
        if (await generateSpeech(text, file)) {
            playAudio(data.connection, file);
            message.reply('Đang phát âm thanh');
        } else {
            message.reply('Lỗi khi tạo âm thanh');
        }
    }
});

// ===== VOICE STATE =====
client.on(Events.VoiceStateUpdate, async (oldState, newState) => {
    const data = activeConnections.get(newState.guild.id);
    if (!data) return;

    const member = newState.member;
    if (!member || member.user.bot) return;

    const botChannelId = data.channelId;
    const userName = member.displayName || member.user.username;

    // Vào phòng
    if (oldState.channelId !== botChannelId && newState.channelId === botChannelId) {
        const file = path.join(__dirname, `tts_${Date.now()}.mp3`);
        if (await generateSpeech(userName, file)) {
            playAudio(data.connection, file);
        }
    }

    // Rời phòng
    if (oldState.channelId === botChannelId && newState.channelId !== botChannelId) {
        const file = path.join(__dirname, `tts_${Date.now()}.mp3`);
        if (await generateSpeech(userName, file)) {
            playAudio(data.connection, file);
        }

        const channel = newState.guild.channels.cache.get(botChannelId);
        const humans = channel.members.filter(m => !m.user.bot);

        if (humans.size === 0) {
            setTimeout(() => {
                data.connection.destroy();
                activeConnections.delete(newState.guild.id);
                audioQueues.delete(newState.guild.id);
            }, 2000);
        }
    }
});

// ===== READY =====
client.on(Events.ClientReady, () => {
    console.log(`Bot đăng nhập: ${client.user.tag}`);
});

// ===== LOGIN =====
client.login(process.env.DISCORD_TOKEN);
