const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const { ping } = require('bedrock-protocol');

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const SERVER_IP = "luyalsmp.enderman.cloud";
const SERVER_PORT = 45844;

const CHANNEL_ID = process.env.CHANNEL_ID;
const MESSAGE_ID = process.env.MESSAGE_ID;

async function getStatus() {
  try {
    const res = await ping({
      host: SERVER_IP,
      port: SERVER_PORT
    });

    return {
      online: true,
      players: res.playersOnline,
      max: res.playersMax,
      motd: res.motd,
      version: res.version
    };
  } catch {
    return { online: false };
  }
}

client.once('ready', async () => {
  const channel = await client.channels.fetch(CHANNEL_ID);
  const message = await channel.messages.fetch(MESSAGE_ID);

  setInterval(async () => {
    const s = await getStatus();

    const embed = new EmbedBuilder()
      .setTitle("Luyal SMP")
      .setColor(s.online ? "Green" : "Red")
      .addFields(
        { name: "Status", value: s.online ? "🟢 Online" : "🔴 Offline" },
        { name: "Players", value: s.online ? `${s.players}/${s.max}` : "—", inline: true },
        { name: "IP", value: "luyalsmp.enderman.cloud:45844" }
      )
      .setFooter({ text: "Auto-updating every 30s" });

    await message.edit({ embeds: [embed] });

  }, 30000);
});

client.login(process.env.TOKEN);
