const {
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('punishplayer')
        .setDescription('Punish a player')

        .addStringOption(option =>
            option
                .setName('userid')
                .setDescription('Discord User ID')
                .setRequired(true)
        )

        .addStringOption(option =>
            option
                .setName('reason')
                .setDescription('Punishment reason')
                .setRequired(true)
        )

        .addStringOption(option =>
            option
                .setName('punishment')
                .setDescription('Punishment type')
                .setRequired(true)
                .addChoices(
                    { name: 'Ban', value: 'BAN' },
                    { name: 'Kick', value: 'KICK' },
                    { name: 'Timeout', value: 'TIMEOUT' }
                )
        )

        .addStringOption(option =>
            option
                .setName('proof')
                .setDescription('Proof URL')
                .setRequired(true)
        )

        .addStringOption(option =>
            option
                .setName('duration')
                .setDescription('Timeout duration')
                .setRequired(false)
        ),

    async execute(interaction) {

        const userId = interaction.options.getString('userid');
        const reason = interaction.options.getString('reason');
        const punishment = interaction.options.getString('punishment');
        const proof = interaction.options.getString('proof');
        const duration = interaction.options.getString('duration') || 'N/A';

        const embed = new EmbedBuilder()
            .setTitle('🔨 Punishment Request')
            .setColor('Yellow')
            .addFields(
                {
                    name: '👤 User ID',
                    value: userId,
                    inline: true
                },
                {
                    name: '⚖️ Punishment',
                    value: punishment,
                    inline: true
                },
                {
                    name: '⏱️ Duration',
                    value: duration,
                    inline: true
                },
                {
                    name: '📝 Reason',
                    value: reason
                },
                {
                    name: '📎 Proof',
                    value: proof
                },
                {
                    name: '👮 Moderator',
                    value: interaction.user.tag
                }
            )
            .setTimestamp();

        const buttons = new ActionRowBuilder()
            .addComponents(

                new ButtonBuilder()
                    .setCustomId('approve_' + userId + '_' + punishment)
                    .setLabel('Approve')
                    .setStyle(ButtonStyle.Success),

                new ButtonBuilder()
                    .setCustomId('deny_' + userId)
                    .setLabel('Deny')
                    .setStyle(ButtonStyle.Danger),

                new ButtonBuilder()
                    .setCustomId('revoke_' + userId)
                    .setLabel('Revoke')
                    .setStyle(ButtonStyle.Secondary)
            );

        const reviewChannel = await interaction.client.channels.fetch(
            process.env.REVIEW_CHANNEL_ID
        );

        await reviewChannel.send({
            embeds: [embed],
            components: [buttons]
        });

        await interaction.reply({
            content: 'Punishment request submitted.',
            ephemeral: true
        });
    }
};
