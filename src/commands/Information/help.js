const { MessageEmbed, MessageActionRow, MessageSelectMenu } = require('discord.js');

module.exports = {
  name: 'help',
  category: 'Information',
  aliases: ['h'],
  description: 'Return all commands, or one specific command',
  args: false,
  usage: '',
  userPrams: [],
  botPrams: ['EMBED_LINKS'],
  owner: false,
  execute: async (message, args, client, prefix) => {
    const embed = new MessageEmbed()
      .setTitle(`${client.user.username} Help`)
      .setDescription(
        `Hello! <:Owner:1150772002425159801> ${message.author} , I am ${client.user.username}
       <a:arrow4:1149237962819764315> A complete Music Bot for your server
       <a:arrow4:1149237962819764315> Providing you the best quality music
        <a:dots:1159454198669262958> **[Invite](https://discord.com/api/oauth2/authorize?client_id=1145193397062217828&permissions=40534327786304&scope=bot%20applications.commands)** <a:dots:1159454198669262958> **[Support Server](https://dsc.gg/Rubyhq)** <a:dots:1159454198669262958> **[Vote](https://top.gg/bot/1127863612896182302/vote)**`
      )
      .addFields({
        name: `<:folder:1159457248423186452> My Command Categories:`,
        value: `<a:dots:1159454198669262958><a:Playing:1149201121810849843> Music \n<a:dots:1159454198669262958><:filter:1159457634177523785> Filters \n<a:dots:1159454198669262958><:settings:1159458229714165823> Settings \n<a:dots:1159454198669262958><:information:1159458251184816158> Information \n<a:dots:1159454198669262958><:Commands:1159458610422743150> All Commands`,
      })
      .setImage('https://media.discordapp.net/attachments/1155858691036282930/1159460942766145698/standard.gif?ex=65311b26&is=651ea626&hm=fc57e0de7dc07b7d07a5269f6607133f0b80080386de2632d900a914eefcb4ff&=&width=631&height=80')
      .setFooter({ text: '• Ruby Music 2023', iconURL: message.guild.iconURL({ dynamic: true }) })
      .setThumbnail('https://cdn.discordapp.com/attachments/1006962822363750401/1113186790745067680/discord-avatar-512-GDSK9.gif')
      .setThumbnail(client.user.displayAvatarURL())
      .setColor(client.embedColor)
      .setTimestamp()
      .setFooter({ text: `Requested by ${message.author.tag}`, iconURL: message.author.displayAvatarURL({ dynamic: true }) });

    const row = new MessageActionRow().addComponents(
      new MessageSelectMenu()
        .setCustomId('helpop')
        .setMinValues(1)
        .setMaxValues(1)
        .setPlaceholder('Ruby Music Help')
        .addOptions([
          {
            label: 'Music',
            value: 'music',
            emoji: '<:music:1161231606971891725>',
          },
          {
            label: ' Filter',
            value: 'filter',
            emoji: '<:filter:1126930855303057608>',
          },
          {
            label: ' Info',
            value: 'info',
            emoji: '<:info:1127201555561586738>',
          },
          {
            label: 'Settings',
            value: 'settings',
            emoji: '<:settings:1126930873359548536>',
          },
          {
            label: 'Playlist',
            value: 'playlist',
            emoji: '<:playyylist:1127204254147432468>',
          },
          {
            label: 'Home',
            value: 'home',
            emoji: '<:A15:1113210231061753947>',
          }
        ])
    )

    const m = await message.reply({ embeds: [embed], components: [row] })

    const row2 = new MessageActionRow()
      .addComponents(
        new MessageSelectMenu()
          .setCustomId('disable_h')
          .setDisabled(true)
          .setPlaceholder(`Timeout do ${prefix}help`)
          .addOptions([
            {
              label: 'Music',
              value: 'music',
              emoji: '🎼',
            },
            {
              label: ' Filter',
              value: 'filter',
              emoji: '🎙️',
            },
            {
              label: ' Info',
              value: 'info',
              emoji: 'ℹ️',
            },
            {
              label: 'Settings',
              value: 'settings',
              emoji: '⚙️',
            },
            {
              label: 'Playlist',
              value: 'playlist',
              emoji: '🗒️',
            },
            {
              label: 'Home',
              value: 'home',
              emoji: '🏠',
            }
          ])
      )


    const collector = m.createMessageComponentCollector({
      filter: (b) => {
        if (b.user.id === message.author.id) return true;
        else {
          b.reply({
            ephemeral: true,
            content: `Only **${message.author.tag}** can use this button, if you want then you've to run the command again.`,
          });
          return false;
        }
      },
      componentType: "SELECT_MENU",
      time: 60000,
      idle: 60000 / 2,
    });
    collector.on('end', async () => {
      if (!m) return;
      return m.edit({ components: [row2] }).catch(() => { });
    });

    collector.on("collect", (interaction) => {
      if (!interaction.deferred) interaction.deferUpdate();
      const options = interaction.values[0];
      let _commands;

      if (options === 'music') {
        _commands = client.commands
          .filter((x) => x.category && x.category === 'Music')
          .map((x) => `\`${x.name}\``);
        editEmbed = new MessageEmbed()
          .setColor(client.embedColor)
          .setDescription(_commands.join(', '))
          .setTitle('Music Commands')
          .setFooter({ text: `Total ${_commands.length} Music commands.` });
        if (!m) return;
        return m.edit({
          embeds: [editEmbed],
          components: [row],
        });
      }
      if (options === 'filter') {
        _commands = client.commands
          .filter((x) => x.category && x.category === 'Filters')
          .map((x) => `\`${x.name}\``);
        editEmbed = new MessageEmbed()
          .setColor(client.embedColor)
          .setDescription(_commands.join(', '))
          .setTitle('Filter Commands')
          .setFooter({ text: `Total ${_commands.length} Filter commands.` });
        if (!m) return;
        return m.edit({
          embeds: [editEmbed],
          components: [row],
        });
      }
      if (options === 'playlist') {
        _commands = client.commands
          .filter((x) => x.category && x.category === 'Playlist')
          .map((x) => `\`${x.name}\``);
        editEmbed = new MessageEmbed()
          .setColor(client.embedColor)
          .setDescription(_commands.join(', '))
          .setTitle('Playlist Commands')
          .setFooter({ text: `Total ${_commands.length} Playlist commands.` });
        if (!m) return;
        return m.edit({
          embeds: [editEmbed],
          components: [row],
        });
      }
      if (options === 'settings') {
        _commands = client.commands
          .filter((x) => x.category && x.category === 'Settings')
          .map((x) => `\`${x.name}\``);
        editEmbed = new MessageEmbed()
          .setColor(client.embedColor)
          .setDescription(_commands.join(', '))
          .setTitle('Settings Commands')
          .setFooter({ text: `Total ${_commands.length} Settings commands.` });
        if (!m) return;
        return m.edit({
          embeds: [editEmbed],
          components: [row],
        });
      }
      if (options === 'info') {
        _commands = client.commands
          .filter((x) => x.category && x.category === 'Information')
          .map((x) => `\`${x.name}\``);
        editEmbed = new MessageEmbed()
          .setColor(client.embedColor)
          .setDescription(_commands.join(', '))
          .setTitle('Information Commands')
          .setFooter({ text: `Total ${_commands.length} Information commands.` });
        if (!m) return;
        return m.edit({
          embeds: [editEmbed],
          components: [row],
        });
      }

      if (options === 'home') {
        if (!m) return;
        return m.edit({
          embeds: [embed],
          components: [row],
        });
      }
    }
    )

  },
};