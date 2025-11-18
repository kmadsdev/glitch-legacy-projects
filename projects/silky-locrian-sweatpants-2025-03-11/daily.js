const Discord = require("discord.js");
const db = require("quick.db");
const ms = require("parse-ms");
exports.run = async (bot, message, args) => {
    let emprego = db.fetch(médico_${message.author.id})
    if (emprego < 1) return message.reply("Você não está contratado nesse emprego, use 'empregoe saíba mais")
    let ganhar = await db.fetch(consultar_${message.author.id})
    let tempo = 21600000
    if (ganhar !== null & tempo - (Date.now() - ganhar) > 0) {
        let time = ms(tempo - (Date.now() - ganhar));
        message.reply(Aguarde **${time.hours}h ${time.minutes}m e ${time.seconds}s** para executar o comando novamente!)
    } else {
        db.add(cartão_${message.author.id}, 800)
        let embed = new Discord.MessageEmbed()
        .setTitle("Sucesso!")
        .setColor("RANDOM")
        .setDescription(${message.author} trabalhou como médico e ganhou **F$ 800**)
        .setTimestamp()
        message.channel.send(embed)
    }
}
exports.help = {
    name: "!consultar"
}
const Discord = require("discord.js");
const db = require("quick.db");
const ms = require("parse-ms")
exports.run = async (bot, message, args) => {
  let timeout = 86400000 
    let amount = 100
    let daily = await db.fetch(daily_${message.author.id})
    if (daily !== null & timeout - (Date.now() - daily) > 0) {
      let time = ms(timeout - (Date.now() - daily));
      message.reply(Você já coletou sua recompensa diária! Colete novamente em **${time.hours}h ${time.minutes}m e ${time.seconds}s!**)
    } else {
      db.add(xp_${message.author.id}, 1)
      db.add(money_${message.author.id}, amount)
      db.set(daily_${message.author.id}, Date.now())
      let embed = new Discord.MessageEmbed()
      .setTitle("Daily!")
      .setColor("RANDOM")
      .setDescription(<@${message.author.id}> coletou **F$${amount}** com sucesso! Confira seu Saldo!
Quer mais F$ e ostentar com seus amigos? Compre R$ no [Servidor de Suporte!](https://discord.gg/bqaDx68VYR))
      .setTimestamp()
      message.channel.send(embed)
    }
}
exports.help = {
name: "!daily"
}