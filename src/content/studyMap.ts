import type { Localized, Scenario } from './scenarios';

// The author confirmed an upstairs meeting point for both scenarios.
// The route follows the annotated floor plan, independently of floor height.
export const studyMap: Record<'room' | 'stairs' | 'lift' | 'landslide' | 'house' | 'upstairs', Localized> = {
  room: { de: 'Raum', en: 'Room' },
  stairs: { de: 'Treppe', en: 'Stairs' },
  lift: { de: 'Lift', en: 'Lift' },
  landslide: { de: 'Erdrutsch', en: 'Landslide' },
  house: { de: 'Haus', en: 'House' },
  upstairs: { de: 'Oben', en: 'Upstairs' }
};

export type StudyRoute = { description: Localized; liftHazard: boolean };
export const studyMaps: Record<Scenario['id'], StudyRoute> = {
  landslide: {
    liftHazard: true,
    description: {
      de: 'Karte des Versuchsraums: Der simulierte Erdrutsch kommt vom Lift. Verlasse das markierte Haus unten rechts im Raum. Folge dem Gang zur Treppe und gehe die Treppe hoch zum sicheren Treffpunkt. Der Weg führt an der Liftseite vorbei auf die Treppe, nicht in den Lift.',
      en: 'Map of the study setting: the simulated landslide comes from the lift. Leave the marked house at the lower right of the room. Follow the hallway to the stairs and go upstairs to the safe meeting point. The route turns onto the stairs beside the lift, without entering the lift.'
    }
  },
  flood: {
    liftHazard: false,
    description: {
      de: 'Karte des Versuchsraums: Verlasse das markierte Haus unten rechts im Raum. Folge dem Gang zur Treppe und gehe die Treppe hoch zum sicheren Treffpunkt. Der Weg führt an der Liftseite vorbei auf die Treppe, nicht in den Lift.',
      en: 'Map of the study setting: leave the marked house at the lower right of the room. Follow the hallway to the stairs and go upstairs to the safe meeting point. The route turns onto the stairs beside the lift, without entering the lift.'
    }
  }
};
