import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { act, create } from 'react-test-renderer';
import type { ReactTestRenderer } from 'react-test-renderer';
import { App } from '../src/App';
import { scenarios } from '../src/content/scenarios';
import { studyMap, studyMaps } from '../src/content/studyMap';
import { interfaceText } from '../src/content/interface';
import { flowReducer } from '../src/state';

Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  document: { documentElement: { lang: 'de', dataset: {} }, title: '', querySelector: () => ({ setAttribute() {} }) },
  window: { scrollTo() {} }
});
function textOf(node: any): string { return typeof node === 'string' ? node : node?.children?.map(textOf).join('') || ''; }
async function click(renderer: ReactTestRenderer, label: string) {
  const buttons = renderer.root.findAllByType('button');
  const visibleMatches = buttons.filter(button => textOf(button) === label);
  const matches = visibleMatches.length ? visibleMatches : buttons.filter(button => button.props['aria-label'] === label);
  assert.equal(matches.length, 1, `Expected one button: ${label}`);
  await act(async () => { matches[0].props.onClick(); });
}

for (const scenario of scenarios) for (const language of ['de', 'en'] as const) {
  test(`${scenario.id}: focused guide in ${language}, completion, review and reset`, async () => {
    let view!: ReactTestRenderer;
    const updateScreens: string[] = [];
    await act(async () => { view = create(createElement(App, { offlineStatus: 'ready', onScreenChange: screen => { updateScreens.push(screen); } }), { createNodeMock: () => ({ focus() {}, showModal() {}, close() {} }) }); });
    const t = interfaceText[language];
    if (language === 'en') await click(view, 'EN · English');
    const card = view.root.findAllByType('button').find(b => textOf(b) === scenario.name[language]);
    assert.ok(card);
    await act(async () => { card.props.onClick(); });
    assert.equal(textOf(view.root.findByType('h1')), scenario.warning[language]);
    assert.equal(view.root.findAllByProps({ className: 'setup-note' }).length, 0);
    assert.equal(textOf(view.root.findByProps({ className: 'guidance-card warning-card' })), scenario.warning[language]);
    assert.equal(view.root.findAllByType('details').length, 0);
    assert.equal(view.root.findAllByProps({ className: 'pace-note' }).length, 0);
    await click(view, t.back);
    assert.equal(view.root.findAllByType('h3').length, 2);
    await act(async () => { view.root.findAllByType('button').find(b => textOf(b) === scenario.name[language])!.props.onClick(); });
    await click(view, t.themeDark);
    assert.equal(document.documentElement.dataset.theme, 'dark');
    await click(view, t.start);
    assert.equal(textOf(view.root.findByType('h1')), scenario.steps[0].title[language]);
    await click(view, t.back);
    assert.equal(textOf(view.root.findByType('h1')), scenario.warning[language]);
    await click(view, t.start);

    for (let i = 0; i < scenario.steps.length; i++) {
      assert.equal(textOf(view.root.findByType('h1')), scenario.steps[i].title[language]);
      const progress = view.root.findByProps({ role: 'progressbar' });
      assert.equal(progress.props['aria-valuenow'], i + 1);
      assert.equal(progress.props['aria-valuemax'], scenario.steps.length);
      assert.equal(view.root.findAllByType('header').length, 0);
      assert.equal(view.root.findAllByType('footer').length, 0);
      assert.equal(view.root.findAllByType('dialog').length, 0);
      assert.equal(view.root.findAllByType('button').length, 2);
      assert.deepEqual(view.root.findAllByType('button').map(textOf), [t.back, t.next]);
      const segments = view.root.findByProps({ className: 'focused-step-bar' }).findAllByType('span');
      assert.equal(segments.length, scenario.steps.length);
      assert.equal(segments.filter(segment => segment.props.className === 'filled').length, i + 1);
      assert.ok(!textOf(view.root).includes(t.simulation));
      assert.ok(!textOf(view.root).includes(t.stop));
      assert.ok(!textOf(view.root).includes(t.pace));
      assert.equal(document.documentElement.dataset.flow, 'steps');
      assert.equal(document.documentElement.dataset.theme, 'dark');
      if (scenario.steps[i].map) {
        const map = view.root.findByProps({ role: 'img' });
        const route = studyMaps[scenario.id];
        assert.equal(map.props['aria-label'], route.description[language]);
        assert.ok(textOf(map).includes(studyMap.upstairs[language]));
        assert.ok(textOf(map).includes(studyMap.stairs[language]));
        if (route.liftHazard) assert.ok(textOf(map).includes(studyMap.lift[language]));
        assert.equal(textOf(map).includes(studyMap.landslide[language]), route.liftHazard);
      } else {
        assert.equal(view.root.findAllByProps({ role: 'img' }).length, 0);
      }
      if (i > 0) {
        await click(view, t.back);
        assert.equal(textOf(view.root.findByType('h1')), scenario.steps[i - 1].title[language]);
        assert.equal(view.root.findByProps({ role: 'progressbar' }).props['aria-valuenow'], i);
        assert.equal(view.root.findByProps({ className: 'focused-step-bar' }).findAllByType('span').filter(segment => segment.props.className === 'filled').length, i);
        await click(view, t.next);
      }
      await click(view, t.next);
    }
    assert.equal(textOf(view.root.findByType('h1')), t.finished);
    assert.ok(textOf(view.root).includes(t.notAllClear));
    assert.equal(view.root.findAllByType('header').length, 1);
    assert.equal(view.root.findAllByType('footer').length, 1);
    assert.equal(document.documentElement.dataset.flow, 'complete');
    assert.equal(updateScreens.at(-1), 'complete');
    assert.ok(updateScreens.includes('steps'));
    await click(view, t.review);
    assert.equal(textOf(view.root.findByType('h1')), scenario.steps.at(-1)!.title[language]);
    await click(view, t.next);
    await click(view, t.themeLight);
    await click(view, t.themeDark);
    await click(view, t.restart);
    assert.equal(updateScreens.at(-1), 'selection');
    assert.equal(document.documentElement.lang, 'de');
    assert.equal(document.documentElement.dataset.theme, 'light');
    assert.equal(view.root.findAllByType('h3').length, 2);
    await click(view, interfaceText.de.info);
    assert.ok(textOf(view.root.findByType('dialog')).includes(interfaceText.de.infoBody));
    await click(view, interfaceText.de.close);
    await act(async () => { view.unmount(); });
  });
}

test('content is bilingual, has unique IDs and no actionable call links', () => {
  assert.deepEqual(Object.keys(interfaceText.de).sort(), Object.keys(interfaceText.en).sort());
  for (const scenario of scenarios) {
    assert.equal(new Set(scenario.steps.map(s => s.id)).size, scenario.steps.length);
    for (const field of [scenario.name, scenario.summary, scenario.info, ...scenario.context, scenario.warning, scenario.setup, scenario.alert.title, scenario.alert.event, ...scenario.alert.recommendations, ...scenario.steps.map(s => s.title), ...Object.values(studyMap), ...Object.values(studyMaps).map(route => route.description)]) {
      for (const lang of ['de', 'en'] as const) {
        assert.ok(field[lang].length > 0);
        assert.doesNotMatch(field[lang], /\[\]|\bTODO\b|tel:|https?:\/\//);
      }
    }
    for (const step of scenario.steps) assert.equal(Boolean(step.explanation.de), Boolean(step.explanation.en));
  }
  assert.deepEqual(scenarios.map(s => s.steps.length), [5, 6]);
});

test('the German actions match the revised classroom scripts', () => {
  const shared = ['Nimm dein Handy, deinen Ausweis und deine Medikamente', 'Verlasse das Haus', 'Gehe zu diesem Ort', 'Bleibe am Treffpunkt.'];
  assert.deepEqual(scenarios[0].steps.map(s => s.title.de), [shared[0], 'Zieh deine Schuhe und Jacke an', shared[1], 'Gehe die Treppe hoch zum Treffpunkt', shared[3]]);
  assert.deepEqual(scenarios[1].steps.map(s => s.title.de), [shared[0], 'Zieh deine Schuhe und Jacke an', 'Vermeide den Keller.', ...shared.slice(1)]);
  for (const scenario of scenarios) {
    assert.equal(scenario.steps[1].id, 'clothing');
    assert.equal(scenario.steps.at(-1)!.explanation.de, 'Gehe nicht ins Haus zurück bis alles sicher ist.');
    assert.equal(scenario.steps.filter(s => s.map).length, 1);
    assert.equal(scenario.steps.find(step => step.map)!.explanation.de, scenario.id === 'landslide' ? '' : 'Gehe die Treppe hoch zum Treffpunkt.');
    assert.ok(studyMaps[scenario.id].description.de.includes('Treppe hoch'));
  }
  assert.equal(scenarios[1].steps[2].explanation.de, '(Wasser und Strom sind gefährlich.)');
  assert.ok(scenarios[1].context.some(line => line.de.includes('kurz davor die Strasse zu überfluten')));
  assert.ok(!scenarios[1].steps.some(s => s.illustration === 'stairs'));
  assert.equal(studyMaps.landslide.liftHazard, true);
  assert.equal(studyMaps.flood.liftHazard, false);
  assert.ok(scenarios[0].setup.de.includes('Lift'));
});

test('navigation ignores impossible actions and never advances beyond completion', () => {
  assert.deepEqual(flowReducer({ screen: 'selection' }, { type: 'next', count: 4 }), { screen: 'selection' });
  const completed = { screen: 'complete', scenarioId: 'flood', index: 2 } as const;
  assert.deepEqual(flowReducer(completed, { type: 'next', count: 3 }), completed);
});
