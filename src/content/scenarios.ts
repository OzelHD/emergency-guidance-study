export type Language = 'de' | 'en';
export type Localized = Record<Language, string>;
export type IllustrationName = 'landslide' | 'flood' | 'exit' | 'sideways' | 'meeting' | 'wait' | 'stairs' | 'basement' | 'complete' | 'belongings' | 'clothing';
export type Step = { id: string; title: Localized; explanation: Localized; illustration: IllustrationName; map?: boolean };
export type Scenario = {
  id: 'landslide' | 'flood'; number: string; name: Localized; summary: Localized;
  warning: Localized; info: Localized; context: Localized[]; setup: Localized;
  alert: { title: Localized; event: Localized; recommendations: Localized[] };
  illustration: IllustrationName; steps: Step[];
};
const t = (de: string, en: string): Localized => ({ de, en });
const noExplanation = t('', '');
const belongings: Step = { id: 'belongings', illustration: 'belongings', title: t('Nimm dein Handy, deinen Ausweis und deine Medikamente', 'Take your phone, your ID and your medication'), explanation: noExplanation };
const clothing: Step = { id: 'clothing', illustration: 'clothing', title: t('Zieh deine Schuhe und Jacke an', 'Put on your shoes and jacket'), explanation: noExplanation };
const leave: Step = { id: 'leave', illustration: 'exit', title: t('Verlasse das Haus', 'Leave the house'), explanation: noExplanation };
const route: Step = { id: 'route', illustration: 'meeting', map: true, title: t('Gehe zu diesem Ort', 'Go to this place'), explanation: t('Gehe die Treppe hoch zum Treffpunkt.', 'Go upstairs to the meeting point.') };
const wait: Step = { id: 'wait', illustration: 'wait', title: t('Bleibe am Treffpunkt.', 'Stay at the meeting point.'), explanation: t('Gehe nicht ins Haus zurück bis alles sicher ist.', 'Do not go back into the house until it is safe.') };
const setup = t('Im Versuchsaufbau ist der markierte Bereich im Raum das Haus. Der sichere Treffpunkt liegt oben und ist über die Treppe erreichbar.', 'In the study setting, the marked area in the room represents the house. The safe meeting point is upstairs, reached via the stairs.');

// Author-supplied simulation scripts with subsequent requested revisions.
// Both scenarios include clothing as step two. See docs/SCENARIO_REVIEW.md.
export const scenarios: Scenario[] = [
  {
    id: 'landslide', number: '01', name: t('Erdrutsch', 'Landslide'), illustration: 'landslide',
    summary: t('Der Hang kann rutschen/rutscht. Das ist gefährlich.', 'The slope may slide or is sliding. This is dangerous.'),
    warning: t('Gefahr durch Hangrutschungen in Ihrem Ort', 'Danger of landslides in your area'),
    info: t('Der Hang kann rutschen/rutscht. Das ist gefährlich.', 'The slope may slide or is sliding. This is dangerous.'),
    context: [
      t('Handy zeigt eine Warnung: Gefahr durch Hangrutschungen in Ihrem Ort', 'Your phone shows a warning: Danger of landslides in your area'),
      t('Sirene geht an', 'A siren sounds'),
      t('Vom Hang kommt ein leises Knacken und Rumpeln', 'Quiet cracking and rumbling can be heard from the slope')
    ],
    setup: t('Im Versuchsaufbau ist der markierte Bereich im Raum das Haus. Der Erdrutsch kommt vom Lift. Der sichere Treffpunkt liegt oben und ist über die Treppe erreichbar.', 'In the study setting, the marked area in the room represents the house. The landslide comes from the lift. The safe meeting point is upstairs, reached via the stairs.'),
    alert: {
      title: t('ALARM: Hangrutschung / Murgang', 'ALERT: Landslide / debris flow'),
      event: t('In Ihrer Region besteht akute Gefahr von Hangrutschungen und Murgängen. Es drohen Erdbewegungen.', 'There is an immediate danger of landslides and debris flows in your region. Ground movement is possible.'),
      recommendations: [
        t('Verlassen Sie den gefährdeten Hangbereich sofort seitlich zur Fließrichtung.', 'Leave the slope area at risk immediately, moving sideways to the direction of flow.'),
        t('Suchen Sie auf erhöhtem, stabilem Terrain Schutz.', 'Seek shelter on higher, stable ground.'),
        t('Begeben Sie sich in Gebäuden in die oberen Stockwerke auf der hangabgewandten Seite (Keller meiden).', 'Inside buildings, go to upper floors on the side facing away from the slope (avoid basements).'),
        t('Meiden Sie Gewässer und die Umgebung von Hängen.', 'Avoid waterways and areas near slopes.'),
        t('Befolgen Sie unbedingt die Anweisungen der Einsatzkräfte.', 'Follow the instructions of emergency responders.')
      ]
    },
    steps: [belongings, clothing, leave, { ...route, title: t('Gehe die Treppe hoch zum Treffpunkt', 'Go upstairs to the meeting point'), explanation: noExplanation }, wait]
  },
  {
    id: 'flood', number: '02', name: t('Hochwasser', 'Flood'), illustration: 'flood',
    summary: t('Das Wasser steigt. Es kann ins Haus kommen. Das ist gefährlich.', 'The water is rising. It may enter the house. This is dangerous.'),
    warning: t('Hochwasser: Überflutung möglich', 'Flood: flooding possible'),
    info: t('Das Wasser steigt. Es kann ins Haus kommen. Das ist gefährlich.', 'The water is rising. It may enter the house. This is dangerous.'),
    context: [
      t('Starkregen beginnt', 'Heavy rain begins'),
      t('Fluss in der nähe des Hauses steigt schnell und ist kurz davor die Strasse zu überfluten', 'The river near the house is rising quickly and is about to flood the street'),
      t('Handy zeigt eine Warnung: Hochwasser: Überflutung möglich', 'Your phone shows a warning: Flood: flooding possible'),
      t('Sirene geht an', 'A siren sounds'),
      t('Keller steht unter Wasser.', 'The basement is flooded.')
    ],
    setup,
    alert: {
      title: t('ALARM: Hochwasser', 'ALERT: Flood'),
      event: t('Aufgrund von anhaltendem Starkregen führen Flüsse und Bäche Hochwasser. Es besteht akute Gefahr von Überflutungen. Wasser dringt bereits in Gebäude ein.', 'Continuous heavy rain has caused rivers and streams to rise. There is an immediate danger of flooding. Water is already entering buildings.'),
      recommendations: [
        t('Verlassen Sie sofort den Keller und überflutete Räume (Lebensgefahr durch Stromschlag).', 'Leave the basement and flooded rooms immediately (risk of fatal electric shock).'),
        t('Begeben Sie sich in die oberen Stockwerke des Gebäudes.', 'Go to the upper floors of the building.'),
        t('Schalten Sie im betroffenen Bereich die Sicherungen aus, sofern dies gefahrlos möglich ist.', 'Switch off the circuit breakers in the affected area if this can be done safely.'),
        t('Meiden Sie Gewässer und überschwemmte Strassen.', 'Avoid waterways and flooded streets.'),
        t('Befolgen Sie unbedingt die Anweisungen der Rettungskräfte.', 'Follow the instructions of rescue teams.')
      ]
    },
    steps: [belongings, clothing, { id: 'basement', illustration: 'basement', title: t('Vermeide den Keller.', 'Avoid the basement.'), explanation: t('(Wasser und Strom sind gefährlich.)', '(Water and electricity are dangerous.)') }, leave, route, wait]
  }
];
