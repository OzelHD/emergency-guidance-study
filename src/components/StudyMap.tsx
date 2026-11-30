import { useId } from 'react';
import type { Language, Scenario } from '../content/scenarios';
import { studyMap, studyMaps } from '../content/studyMap';

export function StudyMap({ language, scenarioId }: { language: Language; scenarioId: Scenario['id'] }) {
  const arrowId = useId();
  const route = studyMaps[scenarioId];
  return <figure className="study-map stairs-study-map" role="img" aria-label={route.description[language]}>
    <svg viewBox="0 0 440 440" fill="none" aria-hidden="true">
      <defs><marker id={arrowId} markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="m1 1 4 2-4 2" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></marker></defs>
      <path className="map-room-fill" d="M20 202h230v202H20Z"/>
      <path className="map-stairs-fill" d="M314 156h82v248h-82Z"/>
      <path className={route.liftHazard ? 'map-lift-hazard' : 'map-room-fill'} d="M274 20h114v104H274Z"/>
      <g className="map-walls" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M250 350V202H20v202h230v-20M164 404v-70h86M274 20h114v104H274ZM314 156h82v248h-82Z"/>
        <path d="M314 181h82m-82 25h82m-82 25h82m-82 25h82m-82 25h82m-82 25h82m-82 25h82m-82 25h82m-82 25h82"/>
      </g>
      <path className="map-door" d="M250 384h-40a40 40 0 0 1 40-40" strokeWidth="2" strokeDasharray="4 5"/>
      <path className="map-route" d="M216 366h64V140h75v194" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" markerEnd={`url(#${arrowId})`}/>
      <circle cx="216" cy="366" r="6" className="map-start"/>
      <circle cx="355" cy="359" r="13" className="map-destination"/>
      <path d="m349 359 4 4 8-9" className="map-check" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="map-label upstairs-room-label" aria-hidden="true">{studyMap.room[language]}</span>
    <span className="map-label upstairs-house-label" aria-hidden="true">{studyMap.house[language]}</span>
    <span className="map-label upstairs-lift-label" aria-hidden="true">{studyMap.lift[language]}</span>
    {route.liftHazard && <span className="map-label upstairs-hazard-label" aria-hidden="true">{studyMap.landslide[language]}</span>}
    <span className="map-label upstairs-stairs-label" aria-hidden="true">{studyMap.stairs[language]}</span>
    <span className="map-label upstairs-meeting-label" aria-hidden="true">{studyMap.upstairs[language]}</span>
  </figure>;
}
