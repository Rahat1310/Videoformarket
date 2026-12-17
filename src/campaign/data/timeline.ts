/** Planned beats only. Final word timings must be conformed to supplied narration. */
export const timeline = [
  {id: 'hook', start: 0, end: 4, cue: 'SSC / next move', visualBridge: 'camera aperture'},
  {id: 'skills', start: 4, end: 7, cue: 'skill / future', visualBridge: 'graph stroke to flight route'},
  {id: 'china', start: 7, end: 11, cue: 'China / March 2027 / college', visualBridge: 'passport stamp to tuition ledger'},
  {id: 'scholarship', start: 11, end: 17, cue: '15000 / scholarship / 8000 / three years', visualBridge: 'strike-through to room floor'},
  {id: 'accommodation', start: 17, end: 21, cue: '2400 / accommodation', visualBridge: 'window to monitor'},
  {id: 'learning', start: 21, end: 24, cue: 'practical skills', visualBridge: 'connector line to storefront'},
  {id: 'majors', start: 24, end: 33, cue: 'four subject names', visualBridge: 'shutter to ruler'},
  {id: 'eligibility', start: 33, end: 36, cue: '18 to 30', visualBridge: 'ruler ticks to classroom seats'},
  {id: 'urgency', start: 36, end: 38, cue: 'limited seats / March 2027', visualBridge: 'seat line to phone input'},
  {id: 'whatsapp', start: 38, end: 45, cue: 'DIPLOMA / free assessment / WhatsApp', visualBridge: 'hold resolved CTA for final 3 seconds'},
] as const;
