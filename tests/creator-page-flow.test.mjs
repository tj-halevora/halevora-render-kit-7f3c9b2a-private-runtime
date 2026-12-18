import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../src/creator-page-flow-model.ts', import.meta.url), 'utf8');
const exports = {};
vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, { exports, URL, URLSearchParams });
const { creatorJourneySettings, appendCreatorJourneySearch, creatorUsesTwoPageFlow } = exports;
test('first page has one neutral internal CTA; second page retains every original tracked capability', () => {
  const settings = { display_name: 'Katie', auto_redirect_enabled: true, cta_cards: [{ id: 'original-paid', title: 'Configured offer', url: '/go/vip/original-paid?ecid=saved', style: { type: 'image', background_image: '/a/vip/asset' }, require_18plus: true }, { id: 'original-free', url: '/go/vip/original-free', style: { type: 'solid' } }] };
  const original = JSON.stringify(settings);
  const intro = creatorJourneySettings(settings, {}, 'intro', '/join/vip');
  assert.equal(intro.cta_cards.length, 1); assert.equal(intro.cta_cards[0].url, '/join/vip');
  assert.equal(intro.auto_redirect_enabled, false);
  const join = creatorJourneySettings(settings, {}, 'join', '/join/vip');
  assert.equal(join.cta_cards[0].id, 'original-paid'); assert.equal(join.cta_cards[0].url, settings.cta_cards[0].url);
  assert.equal(join.cta_cards[1].id, 'original-free'); assert.equal(join.cta_cards[1].url, settings.cta_cards[1].url);
  assert.equal(join.cta_cards[0].require_18plus, false); // shared outer modal owns confirmation
  assert.equal(join.cta_cards[0].title, 'chat with me');
  assert.equal(join.cta_cards[0].style.type, 'solid');
  assert.equal(join.cta_cards[0].style.background_image, undefined);
  assert.equal(intro.__creator_journey_stage, 'intro');
  assert.equal(join.__creator_journey_stage, 'join');
  assert.equal(join.auto_redirect_enabled, false);
  assert.equal(JSON.stringify(settings), original);
});
test('photo journey preserves creator media and every tracked destination without editing saved settings', () => {
  const settings = { theme_mode: 'light', profile_display_mode: 'video_background', avatar_url: '/a/photo', header_video_url: '/a/video', header_video_poster_url: '/a/poster', gallery_images: ['/a/gallery'], voice_note_url: '/a/voice', social_links: [{url: 'https://social.example'}], cta_cards: [{id:'paid',title:'Original',description:'Original description',url:'/go/private/paid?ecid=saved&utm_content=one&utm_content=two',order:2,open_in_new_tab:true,style:{type:'video',background_video:'/a/cta-video',logo_icon:'of-local',brand_asset:'/brand.svg'},ctr_mechanisms:{blur_overlay:{enabled:true}}}] };
  const original = JSON.stringify(settings);
  const intro = creatorJourneySettings(settings, {}, 'intro', '/join/private');
  const join = creatorJourneySettings(settings, {}, 'join', '/join/private');
  assert.equal(intro.avatar_url, settings.avatar_url);
  assert.equal(intro.header_video_url, settings.header_video_url);
  assert.equal(intro.cta_cards[0].title, 'more of me');
  assert.equal(join.avatar_url, settings.avatar_url);
  assert.equal(join.header_video_poster_url, settings.header_video_poster_url);
  assert.equal(join.gallery_images, settings.gallery_images); assert.equal(join.voice_note_url, settings.voice_note_url);
  const card=join.cta_cards[0];
  for(const key of ['id','url','order','open_in_new_tab']) assert.equal(card[key], settings.cta_cards[0][key]);
  assert.equal(card.description, null); assert.equal(card.ctr_mechanisms, null);
  assert.equal(card.title, 'chat with me'); assert.equal(card.style.background_video, undefined); assert.equal(card.style.logo_icon, undefined);
  assert.equal(JSON.stringify(settings), original);
});
test('campaign values survive both stages, including repeats and saved parameter precedence', () => {
  const next = appendCreatorJourneySearch('/join/vip', '?ecid=click&utm_content=one&utm_content=two&x=1');
  const final = new URL(appendCreatorJourneySearch('/go/vip/original-paid?ecid=saved', new URL(next, 'https://creator.example').search), 'https://creator.example');
  assert.equal(final.pathname, '/go/vip/original-paid');
  assert.equal(final.searchParams.get('ecid'), 'saved');
  assert.deepEqual(final.searchParams.getAll('utm_content'), ['one', 'two']);
  assert.equal(final.searchParams.get('x'), '1');
});

test('all Whitehat variants share two-page presentation', () => {
  assert.equal(creatorUsesTwoPageFlow('whitehat_v3'), true);
  assert.equal(creatorUsesTwoPageFlow('whitehat_v4'), true);
  assert.equal(creatorUsesTwoPageFlow('whitehat'), true);
  assert.equal(creatorUsesTwoPageFlow('whitehat_v2'), true);
  for (const type of ['greyhat','greyhat_v2','greyhat_v3','blackhat','',null,undefined]) assert.equal(creatorUsesTwoPageFlow(type), false);
});

test('editable journey copy changes presentation only and retains exact capability URLs and IDs',()=>{
 const source={section_spacing:{__creator_intro_button_text:' Meet me ',__creator_join_button_text:'Say hello',__creator_join_description:'A custom sentence'},cta_cards:[{id:'paid',url:'/go/private/paid?ecid=saved&utm_content=a&utm_content=b',order:3}]};const before=JSON.stringify(source);
 const intro=creatorJourneySettings(source,{},'intro','/join/private?ecid=source');const join=creatorJourneySettings(source,{},'join','/join/private');assert.equal(intro.cta_cards[0].title,'Meet me');assert.equal(intro.cta_cards[0].url,'/join/private?ecid=source');assert.equal(join.cta_cards[0].title,'Say hello');assert.equal(join.__creator_join_description,'A custom sentence');assert.equal(join.cta_cards[0].url,source.cta_cards[0].url);assert.equal(join.cta_cards[0].id,'paid');assert.equal(JSON.stringify(source),before);
});
test('empty custom labels retain defaults, description can be hidden, and text is bounded',()=>{
 const s={section_spacing:{__creator_intro_button_text:'  ',__creator_join_button_text:'x'.repeat(120),__creator_join_description:''}};
 assert.equal(creatorJourneySettings(s,{},'intro','/join/v').cta_cards[0].title,'more of me');const join=creatorJourneySettings(s,{},'join','/join/v');assert.equal(join.cta_cards[0].title.length,80);assert.equal(join.__creator_join_description,'');assert.equal(creatorJourneySettings({section_spacing:{__creator_join_button_text:null}}, {},'join','/join/v').cta_cards[0].title,'chat with me');
});

test('explicit layout visibility survives both stages, including a disabled CTA block and empty layout',()=>{
 for(const layout of [[],['header','social_block'],['bio','cta_block','voice_note','gallery']]){
  const source={layout_sections:layout,cta_cards:[{id:'own',url:'/go/private/own'}],gallery_images:['/a/private/gallery'],voice_note_url:'/a/private/voice'};
  for(const stage of ['intro','join']){const result=creatorJourneySettings(source,{},stage,'/join');assert.deepEqual(Array.from(result.layout_sections),layout);assert.equal(result.gallery_images,source.gallery_images);assert.equal(result.voice_note_url,source.voice_note_url);assert.equal(source.cta_cards[0].url,'/go/private/own');}
 }
});

test('V3 opt-in uses each second-page CTA title without changing the rest of the card', () => {
  const cards = [
    { id: 'a', title: ' First ', order: 2, url: '/go/example/a' },
    { id: 'b', title: 'x'.repeat(90), order: 0, url: '/go/example/b' },
    { id: 'c', title: '   ', order: 1, url: '/go/example/c' },
  ];
  const base = { section_spacing: { __creator_join_button_text: 'Shared' }, cta_cards: cards };
  const optIn = { ...base, section_spacing: { ...base.section_spacing, __creator_join_use_individual_labels: true } };
  const v3 = { link_type: 'whitehat_v3' };
  const join = (settings, link = v3) => Array.from(creatorJourneySettings(settings, link, 'join', '/join/example').cta_cards);
  assert.deepEqual(join(optIn).map(card => card.title), ['First', 'x'.repeat(80), 'Shared']);
  assert.deepEqual(join(optIn).map(({ id, order, url }) => [id, order, url]), cards.map(({ id, order, url }) => [id, order, url]));
  assert.deepEqual(join(base).map(card => card.title), ['Shared', 'Shared', 'Shared']);
  assert.deepEqual(join(optIn, { link_type: 'whitehat_v4' }).map(card => card.title), ['Shared', 'Shared', 'Shared']);
  assert.equal(join({ ...optIn, cta_cards: [] })[0].title, 'Shared');
  assert.equal(creatorJourneySettings(optIn, v3, 'intro', '/join/example').cta_cards[0].title, 'more of me');
});
