const { MessageEmbed, MessageButton, MessageActionRow } = require("discord.js");

module.exports = {
  name: "about",
  category: "info",
  aliases: ["botinfo", "bi"],
  description: "To get information about this bot!",
  args: false,
  usage: "",
  permission: [],
  owner: false,
  execute: async (message, args, client, prefix) => {
    const scount = client.guilds.cache.size;

    let mcount = 0;
    client.guilds.cache.forEach((guild) => {
      mcount += guild.memberCount;
    });

    const button = new MessageActionRow().addComponents(
      new MessageButton()
        .setLabel(`About Ruby`)
        .setStyle("SECONDARY")
        .setDisabled(false)
        .setCustomId("about_Ruby")
        .setEmoji("<:emoji_9:1126930720317780158>"),
      new MessageButton()
        .setLabel(`Developers`)
        .setStyle("SECONDARY")
        .setDisabled(false)
        .setCustomId("about_developers")
        .setEmoji("<:team:1159456870134722600>")
    );

    const embed = new MessageEmbed()
      .setColor(
        message.guild.me.displayHexColor !== "#000000"
          ? message.guild.me.displayHexColor
          : client.config.embedColor
      )
      .setAuthor(
        `${client.user.username}`,
        client.user.displayAvatarURL(),
        "https://dsc.gg/ruby-hq"
      )
      .setDescription(
        `** <a:dots:1159454198669262958> Ruby Is a Well-Developed Music bot to provide you the best quality music possible! Try Ruby Now!**`
      )
      .setThumbnail(
        `https://cdn.discordapp.com/avatars/1127863612896182302/89bbeaf5b0900c5096c58599242d03ea.png?size=1024`
      )
      .setImage(
        `https://cdn.discordapp.com/attachments/1117833912371138560/1123895014846631956/standard_2.gif`
      )
      .addField(
        `**<a:dots:1159454198669262958> Statistics Overview**`,
        `<:discord:1149230651204173894> Servers: ${scount}\n<a:users:1149200844294717441> Users: ${mcount}\n<a:ping:1149231414731096115> Bot Ping: ${client.ws.ping}ms`
      );

    const sentMessage = await message.channel.send({
      embeds: [embed],
      components: [button],
    });

    const collector = sentMessage.createMessageComponentCollector({
      time: 180000, // 3 minutes timeout
    });

    collector.on("collect", (interaction) => {
      if (interaction.customId === "about_Ruby") {
        const newEmbed = new MessageEmbed()
          .setColor(
            message.guild.me.displayHexColor !== "#000000"
              ? message.guild.me.displayHexColor
              : client.config.embedColor
          )
          .setDescription(
            `** <a:dots:1159454198669262958> Ruby Is a Well-Developed Music bot to provide you the best quality music possible! Try Ruby Now!**`
          )
          .setThumbnail(
            `https://cdn.discordapp.com/avatars/1127863612896182302/89bbeaf5b0900c5096c58599242d03ea.png?size=1024`
          )
          .setImage(
            `https://cdn.discordapp.com/attachments/1117833912371138560/1123895014846631956/standard_2.gif`
          )
          .addField(
            `**<a:dots:1159454198669262958> Statistics Overview**`,
            `<:discord:1149230651204173894> Servers: ${scount}\n<a:users:1149200844294717441> Users: ${mcount}\n<a:ping:1149231414731096115> Bot Ping: ${client.ws.ping}ms`
          );

        interaction.update({ embeds: [newEmbed] });

        // Update the button style to SECONDARY
        interaction.message.components[0].components[0].setStyle("SECONDARY");
      } else if (interaction.customId === "about_developers") {
        const newEmbed = new MessageEmbed()
          .setColor(
            message.guild.me.displayHexColor !== "#000000"
              ? message.guild.me.displayHexColor
              : client.config.embedColor
          )
          .addField(
            "Developers",
            "**TEAM OVERVIEW:**\<:rrr:1160936226245853287><:uuu:1160936285049978922><:bbb:1160936321888551043><:yyy:1160936363248599050>\n\n**Developer:**\n<a:thunder2:1150783806714949664> [Avi](http://discord.com/users/1144955610236997683)\n<a:thunder2:1150783806714949664> [Nikhil](http://discord.com/users/495488713791635458)\n**Owners :**\n<a:nxt_yellowcrown:1161315929301471332> [ ﾔ CrxzY](http://discord.com/users/1142084462478368861)\n<a:nxt_yellowcrown:1161315929301471332> [Abhinav](http://discord.com/users/910894705670226012)"
          );

        interaction.update({ embeds: [newEmbed] });

        // Update the button style to SECONDARY
        interaction.message.components[0].components[1].setStyle("SECONDARY");
      }
    });

    collector.on("end", () => {
      sentMessage.edit({ components: [] });
    });
  },
};
