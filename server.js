const {
    SlashCommandBuilder,
    EmbedBuilder
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('server')
        .setDescription('Shows server info'),

    async execute(interaction) {

        const guild = interaction.guild;

        const embed = new EmbedBuilder()
            .setTitle(guild.name)
            .addFields(
                {
                    name: 'Members',
                    value: `${guild.memberCount}`
                },
                {
                    name: 'Server ID',
                    value: guild.id
                }
            )
            .setColor('Blue');

        await interaction.reply({
            embeds: [embed]
        });
    }
};
