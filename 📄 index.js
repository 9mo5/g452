require("dotenv").config();

const { 
  Client, 
  GatewayIntentBits 
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});


client.once("ready", () => {
  console.log(`✅ Bot Online: ${client.user.tag}`);
});


client.on("messageCreate", async (message) => {

  // تجاهل رسائل البوتات
  if (message.author.bot) return;


  const msg = message.content.toLowerCase();


  // ردود تلقائية
  if (msg === "السلام عليكم") {
    message.reply("وعليكم السلام ورحمة الله وبركاته 👋");
  }


  if (msg === "بوت") {
    message.reply("🤖 نعم أنا بوت ديسكورد جاهز للمساعدة!");
  }


  if (msg === "ping") {
    message.reply(`🏓 Pong! ${client.ws.ping}ms`);
  }


  // أمر معلومات
  if (msg === "!info") {
    message.reply(`
🤖 **معلومات البوت**

الاسم: ${client.user.username}
السيرفرات: ${client.guilds.cache.size}
`);
  }

});


client.login(process.env.TOKEN);
