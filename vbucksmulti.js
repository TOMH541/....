const {
    SlashCommandBuilder,
    EmbedBuilder
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('bonusvbucks')
        .setDescription('Activate a bonus V-Bucks multiplier')

        .addStringOption(option =>
            option
                .setName('duration')
                .setDescription('Duration (1h, 2h, 1d, etc)')
                .setRequired(true)
        ),

    async execute(interaction) {

        const duration = interaction.options.getString('duration');

        /*
        =========================
        DURATION PARSER
        =========================
        */

        function parseDuration(str) {

            const match = str.match(/^(\d+)([mhd])$/);

            if (!match) return null;

            const value = parseInt(match[1]);
            const unit = match[2];

            let milliseconds = 0;

            if (unit === 'm') {
                milliseconds = value * 60 * 1000;
            }

            if (unit === 'h') {
                milliseconds = value * 60 * 60 * 1000;
            }

            if (unit === 'd') {
                milliseconds = value * 24 * 60 * 60 * 1000;
            }

            return milliseconds;
        }

        const ms = parseDuration(duration);

        if (!ms) {

            return interaction.reply({
                content:
                    'Invalid duration. Use formats like 30m, 1h, 1d.',
                ephemeral: true
            });
        }

        /*
        =========================
        TIMESTAMPS
        =========================
        */

        const now = Math.floor(Date.now() / 1000);

        const expires = Math.floor(
            (Date.now() + ms) / 1000
        );

        /*
        =========================
        EMBED
        =========================
        */

        const embed = new EmbedBuilder()
            .setTitle('🚀 Bonus V-Bucks Activated!')
            .setDescription(
                'A **1.5x** V-Bucks multiplier is now active!'
            )
            .setColor('Green')

            .addFields(
                {
                    name: '⏱️ Duration',
                    value: duration,
                    inline: true
                },

                {
                    name: '📅 Expires',
                    value:
                        `<t:${expires}:F>\n(<t:${expires}:R>)`,
                    inline: true
                },

                {
                    name: '👮 Started By',
                    value: interaction.user.toString(),
                    inline: true
                },

                {
                    name: '💸 Effect',
                    value:
                        'All V-Bucks earned during this period will be multiplied by **1.5x** (50% bonus).'
                }
            )

            .setFooter({
                text:
                    'Use /stopbonusvbucks to end early'
            })

            .setTimestamp();

        await interaction.reply({
            embeds: [embed]
        });
    }
};
