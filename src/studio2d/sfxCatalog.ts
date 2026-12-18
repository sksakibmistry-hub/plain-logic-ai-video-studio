/**
 * Reusable CC0 sound pack catalog (`public/audio/pack/`) + crisp UI SFX (`sfx-v2-*`)
 * for Plain Logic 2D documentary compositions.
 */
export const STUDIO_SFX_PACK = {
  transitions: {
    whooshFast: "audio/pack/transitions/whoosh-fast.mp3",
    whooshQuick: "audio/pack/transitions/whoosh-quick.mp3",
    whooshSwipe: "audio/pack/transitions/whoosh-swipe.mp3",
    whooshDeep: "audio/pack/transitions/whoosh-deep.mp3",
    riserShort: "audio/pack/transitions/riser-short.mp3",
    cardSlideUp: "audio/pack/transitions/card-slide-up.mp3",
    cardSlideDown: "audio/pack/transitions/card-slide-down.mp3",
  },
  impacts: {
    bassHitSoft: "audio/pack/impacts/bass-hit-soft.mp3",
    bassHitCinematic: "audio/pack/impacts/bass-hit-cinematic.mp3",
    dramaticHit: "audio/pack/impacts/dramatic-hit.mp3",
    dataReveal: "audio/pack/impacts/data-reveal.mp3",
  },
  foley: {
    paperSlide: "audio/pack/foley/paper-slide.mp3",
    pencilDraw: "audio/pack/foley/pencil-draw.mp3",
    markerSwipe: "audio/pack/foley/marker-swipe.mp3",
    digitalTick: "audio/pack/foley/digital-tick.mp3",
    counterTyping: "audio/pack/foley/counter-typing.mp3",
    mapPinDrop: "audio/pack/foley/map-pin-drop.mp3",
    popIn: "audio/pack/foley/pop-in.mp3",
    softBell: "audio/pack/foley/soft-bell.mp3",
    glassConfirm: "audio/pack/foley/glass-confirm.mp3",
  },
  engineering: {
    metalClank: "audio/pack/engineering/metal-clank.mp3",
    steelLock: "audio/pack/engineering/steel-lock.mp3",
    mechanicalSwitch: "audio/pack/engineering/mechanical-switch.mp3",
    electricPulse: "audio/pack/engineering/electric-pulse.mp3",
  },
  ambience: {
    windValley: "audio/pack/ambience/wind-valley.mp3",
    riverFlow: "audio/pack/ambience/river-flow.mp3",
    cityTrafficDistant: "audio/pack/ambience/city-traffic-distant.mp3",
  },
  music: {
    curiousAmbience: "audio/pack/music/curious-ambience.mp3",
    morningPianoAmbient: "audio/pack/music/morning-piano-ambient.mp3",
    mellowDocumentary: "audio/pack/music/mellow-documentary.mp3",
    plainLogic6m04s: "audio/pack/music/plain-logic-documentary-6m04s.mp3",
  },
  uiMicro: {
    laserTick: "audio/sfx-v2-laser-tick.mp3",
    button: "audio/sfx-v2-button.mp3",
    bubblePop: "audio/sfx-v2-bubble-pop.mp3",
    shutter: "audio/sfx-v2-shutter.mp3",
    uiClick: "audio/sfx-v2-ui-click.mp3",
    popSeq: "audio/sfx-v2-pop-seq.mp3",
    keycapBurst: "audio/sfx-v2-keycap-burst.mp3",
    pop: "audio/sfx-v2-pop.mp3",
    flipcard: "audio/sfx-v2-flipcard.mp3",
    successBell: "audio/sfx-v2-success-bell.mp3",
    glassPing: "audio/sfx-v2-glass-ping.mp3",
  },
} as const;
