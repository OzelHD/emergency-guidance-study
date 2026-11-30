import type { Localized } from './scenarios';

// Directions are from the participant's perspective on leaving the room.
// Turning right is drawn down the hallway in this floor-plan orientation.
// The author confirmed the meeting point on this side on 30.11.2026.
export const studyMap: Record<'description' | 'room' | 'exit' | 'hallway' | 'stairs' | 'right' | 'meeting', Localized> = {
  description: {
    de: 'Karte des Versuchsraums: Verlasse den Raum durch den Ausgang unten rechts. Biege im Gang nach rechts ab, von der Treppe weg. Gehe zum markierten Treffpunkt. Die Treppe stellt den Hang dar.',
    en: 'Map of the study setting: leave the room through the exit at the lower right. Turn right along the hallway, away from the stairs. Go to the marked meeting point. The stairs represent the hill.'
  },
  room: { de: 'Raum', en: 'Room' },
  exit: { de: 'Ausgang', en: 'Exit' },
  hallway: { de: 'Gang', en: 'Hallway' },
  stairs: { de: 'Treppe = Hang', en: 'Stairs = hill' },
  right: { de: 'Rechts', en: 'Right' },
  meeting: { de: 'Treffpunkt', en: 'Meeting point' }
};
