import { useId } from 'react';
import type { Language } from '../content/scenarios';
import { studyMap } from '../content/studyMap';

export function StudyMap({ language }: { language: Language }) {
  const arrowId = useId();
  return <figure className="study-map" role="img" aria-label={studyMap.description[language]}>
    <svg viewBox="0 0 440 340" fill="none" aria-hidden="true">
      <defs><marker id={arrowId} markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="m1 1 4 2-4 2" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></marker></defs>
      <path className="map-room-fill" d="M22 38h216v244H22Z"/>
      <path className="map-hall-fill" d="M238 38h96v278h-96Z"/>
      <path className="map-stairs-fill" d="M334 70h84v120h-84Z"/>
      <g className="map-walls" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M238 208V38H22v244h216v-30M168 282v-74h70M238 38h96v92m0 60v126M334 70h84v120h-84"/>
        <path d="M334 90h84m-84 20h84m-84 20h84m-84 20h84m-84 20h84"/>
      </g>
      <path className="map-door" d="M238 252h-42a42 42 0 0 1 42-42" strokeWidth="2" strokeDasharray="4 5"/>
      <path className="map-route" d="M202 230h84v51" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" markerEnd={`url(#${arrowId})`}/>
      <circle cx="202" cy="230" r="6" className="map-start"/>
      <circle cx="286" cy="306" r="14" className="map-destination"/>
      <path d="m280 306 4 4 8-9" className="map-check" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="map-label map-room-label" aria-hidden="true">{studyMap.room[language]}</span>
    <span className="map-label map-exit-label" aria-hidden="true">{studyMap.exit[language]}</span>
    <span className="map-label map-hall-label" aria-hidden="true">{studyMap.hallway[language]}</span>
    <span className="map-label map-stairs-label" aria-hidden="true">{studyMap.stairs[language]}</span>
    <span className="map-label map-turn-label" aria-hidden="true">{studyMap.right[language]}</span>
    <span className="map-label map-meeting-label" aria-hidden="true">{studyMap.meeting[language]}</span>
  </figure>;
}
