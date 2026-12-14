/// <reference types="@valenced/themes-api" />

const viceCity = {
    // Transparent so the gradient shows behind and below the typing bar (was solid '#1d0b1b', which hid it)
    BACKGROUND_BASE_LOWER: '#1d0b1b00',
    // Keeps the channel header solid now that BACKGROUND_BASE_LOWER is transparent
    STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#1d0b1b',
    BACKGROUND_SURFACE_HIGH: '#3b1636b3',

    // Typing bar: a light dark tint over the gradient, so it picks up the yellow/orange at the bottom
    MOBILE_CHATINPUT_BACKGROUND_DEFAULT: '#00000040',
    MOBILE_CHATINPUT_BACKGROUND_ACTIVE: '#00000059',
}

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('viceCity', { name: 'Vice City' })

        themes.registerTheme('viceCity', 'viceCity', {
            name: 'Pick the colors of Vice City',
            // Overrides selected semantic surface/overlay tokens while keeping Discord's defaults for the rest.
            getColors: () => ({
                semantic: {
                    dark: viceCity,
                    darker: viceCity,
                    midnight: viceCity,
                    light: viceCity,
                },
            }),
            background: {
                path: 'assets/background.png',
                opacity: 1,
                blur: 0,
                dimming: 0.6,
            },
        })
    },
})