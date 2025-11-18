const { Client } = require("discord.js-selfbot-v11");
const client = new Client();

client.on("ready", () => {
  client.user.setActivity("YOU TEXT HERE", {
    type: "STREAMING",
    url: "https://www.twitch.fr"
  });
  console.log(`${client.user.username} Successfully Logged in!`);
});

client.login("ODE3NDQ3ODU3MjgzMzk5NzMw.YEJppA.EAIIQjbuGooiL63w1uxCBbE1ghg");
