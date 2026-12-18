import {verifiedMediaBlob} from 'https://martinalsen.github.io/viewregatta-race58-demo/analysis-20261217-r2/handheld/verified-media-1740151426d09572.js';
import {setupReplayTransport} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/replay_transport.js';
import {updateOpeningClip} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/replay_opening.js';
import {ReplayDeck} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/replay_deck.js';
import {continuousOnboard} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/widescreen_team_picture.js';
import {settleProducerVideos,producerMediaTime,producerMediaSeeking,releaseProducerVideo} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/performance/producer-video.js';
import {beginProducerGeometry,finishProducerGeometry,abortProducerGeometry} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/performance/producer-rig-batch.js';
import {filmCameraShot,filmCameraMediaAt,rosterFleetAt,winningCrewCamera,rosterSubject} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/film_camera_edition.js';
import {waitForMediaState} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/capture_media_wait.js';
import {isStrictPacketDirective,receivedRosterMediaAt} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/received_roster_original.js';
import {prepareOrdinaryShot,presentOrdinaryPrepared,seekPreparedClip,takeOrdinaryNativePacket} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/ordinary_prepared_media.mjs';
import {bindRecordedClearance} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/recorded_clearance.js';
import {prepareLiveHullClearance,waitLiveHullClearance} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/live_clearance_scene.js';
import { footerWind } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/wind_presentation.js';
import { openingFooterVisible } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/opening_footer.js';
import { boatWindowTransform, hullWindowBounds } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/boat_window.js';
import { currentPerformanceProfile } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/performance/performance-profile.js';
import {publicVenueWorld} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/public_venue_world.js';
import {presentationSnapshotAt,presentationSnapshotState} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/presentation_snapshot.js';
import {RosterPhotographs,paintRosterPhotograph} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/roster_photographs.js';
import {reconstructionDisclosure, disclosedReconstruction} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/reconstruction_disclosure.js';
import {withRecordedProgrammeFrame,hasRecordedProgrammeBinding} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/recorded_programme_frame.js';
import {prepareRecordedProgramme,bindPreparedRecordedProgramme} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/recorded_programme_bootstrap.js';
import {GuidanceContinuation, captureGuidanceHistory} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/guidance_continuation.js';
import {observeReceivers} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/receiver_observation.js';
import {authoredTransitionBridge} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/authored_onboard_transition.js';
import { recordedCaptionTextAt, semanticCaptionLanguages, recordedCaptionSchedule, recordedCaptionRowsAt } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/semantic_captions.js';
import { admitHybridCommentary } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/hybrid_sources.js';
import { loadProgrammePackage } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/production_programme.js';
import {HybridViewerCamera, recordedCameraSampler} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/hybrid_viewer_camera.js?v=five-seconds';
import {HybridProgrammeClock, validateHybridProgramme, verifiedHybridBytes} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/hybrid_programme.js';
import {updateOpeningIdentity} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/trwc_opening.js';
import {updateRegattaReport} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/regatta_report.js';
import {inspectRenderClearance} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/render_clearance.js';
import {applyOnboardSourceVisibility, refreshOnboardSourceVisibility} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/onboard_visibility.js';
import { originalPictureOpacity, originalPictureDiagnostics, originalPictureCaption } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/original_picture_review.js';
import {correctionReview, protectGateEditorial, reviewPictureSec} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/review_corrections.js';
import {integrationReviewDiagnostics} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/integration_review_diagnostics.js';
import {recordedOpeningReview} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/recorded_opening_review.js';
import {replayCameraIndex,replayOnboardShot,ReplayClipBytes} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/replay_onboard.js';
import {visibleOnboardBoat} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/visible_onboard_boat.js';
import {chooseInsetSlot, insetSlotRect, insetTransitionFrame, insetPlacementLifetime} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/inset_auto_layout.js';
import {updateClosingResult} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/closing_results.js';
import { proofFlagURL } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/visual_identity_v2.js';
import { proofBoatFinishState, proofFinishSequence, unfinishedTrackingGaps } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/visual_finish_v2.js';
import { installProofTokens, applyProofTextRoles } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/visual_tokens_v2.js';
import { visualThemeFromQuery } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/visual_theme_v2.js?v=20261106-hybrid-camera-clock-1';
import { markClip, mediaFileIdentity, releaseWarmClip, seekClipToCursor, warmNextClip } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/clip_sync.js?v=20261106-hybrid-camera-clock-1';
import { BROADCAST_CONFIG as CFG } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/config.js?v=20260922-context-fleet-motion-1';
import { finishListAndVideoAt, completedFooterOrder, publishedSplitAt, footerRaceClock } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/finish_order_review.js';
import { chooseFinishListPosition,finishListMotion } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/finish_list_layout.js';
import { FileFeed, displayedTeamMarginM } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/feed.js';
// Version the scene module at a visual hotfix boundary.  A live production tab can otherwise keep
// an already-imported ES module for hours even after a normal page reload, which is unacceptable for
// a correction to scene geometry.  The server remains cache-friendly between explicit revisions.
// Revision the scene import with every broadcast-world release.  A normal reload otherwise keeps
// an old module graph alive in Chromium even when index.html itself has changed, which made
// operator fixes appear to work intermittently until the browser cache happened to expire.
import { RaceScene } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/scene.js?v=20261115-mobile-aa';
import { Director } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/director.js?v=20260812-replay-track-filter-1';
import { ManualCamera } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/manual_cam.js';
import { SuspendAwareFrameClock } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/resume_clock.js?v=20260811-suspend-resume-1';
import { rankMovePlan } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/rank_motion.js?v=20260811-running-order-1';
import { nationFor, sailingNationLabel, bibDataURL, teamMarkDataURL, sailIdentityMarkURL } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/flags.js?v=20260909-team-display-aliases-3';
// Keep the synthetic on-board renderer revisioned.  A cockpit panel can remain open through many
// races, and an unversioned ES module can otherwise leave an older visual treatment in Chrome's
// module cache after a live update.
import { drawCockpit } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/cockpit.js?rev=20260808-no-heel-guides';
import {
  fmtClock, knotsText, metresText, ordinal, raceClockPhase, raceClockText, stampText, venueTimeZone,
  venueTimeZoneLabel,
  weatherCredit,
} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/format.js?v=20260813-wind-provenance-1';
import { UI, pickLang } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/ui-strings.js?v=20260814-leading-team-1';
import { escapeHtml, matchupHtml, presentedTeam } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/identity.js?v=20260909-team-display-aliases-3';
import { boatDisplayText, boatPresentationIdentity } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/boat_identity.js?v=20260916-hull-rig-identity-1';
import { applySanctionMark } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/sanction.js';
import { applyProductStatus } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/product_status.js';
import { partnerSurfaceCanvas } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/partner_marks.js?v=20260811-fair-pairs-1';
import { installBeacon, sendRendererEvent } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/client_beacon.js';
import { NeuralClipBuffer } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/neural_clip_buffer.js';
import { captureLastFrame, cloneLastFrame } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/last_frame.js?v=20260813-last-frame-1';
import { cameraDisplayRotationDeg, cameraDisplayRotationOverrides, isQuarterTurn }
  from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/camera_orientation.js?v=20260814-camera-orientation-2';
import { clearLineControllersOnRoleTransition, LineCameraOverlay }
  from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/line_camera_overlay.js?v=20260922-role-transition-2';
import {
  MarineAmbience, programmeAmbientPerspective, programmeCameraSource,
} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/ambient_sound.js?v=20260917-camera-source-1';
import { applyReplayCommentaryVariation } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/commentary_variation.js?v=20260814-replay-rotation-1';
import { mainStartCameraActive, mainStartCameraBoats } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/start_camera_policy.js?v=20260924-compact-fleet-zoom-6';
import { StartSignalTonePlayer, crossedStartSignalAudioCues, startSignalAudioCues, countdownSpeechTime }
  from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/start_signal_audio.js?v=20260911-compressor-horn-1';
import { racePresentationAt, racePresentationTitle, shouldStartSwitchRelativeRacePresentation,
         suppressRacePresentation }
  from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/race_presentation.js?v=20261106-hybrid-camera-clock-1';
import { cinematicForProgrammeFrame, courseGuideOwnsCamera, boundedCameraCueEnd } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/camera_authority.js?v=20260922-capture-course-bounds-1';
import { courseGuideStartsBeforeWindow, measuredCourseChapter } from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/course_guide_motion.js?v=20260923-bounded-seek-state-1';
import {
  activeRosterDevice,
  recordedPictureSchedule,
  recordedSpeechSchedule,
  recordedPictureProgrammeActive,
  rosterCameraDevice,
} from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/roster_camera_timing.js?v=20261030-independent-speech-1';
import { commentaryCameraBeat, commentaryCameraSceneAt, commentaryCameraLiveSceneAt }
  from 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/commentary_camera_focus.js?v=20260916-rie-picture-authority-3';

const $ = (id) => document.getElementById(id);
applyProductStatus($('logo'), CFG.productStatus);

// Initial settings: ?query param wins, then config.js, then default. The in-page controls still
// override at runtime. e.g. index.html?lang=sv&speed=1&audio=off
const QP = new URLSearchParams(location.search);
const reviewExcerpt = QP.get('reviewExcerpt') === '1';
let excerptPreparing = reviewExcerpt && QP.get('preroll') === '1';
if (excerptPreparing) window.startProgrammeExcerpt = () => { excerptPreparing = false; };
const visualTheme = visualThemeFromQuery(QP);
let finishIdentityOverlay = null;
function updateFinishIdentityOverlay(race, hiddenIds, presentation) {
  if (!visualTheme?.visualFollowup) return;
  const ids = new Set(hiddenIds || []);
  if (!finishIdentityOverlay) {
    finishIdentityOverlay = document.createElement('div');
    finishIdentityOverlay.id = 'proofFinishIdentityOverlay';
    document.getElementById('frame').appendChild(finishIdentityOverlay);
  }
  finishIdentityOverlay.replaceChildren();
  const rows = presentation?.showList ? presentation.rows : [];
  const completed = new Set(rows.map(row => row.deviceId));
  const approaching = [...ids].filter(id => !completed.has(id));
  finishIdentityOverlay.hidden = rows.length === 0 && approaching.length === 0;
  finishIdentityOverlay.dataset.style = visualTheme.finishIdentityStyle;
  window.__proofFinishOrderTrace = {
    rows: rows.map(({deviceId,finishSec,place})=>({deviceId,finishSec,place})),
    approaching,hiddenIds:[...ids],showGallery:!!presentation?.showGallery,
    winnerTeam:presentation?.winnerTeam ?? null,
  };
  if (finishIdentityOverlay.hidden) return;
  const boats = new Map();
  for (const team of race?.teams || []) for (const boat of team.boats || []) {
    boats.set(String(boat.deviceId), {team:presentedTeam(race,team),boat});
  }
  const heading = document.createElement('div');
  heading.className = 'proof-finish-heading';
  const winner = presentedTeam(race, {teamId:race?.result?.winner, name:presentation?.winnerTeam});
  heading.textContent = presentation?.winnerTeam
    ? `FINISH ORDER · ${winner.name} TEAM WINNER` : 'FINISH ORDER';
  finishIdentityOverlay.appendChild(heading);
  for (const row of [...rows, ...approaching.map(deviceId => ({deviceId,place:null}))]) {
    const found = boats.get(row.deviceId);
    if (!found) continue;
    const {team,boat} = found;
    const item = document.createElement('div');
    item.className = 'proof-finish-hidden-identity';
    item.dataset.deviceId = row.deviceId;
    const flag = document.createElement('img');
    flag.src = proofFlagURL(presentedTeam(race,team),race.meta,54,36);
    flag.alt = '';
    const number = document.createElement('span');
    number.textContent = `${team.name || ''} ${boatDisplayText(race.meta,boat)}`;
    const place = document.createElement('span');
    place.className = 'proof-finish-place';
    place.textContent = row.place == null ? (row.finished ? 'FINISHED' : 'APPROACHING') : `${row.place}.`;
    item.append(place,flag,number);
    finishIdentityOverlay.appendChild(item);
  }
}
function updateFinishListLayout(d) {
  if(!visualTheme?.visualFollowup||!finishIdentityOverlay||finishIdentityOverlay.hidden||
    !scene?.insetLayoutObstacles)return;
  const frame=$('frame');
  const frameRect=frame?.getBoundingClientRect();
  const panel=finishIdentityOverlay.getBoundingClientRect();
  if(!frameRect||!panel.width||!panel.height)return;
  const obstacles=scene.insetLayoutObstacles();
  const gallery=$('winnerGallery');
  if(gallery?.classList.contains('show')) {
    const r=gallery.getBoundingClientRect();
    obstacles.push({left:r.left,top:r.top,right:r.right,bottom:r.bottom,
      kind:'winner-gallery',weight:24});
  }
  const prior=finishIdentityOverlay._listLayout?.raceId===d.race.meta?.instanceId&&
    d.cursorSec>=finishIdentityOverlay._listLayout.lastRaceSec
    ?finishIdentityOverlay._listLayout:null;
  const frameScale=frameRect.height/frame.clientHeight;
  const fleetSize=(d.race.teams||[]).reduce((n,t)=>n+(t.boats||[]).length,0);
  const rowHeight=Math.max(40*frameScale,...[...finishIdentityOverlay.querySelectorAll('.proof-finish-hidden-identity')]
    .map(el=>el.getBoundingClientRect().height));
  const reservedPanelHeight=48*frameScale+fleetSize*(rowHeight+4*frameScale);
  const choice=chooseFinishListPosition({frame:frameRect,panel,obstacles,reservedPanelHeight,
    lockOnceVisible:true,
    previous:prior?.choice,raceSec:d.cursorSec});
  if(!choice)return;
  const motion=finishListMotion(prior?.motion,choice.top,d.cursorSec);
  const scale=frame.clientHeight/frameRect.height;
  finishIdentityOverlay.style.top=`${(motion.top-frameRect.top)*scale}px`;
  finishIdentityOverlay.style.bottom='auto';
  finishIdentityOverlay.dataset.slot=choice.slot;
  finishIdentityOverlay._listLayout={raceId:d.race.meta?.instanceId,
    lastRaceSec:d.cursorSec,choice,motion};
  window.__proofFinishListLayoutTrace={slot:choice.slot,top:motion.top,
    targetTop:choice.top,score:choice.score,alternatives:choice.alternatives,
    actualBounds:{left:panel.left,right:panel.right,top:motion.top,bottom:motion.top+panel.height},
    reservedHeight:choice.reservedHeight??null,footerClear:choice.footerClear??null};
}
if (visualTheme) {
  await installProofTokens();
  document.documentElement.classList.add('vr-v2-proof');
  if (visualTheme.visualFollowup) document.documentElement.classList.add('vr-v2-visual-followup');
  if (visualTheme.visualFollowup) document.documentElement.dataset.proofInsetPlacement = visualTheme.insetPlacement;
  document.documentElement.dataset.proofWinnerLayout=visualTheme.winnerLayout;
  applyProofTextRoles(document);
  if (visualTheme.cameraPlaceholders) document.documentElement.classList.add('vr-proof-placeholders');
}
const CAMERA_DISPLAY_ROTATIONS = cameraDisplayRotationOverrides(QP);
const CAPTURE = QP.get('capture') === '1';   // deterministic, resumable frame capture (record_demo)
const LIVE_CAMERA_PROOF = CAPTURE && QP.get('liveCameraProof') === '1';
const RECORD_LAYOUT = CAPTURE || QP.get('record') === '1'; // exact top-left 16:9 framing for screencasts
const PICTURE_SOURCE = QP.get('source') === '1'; // clean environment layer beneath an authored programme
// Some delivered replays rely on the platform's speech-derived accessibility captions rather than
// burning open captions into the picture.  Keep the normal default, but make this a render-time
// presentation decision: it must never alter the commentary lane or its measured audio schedule.
const OPEN_CAPTIONS = QP.has('captions') ? QP.get('captions') !== '0' && QP.get('captions') !== 'off'
  : CFG.captionsOn !== false;
// Cockpit tiles: draw a live on-board cockpit view per boat instead of the uploaded clip. On when
// ?cockpit=1 OR the feed meta says onboardTiles (the sim sets it). Off → real footage (production).
const COCKPIT_PARAM = QP.has('cockpit') ? QP.get('cockpit') !== '0' : null;
// Course-presentation camera (reviewer's two alternatives to compare): 'flyover' = low pass aimed at
// the next mark, synced to the flythrough commentary beats; 'birdseye' = steady high shot from behind
// the start line looking upwind while a quick simulated race sails the course; 'flythrough' = the
// original chase. Default = flyover. e.g. index.html?coursecam=birdseye
const COURSE_CAM = (QP.get('coursecam') || 'flyover').toLowerCase();
// A genuinely fixed course overview must arrive before its first explanatory word. The preceding
// fleet-wide opening is the natural editorial transition: start that single flight here, while the
// course overlays remain independently gated by the actual guide speech. Moving any earlier would
// steal the venue introduction; moving later spends the explanation watching the camera settle.
const FIXED_COURSE_CAMERA_PREROLL_S = 12;
// Periodic establishing shot: every N s of racing, cut to the venue zoom-out (the whole course seen
// from above, with the city skyline beyond) for H s, aimed at bearing B (deg from course centre toward
// the city). Off unless ?establish= is given. e.g. index.html?establish=40,9,70 → every 40 s, hold 9 s,
// look toward bearing 70°. This is purely additive and URL-gated, so production framing is unchanged.
const _est = (QP.get('establish') || '').split(',').map((x) => parseFloat(x));
const ESTABLISH = (_est.length && _est[0] > 0)
  ? { everyMs: _est[0] * 1000, holdMs: (_est[1] > 0 ? _est[1] : 8) * 1000,
      bearingDeg: Number.isFinite(_est[2]) ? _est[2] : null }
  : null;
const _truthy = (v) => /^(1|on|true|yes)$/i.test(v || '');
// A locally launched dedicated programme browser can explicitly declare that it was started with
// Chromium's autoplay permission.  This is deliberately separate from `autoplay`: a plain query
// parameter must never make an ordinary viewer's browser consume the commentary before its first
// gesture.  `v3/sim/open_live_browser.py` supplies this only together with Chrome's command-line
// autoplay policy.
const TRUSTED_AUTOPLAY_AUDIO = _truthy(QP.get('trustedAutoplayAudio'));
// OPERATOR view: adds the age of the presented moment (`+31s`), which is what the switch-box
// operator calibrates the video↔picture delay against. NEVER on a viewer stream — there the
// timestamp is the whole disclosure and the viewer judges the age themselves.
const OPS = _truthy(QP.get('ops'));
// The renderer's own health, reported upward (client_beacon.js).
//
// Installed HERE, at module scope, and deliberately NOT after the scene is built: in live mode the
// page waits for the feed's first `init` before it has a race to render, so a beacon started after
// that point stays silent for exactly the case the monitor most needs to see — a renderer that is
// up, connected and drawing nothing. Measured: with the beacon installed after `new RaceScene(...)`,
// a page pointed at a producer with no race published never reported at all, and the board could not
// tell it from a renderer that was never opened. `describe` therefore reads its state lazily and
// tolerates every part of it being undefined.
let renderWorld = '';                                     // set once the world is resolved, below
let renderWorldRequested = '';                            // set ONLY when it differs from what drew
// The Cesium ion asset behind each world name. One successful GET of an asset's `/endpoint` is one
// ion SESSION, so this table is also the account's meter: 'photoreal' spends the Google
// Photorealistic quota, 'terrain' the imagery/terrain one.
const WORLD_ASSET_ID = { photoreal: '2275207', terrain: '1' };
let lastAudioBackend = 'none';                             // 'neural' | 'browser' | 'none'; renderer telemetry only
// WHAT THE VOICE IS DOING, as one word — and it has to separate "has not spoken yet" from "will
// never speak", because those look identical from outside and only one of them is a fault. The
// picture and the sound pass through different gates: a browser source can draw a flawless 1920x1080
// at 30 fps with its commentary scheduler permanently shut, and every metric anyone had — OBS's own,
// the producer's, YouTube's `healthStatus` — reads green over a well-formed AAC track carrying pure
// silence. That is how a stream went out with no sound at all and nothing said so (Ulf 2026-08-11).
//   'blocked'  the gate is shut: no gesture reached this renderer and it does not claim trusted
//              autoplay, so no line will EVER be spoken. On a programme renderer this is the fault.
//   'off'      deliberately muted (`?audio=off`) — a boat-cam page, not a fault.
//   'none'     allowed, nothing spoken yet. Benign at start-up, worth a look after a while.
//   'neural' | 'browser'   working, and which lane produced the last line.
function audioBackendNow() {
  if (muted) return 'off';
  // The same expression the render loop gates commentary on. Kept in step by being read from the
  // same four values rather than recomputed from a copy of the reasoning.
  const allowed = CAPTURE || FEED_KIND !== 'live' || voiceUnlocked || TRUSTED_AUTOPLAY_AUDIO;
  return allowed ? lastAudioBackend : 'blocked';
}
const beacon = installBeacon(QP, {
  role: QP.get('role') || (QP.get('feed') === 'live' ? 'programme' : 'demo'),
  describe: () => {
    const feed = (typeof races !== 'undefined' && races) ? races[0] : null;
    const meta = (feed && feed.meta) || {};
    return {
      lang,
      world: renderWorld,
      // Non-null ONLY when the page was asked for a world it does not have. A typo used to be
      // invisible and expensive; this is how it reaches the ops board instead of a console.
      worldRequested: renderWorldRequested || null,
      race: meta.raceName || null,
      // The feed's own age, which is what NO SIGNAL is drawn from — so the monitor and the picture
      // report the same outage from the same number rather than two similar ones.
      feedAgeMs: (feed && typeof feed.feedAgeMs === 'function') ? Math.round(feed.feedAgeMs()) : null,
      stale: !!(feed && typeof feed.isStale === 'function' && feed.isStale()),
      audioBackend: audioBackendNow(),
      // Distinguish three failures which otherwise all look like "the programme is minutes late":
      // a stale source (`feedAgeMs`), a presentation clock stranded behind its source (these three
      // fields), or a healthy renderer delayed later in OBS/YouTube. Race-relative seconds avoid
      // comparing clocks from different machines and disclose no additional competition data.
      cursorSec: Number.isFinite(activeProgrammeCursorSec) ? activeProgrammeCursorSec : null,
      frontierSec: Number.isFinite(feed && feed.endSec) ? feed.endSec : null,
      presentationLagS: Number.isFinite(activeProgrammeCursorSec) && Number.isFinite(feed && feed.endSec)
        ? Math.max(0, feed.endSec - activeProgrammeCursorSec) : null,
      // A live `init` with a new identity is the only supported cause of an in-place race rebind.
      // Report that fact alongside timing so an apparent jump can be matched to (or ruled out from)
      // a producer hand-over without recording any competition history in the browser.
      feedHandovers: Number.isFinite(feed && feed.handoverCount) ? feed.handoverCount : 0,
      feedLastHandoverAgeMs: feed && feed.lastHandoverMs
        ? Math.round(Date.now() - feed.lastHandoverMs) : null,
      // Sampled by ClientBeacon's five-second timer, never by the render loop.  The Three.js
      // counters distinguish a growing scene/resource set from an otherwise healthy scene that is
      // merely blocked by the main thread or GPU.
      sceneGeometries: scene && scene.renderer && scene.renderer.info && scene.renderer.info.memory
        ? scene.renderer.info.memory.geometries : null,
      sceneTextures: scene && scene.renderer && scene.renderer.info && scene.renderer.info.memory
        ? scene.renderer.info.memory.textures : null,
      sceneCalls: scene && scene.renderer && scene.renderer.info && scene.renderer.info.render
        ? scene.renderer.info.render.calls : null,
      sceneTriangles: scene && scene.renderer && scene.renderer.info && scene.renderer.info.render
        ? scene.renderer.info.render.triangles : null,
      jsHeapMB: performance.memory && Number.isFinite(performance.memory.usedJSHeapSize)
        ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null,
    };
  },
});
let lang = pickLang(QP.get('lang'), CFG.lang);
let recordedCaptionLanguage = null; // Independent of the single soundtrack and UI language.
let recordedCaptionsEnabled = OPEN_CAPTIONS;
const ui = () => UI[lang];                // current UI strings (named `ui` to avoid the `t` clash
                                          // with the team variable in the standings loop)
// 8-point cardinal a wind FROM-bearing reads as (named by its source: 270° = "W"/"V")
const cardinal = (deg) => ui().cards[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
// The localized commentary line for an event. When the event carries an i18n dict AND has this language,
// use that value VERBATIM — including an empty string, which is a deliberately-empty split part (a long
// line broken into fewer pieces in this language): say/show nothing rather than falling back to English,
// which would leak the wrong-language voice into the flow. Only fall back to `text` for a legacy event
// whose i18n lacks this language entirely.
const lineFor = (e) => (e && e.i18n && (lang in e.i18n)) ? e.i18n[lang] : ((e && e.text) || '');
// Localize a boat's leg label for the tile ("M2 → M3 · downwind"). Mark IDs (M1, M2, …) are stable
// identifiers and stay as-is; only the natural-language tokens are translated — the point-of-sail
// suffix and the Start/Finish endpoints. The raw `bo.leg` is left untouched (tile logic keys off its
// English words), so this only rewrites the string on the way to the DOM.
const legLabel = (raw) => {
  if (!raw) return '';
  const u = ui();
  return raw
    .replace(/\b(upwind|downwind|reach)\b/g, (w) => (u.pos && u.pos[w]) || w)
    .replace(/\b(Start|Finish)\b/g, (w) => (u.ends && u.ends[w]) || w);
};

let races, director, scene;
const rosterPhotographs=new RosterPhotographs();
function programmeWorldReady(){
  return rosterPhotographs.ready() && ((scene && scene.worldReady) ? scene.worldReady() : true);
}
const replayBytes=new ReplayClipBytes();
let replayDeck=null, requiredOriginals=[];
let replayWordCaptions=[];
let showOnboardInset=true;
let hybridSpec=null, hybridClock=null, replayCameraTracks=null, hybridCamera='auto';
let hybridSeekPending=false;
let manualCam = null;                        // 3Dconnexion SpaceMouse operator camera (null until connected)
let cycleCamMode = () => {};                 // AUTO→STEER→MANUAL, wired up in main()
let speed = (QP.get('speed') != null && !isNaN(+QP.get('speed'))) ? +QP.get('speed') : (CFG.speed ?? 4);
let audioOn = QP.has('audio') ? _truthy(QP.get('audio')) : (CFG.audioOn ?? true);
const AMBIENCE_ON = QP.has('ambience')
  ? _truthy(QP.get('ambience')) : (CFG.ambientAudioOn ?? true);
const marineAmbience = new MarineAmbience();
window.__viewRegattaMarineAmbience = marineAmbience;       // operator diagnostics; no programme logic reads it
// Which feed this page is showing, at MODULE scope because the commentary path below has to know it
// (`main` reads this same const — it is not recomputed there, so the two cannot disagree).
const FEED_KIND = QP.get('feed') || CFG.feed;
// SpaceMouse operator camera: OPTIONAL, default OFF (config.js). `?spacemouse=1` opts one page in — the
// per-show switch, so a staffed desk needs no edit to a served file; `?spacemouse=0` opts a single page
// back out where config.js turns it on for all of them.
const MANUAL_CAM = QP.has('spacemouse') ? _truthy(QP.get('spacemouse')) : (CFG.manualCam === true);
// A screencast renderer must not advance while Chrome spends several seconds loading Cesium tiles.
// `capture.mjs` opts into RECORD_LAYOUT, warms the paused picture, starts its recorder, and only then
// clicks Play. Ordinary viewers and live sources retain the historical auto-running visual clock.
let muted = !audioOn, playing = !RECORD_LAYOUT;
// Browsers won't play audio until a user gesture, so hold the broadcast at the very start
// until the first click — then it begins from the top (the team intro) WITH commentary.
let soundReady = false;
const frameClock = new SuspendAwareFrameClock();
let curIndex = -1, spokenUntil = -1, builtUnitsLen = -1;
// The course walk is a picture-and-voice contract.  It must not begin to travel merely because
// its event timestamp arrived: an audio lane can still be finishing the hand-over, or a neural
// clip can be waiting for the browser to accept playback.  This records the programme second at
// which the opening course-guide line actually reached the output.  `renderFrame` shifts the
// visual guide by the same amount, so the viewer always hears its opening before the route moves.
let activeProgrammeCursorSec = null;
let courseGuideSpeechAnchor = null;          // { raceIndex, sourceSec, startedSec }
let courseGuideSpeechStarts = new Map();     // source event second -> actual audible programme second
// A boat introduction is an audiovisual presentation, not merely an event timestamp. Neural speech
// can run behind the authored schedule (especially after a long course walk), so keep the camera on
// the unit the microphone is actually presenting instead of letting an expired timeline cue choose
// the newest boat. The focus changes only when the next introduction starts.
let activeBoatIntroUnit = null;
let activeBoatIntroDevice = null;
// Do not make an unattended page sit indefinitely on the route's first metre if a neural asset is
// missing or the browser has refused audio.  Until the first voice actually starts, hold the visual
// at its opening for this bounded grace period; once a real start is observed, the measured delay is
// used in full so picture and narration remain paired.
const COURSE_GUIDE_AUDIO_START_GRACE_S = 3.5;
let windArrowDeg = null;                        // continuous (unwrapped) wind-arrow angle → short-way CSS turns
// On-the-fly browser TTS (Web Speech API) — generated live, no audio files.
// Lower quality than cloud neural TTS, but zero storage and no pre-synth step.
let _voices = [];
let _voiceCache = {};   // (lang:role) -> the chosen voice, PINNED so a male/female stays the SAME voice
function refreshVoices() {
  _voices = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
  // Do NOT clear _voiceCache here. Chrome fires onvoiceschanged repeatedly (and spuriously) as voices
  // load, and getVoices() order is not stable — re-resolving on every fire drifts the browser-fallback
  // voice to a different same-gender voice mid-broadcast (the "several female voices" fault). Resolve
  // ONCE and pin forever; entries are only added once an in-language voice exists (see voiceFor), so an
  // early empty list can never pin a wrong voice.
}
// Pick ONE stable voice that MATCHES the language and the commentary ROLE. New feeds use lead,
// tactical, and rules; legacy m/f maps to lead/tactical. Cache each choice so voices never drift.
// Critically, return null when no in-language voice exists rather than any voice
// (an explicit `voice` overrides `utterance.lang`, so forcing an English voice would read Swedish with
// English pronunciation). `\bmale\b` (not `male`) so the male matcher does NOT also match "feMALE".
const _MALE_RE   = /\bmale\b|David|Mark|George|Daniel|Oliver|Ryan|Thomas|Mattias|Oskar|Bengt|\bman\b/i;
const _FEMALE_RE = /female|Libby|Sonia|Hazel|Aria|Samantha|Zira|Alva|Klara|Astrid|woman/i;
function voiceFor(lng, role) {
  role = role === 'm' ? 'lead' : role === 'f' ? 'tactical' : role === 'r' ? 'rules' : role;
  const key = lng + ':' + role;
  if (_voiceCache[key]) return _voiceCache[key];              // one stable voice per language+role
  const fam = lng === 'sv' ? 'sv' : 'en';
  // Sort by name so the pick is DETERMINISTIC regardless of the (unstable) getVoices() order — the same
  // female/male voice is chosen every resolve, so it never drifts between browser voices.
  const inLang = _voices.filter((v) => new RegExp('^' + fam, 'i').test(v.lang))
    .slice().sort((a, b) => a.name.localeCompare(b.name));
  const want = role === 'tactical' ? _FEMALE_RE : _MALE_RE;
  const avoid = role === 'tactical' ? _MALE_RE : _FEMALE_RE;
  const pins = CFG.ttsVoices && CFG.ttsVoices[lng];
  const legacyPin = role === 'lead' ? pins && pins.m : role === 'tactical' ? pins && pins.f : null;
  const pin = pins && (pins[role] || legacyPin);
  const ranked = [
    ...inLang.filter((x) => want.test(x.name) && !avoid.test(x.name)),
    ...inLang.filter((x) => want.test(x.name)),
    ...inLang.filter((x) => !avoid.test(x.name)),
    ...inLang,
  ].filter((x, i, all) => all.findIndex((y) => y.name === x.name) === i);
  const leadVoice = _voiceCache[lng + ':lead'];
  const distinct = role === 'rules' && leadVoice
    ? ranked.find((x) => x.name !== leadVoice.name) : null;
  const v = (pin && inLang.find((x) => x.name === pin)) || distinct || ranked[0] || null;
  if (v && inLang.length) _voiceCache[key] = v;              // pin it once the voice list has loaded
  return v;
}
let _warnedNoVoice = {};
if (window.speechSynthesis) { speechSynthesis.onvoiceschanged = refreshVoices; refreshVoices(); }

// Public browsers block speech until a user gesture. The dedicated programme launcher supplies an
// explicit trusted flag together with Chromium's no-gesture autoplay policy; that one environment
// may prime the same speech queue at startup so a restored tab never waits for an operator click.
let voiceUnlocked = false;
function unlockVoice() {
  if (hybridSpec) return; // The reviewed full soundtrack owns every audio lane.
  if (!soundReady) { soundReady = true; frameClock.reset(); }  // avoid a time jump on first start
  if (window.speechSynthesis && !voiceUnlocked) {   // unlock speech even if auto-start already ran the clock
    voiceUnlocked = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (_) { /* */ }
  }
  // The race-office tone graph is created only on this permitted audio path, never at page load.
  // A trusted programme renderer reaches the same path after its declared autoplay setup.
  startSignalTonePlayer.unlock();
  if (AMBIENCE_ON && !CAPTURE) marineAmbience.unlock();
  // A first viewer gesture is also the lawful moment to retry an otherwise autoplay-blocked
  // programme-gap bed.  Do not require a second, music-specific interaction.
  waitingMusicAutoplayBlocked = false;
  if (waitingMusicSource && !waitingMusicFailedSource) syncWaitingMusic(waitingMusicSpec);
}
// The unlock still runs on the first gesture — browsers require one to start speech synthesis. What
// went is the PROMPT asking for it: a stream is watched, not operated, and no instruction to the
// viewer may appear on the picture (docs/streamed-picture-style-guide.md §7). The gateway supplies
// the gesture itself (`gcp_gateway.py` clicks the page with xdotool) and an interactive viewer
// already has the voice toggle in the controls.
window.addEventListener('pointerdown', unlockVoice);
window.addEventListener('keydown', unlockVoice);

// Audio: prefer a pre-rendered NEURAL clip (high quality, consistent, correct pronunciation in any
// language — built by live/tts/synth.py into demo/data/audio/) keyed by the exact line text; fall
// back to the browser Web Speech API when no clip is available (clips not generated, or a new line).
let audioIndex = {};                         // { lang: { "<line text>": "<lang>/<hash>.mp3" } }
const audioBase = new URL('../../demo/data/audio/', document.baseURI);
const neuralClips = new NeuralClipBuffer(url => new Audio(url));
function primeNeuralClips() {
  if (CAPTURE || hybridSpec || muted) return;
  neuralClips.prime(director?.race?.events, activeProgrammeCursorSec, event => {
    const clip = audioIndex[lang]?.[lineFor(event)];
    return clip ? new URL(clip, audioBase).href : null;
  });
}
let _refreshingAudioIndex = false;
async function refreshAudioIndex() {
  if (_refreshingAudioIndex || QP.has('skipAudioIndex')) return;
  _refreshingAudioIndex = true;
  try {
    const response = await fetch(new URL('index.json', audioBase), { cache: 'no-store' });
    if (response.ok) {
      audioIndex = await response.json();
      primeNeuralClips();
    }
  } catch (_) { /* optional neural cache: the live fallback remains available */ }
  finally { _refreshingAudioIndex = false; }
}

// A programme hold may carry one low-level music bed.  This is deliberately independent from
// commentary clips: it is permitted only while no presenter, commentator, or race-office signal is
// audible, and it fades rather than cuts when the programme returns to speech.
const WAITING_MUSIC_FADE_MS = 1400;
const WAITING_MUSIC_EXIT_FADE_MS = 4200;
// A hand-over can legitimately spend longer than a fixed editorial estimate constructing its
// race introduction after the idle meta disappears. Keep the bed until the first actual spoken
// line claims the audio lane rather than creating a silent hole merely because a timer expired.
let waitingMusic = null;
let waitingMusicSource = '';
let waitingMusicSpec = null;
let waitingMusicTarget = 0;
let waitingMusicFadeTimer = null;
let waitingMusicFailedSource = '';
let waitingMusicAutoplayBlocked = false;
let waitingMusicExitTimer = null;
let waitingMusicRetryTimer = null;
// Once a hold has handed its picture to an incoming race, stale live-feed snapshots must not
// revive its music bed underneath the introduction.  The first race in the holding queue makes a
// stable enough session id; a later, genuinely new programme gap has a different first race.
let waitingMusicActiveHoldKey = '';
let waitingMusicEndedHoldKey = '';
let waitingMusicBridgeStartedAt = 0;
function waitingMusicGain(spec) {
  const configured = Number(spec && spec.volume);
  return Math.max(0, Math.min(0.4, Number.isFinite(configured) ? configured : 0.16));
}
function waitingMusicIsAudible() {
  return !!(waitingMusic && !waitingMusic.paused && waitingMusicTarget > 0.001
    && Number(waitingMusic.volume) > 0.001);
}
function stopWaitingMusic({ release = false } = {}) {
  if (waitingMusicRetryTimer) clearTimeout(waitingMusicRetryTimer);
  waitingMusicRetryTimer = null;
  if (waitingMusicFadeTimer) clearTimeout(waitingMusicFadeTimer);
  waitingMusicFadeTimer = null;
  waitingMusicTarget = 0;
  if (!waitingMusic) return;
  try { waitingMusic.pause(); } catch (_) { /* already paused */ }
  if (release) {
    waitingMusic.removeAttribute('src');
    try { waitingMusic.load(); } catch (_) { /* no source */ }
    try { waitingMusic.remove(); } catch (_) { /* detached element */ }
    waitingMusic = null;
    waitingMusicSource = '';
    delete window.__viewRegattaWaitingMusic;
    document.documentElement.dataset.waitingMusic = 'off';
  }
}
function fadeWaitingMusic(target, durationMs = WAITING_MUSIC_FADE_MS) {
  if (!waitingMusic || Math.abs(target - waitingMusicTarget) < 0.002) return;
  if (waitingMusicFadeTimer) clearTimeout(waitingMusicFadeTimer);
  const from = Number(waitingMusic.volume) || 0;
  const started = performance.now();
  waitingMusicTarget = target;
  const step = (now) => {
    if (!waitingMusic || target !== waitingMusicTarget) return;
    const p = Math.min(1, (now - started) / durationMs);
    waitingMusic.volume = from + (target - from) * p;
    if (p < 1) {
      // The waiting picture may deliberately suspend or throttle the render rAF while Cesium is
      // framing Stockholm.  A media fade must not depend on that visual loop: setTimeout keeps
      // the bed audible in precisely the low-activity state for which it exists.
      waitingMusicFadeTimer = setTimeout(() => step(performance.now()), 32);
    } else {
      waitingMusicFadeTimer = null;
      if (target <= 0.001) {
        try { waitingMusic.pause(); } catch (_) { /* already paused */ }
      }
    }
  };
  waitingMusicFadeTimer = setTimeout(() => step(performance.now()), 0);
}
function syncWaitingMusic(presentation) {
  if (hybridSpec) return;
  waitingMusicSpec = presentation || null;
  const music = presentation && presentation.music;
  const source = music && presentationAssetURL(music.asset);
  const firstUpcoming = presentation && Array.isArray(presentation.upcoming) ? presentation.upcoming[0] : null;
  const holdKey = source && `${source}|${firstUpcoming && (firstUpcoming.instanceId || firstUpcoming.title || '')}`;
  if (!source) {
    if (waitingMusicActiveHoldKey) waitingMusicEndedHoldKey = waitingMusicActiveHoldKey;
    waitingMusicActiveHoldKey = '';
    // A race hand-over removes `waitingPresentation` before speech is necessarily scheduled.  Do
    // not make that transport detail audible as dead air: retain the loop at its holding level
    // until the returning presenter actually starts, then fade it beneath that first line.  The
    // The hand-over is complete only when a real spoken line owns the programme audio lane. A
    // wall-clock timeout here previously left a conspicuous silent period while the live clock
    // and the incoming presentation were still preparing.
    const speechOnAir = programmeSpeechAudible || !!countdownAudio;
    if (!waitingMusicBridgeStartedAt) waitingMusicBridgeStartedAt = performance.now();
    if (waitingMusic && !speechOnAir) {
      const bridgeGain = waitingMusicGain(waitingMusicSpec && waitingMusicSpec.music);
      if (waitingMusic.paused) waitingMusic.play().catch(() => { /* browser policy is handled above */ });
      fadeWaitingMusic(bridgeGain, 260);
      document.documentElement.dataset.waitingMusic = 'bridging';
      return;
    }
    // Fade under the presenter, never as an isolated stop before that presenter arrives.
    if (waitingMusic && !waitingMusicExitTimer) {
      fadeWaitingMusic(0, WAITING_MUSIC_EXIT_FADE_MS);
      waitingMusicExitTimer = setTimeout(() => {
        waitingMusicExitTimer = null;
        stopWaitingMusic({ release: true });
      }, WAITING_MUSIC_EXIT_FADE_MS + 80);
    }
    return;
  }
  // A source update can arrive a little after the live race is already open.  Do not let that
  // late snapshot restart the bed that has just faded under the race introduction.
  if (waitingMusicEndedHoldKey && holdKey === waitingMusicEndedHoldKey) {
    fadeWaitingMusic(0, 180);
    return;
  }
  if (waitingMusicEndedHoldKey && holdKey !== waitingMusicEndedHoldKey) waitingMusicEndedHoldKey = '';
  waitingMusicActiveHoldKey = holdKey;
  waitingMusicBridgeStartedAt = 0;
  if (waitingMusicExitTimer) {
    clearTimeout(waitingMusicExitTimer);
    waitingMusicExitTimer = null;
  }
  if (source !== waitingMusicSource) {
    stopWaitingMusic({ release: true });
    waitingMusicSource = source;
    waitingMusicFailedSource = '';
    waitingMusicAutoplayBlocked = false;
    waitingMusic = new Audio(source);
    // Keep the programme-bed element in the document, but visually inert.  This makes its state
    // inspectable in the production browser and avoids a detached-media edge case in Chromium
    // after a hard reload. It is not an on-picture control and has no layout footprint.
    waitingMusic.id = 'waitingMusicBed';
    waitingMusic.hidden = true;
    waitingMusic.setAttribute('aria-hidden', 'true');
    document.body.appendChild(waitingMusic);
    window.__viewRegattaWaitingMusic = waitingMusic;
    waitingMusic.loop = true;
    // `loop` is supported by Chromium, but this also covers a restored media element that emits
    // `ended` before its loop state is re-applied during a hard reload.
    waitingMusic.onended = () => {
      if (!waitingMusic || waitingMusicTarget <= 0.001) return;
      waitingMusic.currentTime = 0;
      waitingMusic.play().catch(() => { /* retry path below handles the next sync */ });
    };
    waitingMusic.preload = 'auto';
    waitingMusic.volume = 0;
    waitingMusic.onerror = () => {
      waitingMusicFailedSource = source;
      document.documentElement.dataset.waitingMusic = 'error';
      stopWaitingMusic();
    };
  }
  const speechOnAir = programmeSpeechAudible || !!countdownAudio;
  // The dedicated production browser is explicitly launched with Chromium's autoplay permission
  // and this opt-in query flag.  It must not wait for a speech-synthesis readiness callback that
  // some Chrome restores never emit, otherwise a valid programme-gap bed remains silent forever.
  // `trustedAutoplayAudio` describes the RENDERER, not the transport feeding it.  The dedicated
  // Chromium process is just as trusted when it plays a finite historical programme as when it
  // consumes SSE.  Restricting this to `feed=live` made every replay wait for a click even though
  // its launcher had already granted the browser's no-gesture autoplay policy.
  const autoplayAllowed = voiceUnlocked || TRUSTED_AUTOPLAY_AUDIO;
  const mayStart = !waitingMusicAutoplayBlocked || voiceUnlocked || TRUSTED_AUTOPLAY_AUDIO;
  const target = (!muted && !speechOnAir && autoplayAllowed && mayStart &&
                  waitingMusicFailedSource !== source) ? waitingMusicGain(music) : 0;
  document.documentElement.dataset.waitingMusic = target > 0.001 ? 'starting' : 'suppressed';
  if (target > 0.001 && waitingMusic && waitingMusic.paused) {
    waitingMusic.play().then(() => {
      document.documentElement.dataset.waitingMusic = 'playing';
    }).catch(() => {
      // The dedicated local broadcast browser is launched with autoplay permission. During a hard
      // reload Chromium can still reject the first call while restoring the page, so retry once
      // rather than silently losing the whole waiting bed. A normal public browser stays
      // gesture-gated and is deliberately not put in a retry loop.
      if (TRUSTED_AUTOPLAY_AUDIO && !waitingMusicRetryTimer) {
        waitingMusicRetryTimer = setTimeout(() => {
          waitingMusicRetryTimer = null;
          syncWaitingMusic(waitingMusicSpec);
        }, 650);
      } else {
        waitingMusicAutoplayBlocked = true;
        document.documentElement.dataset.waitingMusic = 'blocked';
      }
    });
  }
  fadeWaitingMusic(target);
}
// Per-boat tile pictures/videos. `?mediaBase=` moves them to ANOTHER ORIGIN, for the same reason
// boatcam.html has the switch (see its note): every page here holds a permanent SSE connection to the
// feed, a browser allows only ~6 per origin, and OBS shares one network stack across all its browser
// sources — so a wall of cameras plus this page exhausts the origin and every clip fetch queues
// behind them for ever. readyState stays 0, no error, no fallback: a black tile with a live overlay.
// Serving the clips from a second origin (on one loopback box, `127.0.0.1` beside `localhost`) gives
// them their own pool. Production is unaffected — there the feed hands out signed GCS URLs, which are
// already another origin.
const mediaBase = new URL(QP.get('mediaBase') || '../../demo/data/media/', document.baseURI);
// A finished boat-cam clip remains unlabelled for at most this long. With nothing newer its decoder
// is released and the captured pixels remain only as an explicitly labelled LAST FRAME still.
const MEDIA_FREEZE_MAX_MS = 30_000;

//: Hand a <video>'s decoder back to the browser.
//
// Chromium allows a limited number of WebMediaPlayers *per renderer process*, and OBS runs every
// browser source in ONE shared process. Detaching an element is not enough — its player lives until
// the element is collected, which is never prompt. This page swaps a clip per boat every couple of
// seconds, so on a wall with several sources the cap is reached within minutes; Chromium then
// refuses to create any more and EVERY tile goes black at once, with no error on the element and
// nothing wrong with the clip, the codec or the server. It is visible only in OBS's own log:
//
//   Blocked attempt to create a WebMediaPlayer as there are too many WebMediaPlayers already in
//   existence. See crbug.com/1144736#c27
//
// Clearing `src` and calling `load()` is what actually frees it.
function releasePlayer(node) {
  if (!node || node.tagName !== 'VIDEO') return;
  releaseProducerVideo(node);
  if (node._hlsController) {
    try { node._hlsController.destroy(); } catch (_) { /* already destroyed */ }
    node._hlsController = null;
  }
  try { node.pause(); } catch (_) { /* already detached */ }
  if(node._replayBlob){URL.revokeObjectURL(node._replayBlob);node._replayBlob=null;}
  node.removeAttribute('src');
  try { node.load(); } catch (_) { /* nothing to unload */ }
}
//: Release every <video> under `el` before it is emptied or replaced.
function releaseChildren(el) {
  if (!el) return;
  // A quad nests its players one level below each cell.  Releasing direct children only looked
  // correct in the ordinary tile path while leaving every quad decoder alive after the DOM was
  // emptied.  Traverse all descendants so every programme surface obeys the same ownership rule.
  if (el.tagName === 'VIDEO') releasePlayer(el);
  for (const n of Array.from(el.querySelectorAll ? el.querySelectorAll('video') : [])) releasePlayer(n);
}

// One still per physical camera identity for the lifetime of this renderer. The cache deliberately
// survives race hand-overs: a camera that stopped after hours may next be selected in a later heat.
// Canvases hold pixels without retaining Chromium media players, and the full device id prevents a
// dead boat from ever being represented by a competitor's last picture.
const lastBoatFrames = new Map();
function mediaFrameNode(host) {
  return Array.from((host && host.children) || []).find((node) =>
    ['VIDEO', 'IMG'].includes(node.tagName) && node.dataset?.lastFrame !== '1') || null;
}
function rememberBoatFrame(deviceId, host) {
  if (host?.dataset.cameraDevice && host.dataset.cameraDevice !== String(deviceId || '')) return null;
  return captureLastFrame(lastBoatFrames, deviceId, mediaFrameNode(host));
}
function lastFrameBadge() {
  const badge = document.createElement('span');
  badge.className = 'camera-still-badge';
  badge.textContent = lang === 'sv' ? 'SENASTE BILD' : 'LAST FRAME';
  return badge;
}
function syncServerLastFrameBadge(host, media) {
  if (!host) return;
  for (const node of Array.from(host.children || [])) {
    if (node.dataset?.serverLastFrame === '1') node.remove();
  }
  if (media?.lastFrame) {
    const badge = lastFrameBadge();
    badge.dataset.serverLastFrame = '1';
    host.appendChild(badge);
  }
}
function showBoatLastFrame(host, deviceId) {
  if (host && host.dataset.cameraStill === String(deviceId) && host.firstElementChild) return true;
  const canvas = cloneLastFrame(lastBoatFrames, deviceId);
  if (!canvas || !host) return false;
  canvas.className = 'camera-still-frame';
  releaseChildren(host);
  host.replaceChildren(canvas, lastFrameBadge());
  host.dataset.cameraStill = String(deviceId);
  host.dataset.cameraDevice = String(deviceId);
  return true;
}
function showWinnerLastFrame(card, deviceId) {
  const canvas = cloneLastFrame(lastBoatFrames, deviceId);
  if (!canvas || !card) return false;
  canvas.className = 'camera-still-frame ph';
  for (const node of Array.from(card.children || [])) {
    if (!node.classList?.contains('lab')) {
      releaseChildren(node);
      node.remove();
    }
  }
  const label = card.querySelector('.lab');
  card.insertBefore(canvas, label || null);
  card.insertBefore(lastFrameBadge(), label || null);
  card.dataset.cameraStill = String(deviceId);
  card.dataset.cameraDevice = String(deviceId);
  return true;
}
function markLiveCameraFrame(host, deviceId) {
  if (host && host.dataset) {
    delete host.dataset.cameraStill;
    host.dataset.cameraDevice = String(deviceId);
  }
}

let hlsLibraryPromise = null;
function loadHlsLibrary() {
  if (globalThis.Hls) return Promise.resolve(globalThis.Hls);
  if (hlsLibraryPromise) return hlsLibraryPromise;
  hlsLibraryPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL('./vendor/hls.min.js', 'https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/app-996b06024df2da9b.js').href;
    script.onload = () => globalThis.Hls
      ? resolve(globalThis.Hls)
      : reject(new Error('hls.js loaded without Hls'));
    script.onerror = () => reject(new Error('hls.js failed to load'));
    document.head.appendChild(script);
  });
  return hlsLibraryPromise;
}

function liveCameraPlaylist(race, deviceId) {
  const instanceId = race?.meta?.instanceId;
  if (FEED_KIND !== 'live' || !race?.meta?.cameraPlaylistProxy || !instanceId || !deviceId) return null;
  return `/v3/view/${encodeURIComponent(instanceId)}/boats/${encodeURIComponent(deviceId)}/playlist.m3u8`;
}

// The live sidebar must use the continuous HLS channel, not require a five-second uploaded clip to
// cover the presentation cursor exactly. Cellular upload latency commonly leaves a 10–40 second gap
// between that cursor and the newest catalogue row; treating that normal gap as "no camera" made all
// four sidebar pictures collapse while the same four HLS playlists were healthy. HLS keeps segments
// ordered and advances only forwards, preserving the no-last-frame/no-backward-jump contract.
function mountLiveCamera(host, race, deviceId) {
  const url = liveCameraPlaylist(race, deviceId);
  if (!url) return false;
  const key = `${race.meta.instanceId}|${deviceId}`;
  if (host._liveHlsKey === key && host.querySelector('video')) return true;

  host._liveHlsKey = key;
  host._pendingSrc = null;
  releaseWarmClip(host);
  releaseChildren(host);
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.autoplay = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('autoplay', '');
  video.addEventListener('playing', () => {
    if (host._liveHlsKey !== key) return;
    markLiveCameraFrame(host, deviceId);
    host.style.display = '';
  });
  host.replaceChildren(video);
  markLiveCameraFrame(host, deviceId);
  host.style.display = '';
  host._layoutDirty = true;

  loadHlsLibrary().then((Hls) => {
    if (host._liveHlsKey !== key || !video.isConnected) return;
    if (Hls?.isSupported?.()) {
      const hls = new Hls({ lowLatencyMode: false, liveSyncDurationCount: 6,
        maxBufferLength: 60, maxMaxBufferLength: 120, backBufferLength: 30 });
      video._hlsController = hls;
      hls.loadSource(url);
      hls.attachMedia(video);
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (!data.fatal || video._hlsController !== hls) return;
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR) hls.startLoad();
        else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) hls.recoverMediaError();
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url;
    }
  }).catch(() => {
    if (host._liveHlsKey === key) host._liveHlsKey = null; // retry on the next render frame
  });
  return true;
}

// Correct only the decoded camera pixels.  The event map is the durable source; a renderer-local
// ?cameraRotation=ref=deg override is the reversible race-day escape hatch when that map cannot be
// published immediately.  The host is measured every render so quarter-turns also fit non-16:9
// surfaces such as the compact race-card chips.
function applyCameraDisplayRotation(host, meta, cameraRef) {
  if (!host) return;
  const deg = cameraDisplayRotationDeg(meta, cameraRef, CAMERA_DISPLAY_ROTATIONS);
  host.classList.add('camera-display-host');
  host.classList.toggle('camera-display-rotated', deg !== 0);
  host.classList.toggle('camera-display-quarter', isQuarterTurn(deg));
  host.style.setProperty('--camera-display-rotation', `${deg}deg`);
  host.dataset.cameraDisplayRotationDeg = String(deg);
  if (isQuarterTurn(deg)) {
    // The parent frame may be scaled for playback. CSS sizes belong to its local layout.
    if (host.clientWidth > 0 && host.clientHeight > 0) {
      host.style.setProperty('--camera-display-width', `${host.clientHeight}px`);
      host.style.setProperty('--camera-display-height', `${host.clientWidth}px`);
    }
  } else {
    host.style.removeProperty('--camera-display-width');
    host.style.removeProperty('--camera-display-height');
  }
}

// Frame capture has no wall-clock media playback. Track decoders that are loading off-DOM so one
// deterministic step can wait for the requested camera frame before taking its screenshot.
const capturePendingMedia = new Set();
function registerCaptureMedia(node) {
  if (!CAPTURE || !node || node.tagName !== 'VIDEO' || node.readyState >= 2) return;
  capturePendingMedia.add(node);
  const done = () => capturePendingMedia.delete(node);
  node.addEventListener('loadeddata', done, { once: true });
  node.addEventListener('error', done, { once: true });
}

async function settleCaptureMedia(cursorSec, loadTimeoutMs = 650, seekTimeoutMs = 650) {
  if (!CAPTURE) return;
  // Loading and seeking are separate decoder operations. Giving them one shared deadline made a
  // healthy first decode consume almost the whole budget and left the requested-frame seek only a
  // few milliseconds; cropped captures then failed bootstrap even though both operations completed
  // within their individual bounds. Keep both stages fail-closed, with a full bounded budget each.
  await waitForMediaState([...capturePendingMedia],()=>capturePendingMedia.size===0,loadTimeoutMs);
  if (capturePendingMedia.size) {
    throw new Error(`capture media load timed out for ${capturePendingMedia.size} source(s)`);
  }
  // The programme theme permanently removes the sidebar camera grid from the
  // picture. Its background previews keep warming and retaining their last
  // frames, but their seeks cannot change the image being captured.
  const hiddenGrid = document.querySelector('html.vr-v2-proof #boatTiles');
  const videos = [...document.querySelectorAll('video')]
    .filter((video) => video._clipTSec != null && video.isConnected && !hiddenGrid?.contains(video)
      && !video.closest?.('[data-capture-preparation]'));
  for (const video of videos) seekClipToCursor(video.parentElement, cursorSec, true);
  window.__producerVideoReceipt=await settleProducerVideos(videos,cursorSec,scene.feed.endSec,seekTimeoutMs);
  // Unsupported codecs/containers retain the ordinary exact-exposure seek.
  for (const video of videos) if(window.__producerVideoReceipt.some(r=>r.mode==='native'&&r.source===(video.currentSrc||video.src)))seekClipToCursor(video.parentElement,cursorSec,true);
  await waitForMediaState(videos,()=>!videos.some((video) => video.isConnected && video._captureTargetTime != null &&
      (video.readyState < 2 || producerMediaSeeking(video) ||
       Math.abs(Number(producerMediaTime(video)) - Number(video._captureTargetTime)) > 0.09)),seekTimeoutMs);
  const panel = $('bigShot');
  if (panel) refreshOnboardSourceVisibility(panel, cursorSec);
  const unsettled = videos.filter((video) => video.isConnected && video._captureTargetTime != null &&
    (video.readyState < 2 || producerMediaSeeking(video) ||
     Math.abs(Number(producerMediaTime(video)) - Number(video._captureTargetTime)) > 0.09));
  if (unsettled.length) {
    const maxDrift = Math.max(...unsettled.map((video) =>
      Math.abs(Number(producerMediaTime(video)) - Number(video._captureTargetTime)) || 0));
    const details = unsettled.slice(0, 4).map((video) => {
      const file = String(video.currentSrc || video.src || '').split('/').pop()?.split('?')[0] || '?';
      return `${file}: current=${Number(producerMediaTime(video)).toFixed(3)}, target=${Number(video._captureTargetTime).toFixed(3)}, duration=${Number(video.duration).toFixed(3)}, ready=${video.readyState}, seeking=${video.seeking}, ended=${video.ended}`;
    }).join('; ');
    throw new Error(`capture media seek timed out (${unsettled.length} source(s), max drift ${maxDrift.toFixed(3)} s; ${details})`);
  }
  // The overlay must inspect the decoded picture that will actually be captured,
  // after the seek above, without advancing or seeking the programme again.
  const lineContext = panel?._lineCameraContext;
  if (lineContext) updateBigShotLineCameraOverlay(lineContext.race, panel,
    lineContext.role, lineContext.usable, lineContext.programmeNowMs);
}

// Speak ONE editorial line at a time, decided at sentence-end — no backlog queue. When the speaker is
// free the render loop picks the FRESHEST line to say about the race right now and drops whatever went
// stale while it was talking (there are always more races — the commentary doesn't read a backlog).
// A line is never cut for colour, a start signal, or a countdown.  Neural countdown clips have their
// own quiet signal lane below; browser fallback cannot mix voices, so it waits for a sentence boundary.
let ttsSpeaking = false;
let curAudio = null;
let countdownAudio = null;                   // quiet, independent neural signal lane (never owns the mic)
let countdownAudioId = 0;
// Short race-office pips are independent of speech: a two-minute, one-minute, and gun tone make
// the clock physically legible without turning the last ten spoken numbers into a metronome.
const startSignalTonePlayer = new StartSignalTonePlayer();
let startSignalToneCursor = null;             // { raceIndex, cursorSec }; never replay a past cue on a seek/rejoin
const deliveredStartSignalTones = new Set();
function resetStartSignalToneDelivery() {
  startSignalToneCursor = null;
  deliveredStartSignalTones.clear();
}
function updateStartSignalTones(d) {
  if (hybridSpec) return;
  const cursorSec = Number(d && d.cursorSec);
  if (CAPTURE || muted || !playing || !soundReady || !Number.isFinite(cursorSec)) return;
  const prior = startSignalToneCursor;
  if (!prior || prior.raceIndex !== d.index || cursorSec < prior.cursorSec) {
    // A live rejoin or manual seek starts from the current picture; it must not fire the old gun in
    // the listener's ear merely because the renderer resumed after it.
    startSignalToneCursor = { raceIndex: d.index, cursorSec };
    return;
  }
  const cues = startSignalAudioCues(d.race && d.race.meta, d.race && d.race.gunSec);
  for (const cue of crossedStartSignalAudioCues(cues, prior.cursorSec, cursorSec)) {
    const key = `${d.index}|${cue.id}|${cue.tSec}`;
    if (deliveredStartSignalTones.has(key)) continue;
    deliveredStartSignalTones.add(key);
    startSignalTonePlayer.play(cue);
  }
  startSignalToneCursor = { raceIndex: d.index, cursorSec };
}
// Feed reconnects and late neural-cache arrivals may present the same race-office event more than
// once.  A signal is never editorial colour: hearing “two minutes to start” twice is worse than a
// missing repeat.  Keep a compact per-race delivery ledger, reset only on a real race bind/rewind.
const deliveredCountdowns = new Set();
function countdownIdentity(event) {
  return `${curIndex}|${Number(event && event.tSec)}|${lineFor(event)}`;
}
function claimCountdown(event) {
  const key = countdownIdentity(event);
  if (deliveredCountdowns.has(key)) return false;
  deliveredCountdowns.add(key);
  return true;
}
function resetCountdownDelivery() {
  deliveredCountdowns.clear();
}
// Captions are an accessibility representation of the ONE line on the microphone, never a second
// event feed. A busy commentary lane intentionally drops stale colour; those dropped lines must not
// appear as if a commentator had delivered them.
let spokenCaption = null;                    // { event, lane } while that audible line owns the mic
let spokenCaptionHistory = [];               // delivered lines only; newest is rendered at the top
// Captions are a transcription of the microphone, not a teleprompter for it.
// Clip synthesis currently has no word-time sidecar, so a conservative weighted
// reveal is used after the confirmed audio start.  It deliberately trails the
// voice a little, completes just after the final spoken word, and preserves the
// same rule for both the live audio lane and deterministic offline capture.
const CAPTION_POST_SPEECH_DELAY_S = 0.20;
const CAPTION_FINAL_WORD_TAIL_S = 0.18;
// A browser voice can be accepted into Web Speech's queue and remain `pending` forever until Chrome
// receives a gesture. That failure must not also remove the text version of the programme. The
// fallback is still tied to a CLAIMED audio lane (never the raw producer event stream), so it keeps
// the same priority, freshness and one-comment-at-a-time contract as audible commentary.
let fallbackCaption = null;                  // { event, lane } while accepted speech has no audible start
let browserSpeechStartTimer = null;
let browserSpeechHoldTimer = null;
let browserSpeechWatchLane = null;
let browserUtterance = null;
const BROWSER_SPEECH_START_GRACE_MS = 900;
const LINE_GAP_MS = 450;                     // a breath of silence held between consecutive clips
// One actual audio lane for the whole programme.  A browser may report an `ended`/`error` callback
// after a race switch has already stopped that clip and started a newer one.  Without an ownership
// token, that stale callback marked the microphone free and a third line could start over the newer
// commentator.  Every callback below therefore owns one generation and may release only its own turn.
let audioLaneId = 0;
let audioLaneKind = null;                     // 'clip' | 'browser' | null during the breathing gap
let audioLaneGap = null;
let audioLaneGapMs = LINE_GAP_MS;
let browserSpeechStalledAt = null;
// A claimed lane is not necessarily audible yet: HTML media may still be buffering and Web Speech
// may still be queued by Chromium. Keep the waiting music alive until the browser confirms that a
// programme voice has actually reached the output device.
let programmeSpeechAudible = false;
// The producer records which rotated line crossed its seam.  Only the audio callbacks below know
// whether that line survived freshness/priority scheduling and actually began at the output. Report
// that boundary once per page + variant event; an OBS pause/resume can fire `onplay` again and must
// not turn one interrupted sentence into two published variants in the audit.
const reportedCommentaryStarts = new Set();
const reportedCommentaryStartOrder = [];
const MAX_REPORTED_COMMENTARY_STARTS = 4096;
function reportCommentaryStarted(event, backend) {
  const variantId = event && event.commentaryVariantId;
  if (!variantId || reportedCommentaryStarts.has(variantId)) return;
  const category = event.commentaryVariantCategory;
  const index = Number(event.commentaryVariantIndex);
  const count = Number(event.commentaryVariantCount);
  if (!category || !Number.isInteger(index) || !Number.isInteger(count)) return;
  reportedCommentaryStarts.add(variantId);
  reportedCommentaryStartOrder.push(variantId);
  if (reportedCommentaryStartOrder.length > MAX_REPORTED_COMMENTARY_STARTS) {
    reportedCommentaryStarts.delete(reportedCommentaryStartOrder.shift());
  }
  const race = (typeof races !== 'undefined' && races && races[curIndex]) || null;
  const meta = (race && race.meta) || {};
  sendRendererEvent('/commentary-playback', {
    rendererId: beacon.id || 'unknown', rendererRole: beacon.role || 'renderer',
    instanceId: meta.instanceId || null, raceName: meta.raceName || null,
    sourceSec: Number.isFinite(event.tSec) ? event.tSec : null,
    commentaryVariantCategory: String(category), commentaryVariantIndex: index,
    commentaryVariantCount: count, commentaryVariantId: String(variantId),
    text: lineFor(event), lang, audioBackend: backend, clientUtcMs: Date.now(),
  });
}
function claimAudioLane(kind, gapMs = LINE_GAP_MS) {
  if (ttsSpeaking || audioLaneKind) return null;
  if (audioLaneGap) { clearTimeout(audioLaneGap); audioLaneGap = null; }
  audioLaneId += 1;
  audioLaneKind = kind;
  audioLaneGapMs = gapMs;
  ttsSpeaking = true;
  return audioLaneId;
}
function beginProgrammeSpeech() {
  // Claiming a lane is not equivalent to audible speech: a neural clip can fail to start, or a
  // browser voice can reject an utterance. The waiting bed must continue through either failure
  // and fade only once the first returning voice is actually dispatched to the output.
  programmeSpeechAudible = true;
  syncWaitingMusic(null);
}
function isCourseGuideOpening(event) {
  return !!(event && event.courseGuide && event.cam === 'course');
}
function noteCourseGuideSpeechStarted(event) {
  if (!event || !event.courseGuide || !Number.isFinite(event.tSec) ||
      !Number.isFinite(activeProgrammeCursorSec)) return;
  if (!courseGuideSpeechStarts.has(event.tSec)) {
    courseGuideSpeechStarts.set(event.tSec, activeProgrammeCursorSec);
  }
  if (!isCourseGuideOpening(event)) return;
  // One race can have only one authored course walk.  Keep its first audible instant immutable:
  // subsequent frames then use one stable offset instead of letting the camera drift while audio
  // buffers or browser scheduling settle.
  if (courseGuideSpeechAnchor && courseGuideSpeechAnchor.raceIndex === curIndex) return;
  courseGuideSpeechAnchor = {
    raceIndex: curIndex,
    sourceSec: event.tSec,
    startedSec: activeProgrammeCursorSec,
  };
}
function courseGuideVisualDelay(sourceSec, cursorSec) {
  const anchor = courseGuideSpeechAnchor;
  if (anchor && anchor.raceIndex === curIndex && anchor.sourceSec === sourceSec) {
    return Math.max(0, anchor.startedSec - sourceSec);
  }
  // A guide without any possible audio output is still a useful visual orientation.  Only wait
  // where this page is capable of speaking it; otherwise preserve the normal visual-only course
  // walk.  The limited wait gives the audio subsystem a fair chance without turning a cache miss
  // into a frozen broadcast.
  const canSpeak = !CAPTURE && soundReady &&
    (FEED_KIND !== 'live' || voiceUnlocked || TRUSTED_AUTOPLAY_AUDIO);
  if (!canSpeak) return 0;
  return Math.min(COURSE_GUIDE_AUDIO_START_GRACE_S, Math.max(0, cursorSec - sourceSec));
}
function handoffAudioLane(id, kind) {
  if (id !== audioLaneId) return false;
  if (audioLaneGap) { clearTimeout(audioLaneGap); audioLaneGap = null; }
  audioLaneKind = kind;
  browserSpeechStalledAt = null;
  ttsSpeaking = true;
  return true;
}
function releaseAudioLane(id, kind) {
  if (id !== audioLaneId || audioLaneKind !== kind) return;
  if (kind === 'browser') clearBrowserSpeechFallback(id);
  programmeSpeechAudible = false;
  audioLaneKind = null;
  browserSpeechStalledAt = null;
  if (audioLaneGap) clearTimeout(audioLaneGap);
  audioLaneGap = setTimeout(() => {
    if (id === audioLaneId && audioLaneKind === null) {
      if (spokenCaption && spokenCaption.lane === id) spokenCaption = null;
      if (fallbackCaption && fallbackCaption.lane === id) fallbackCaption = null;
      ttsSpeaking = false;
    }
    audioLaneGap = null;
  }, audioLaneGapMs);
}
function invalidateAudioLane() {
  audioLaneId += 1;                           // makes every late callback harmless
  audioLaneKind = null;
  if (audioLaneGap) { clearTimeout(audioLaneGap); audioLaneGap = null; }
  audioLaneGapMs = LINE_GAP_MS;
  browserSpeechStalledAt = null;
  spokenCaption = null;
  spokenCaptionHistory = [];
  clearBrowserSpeechFallback();
  ttsSpeaking = false;
  programmeSpeechAudible = false;
}
function rememberSpokenCaption(event, lane) {
  if (!event || lane == null || !lineFor(event).trim()) return;
  const key = `${curIndex}|${lane}|${Number(event.tSec)}|${lineFor(event)}`;
  if (spokenCaptionHistory.some((item) => item.key === key)) return;
  const startedCursorSec = Number.isFinite(activeProgrammeCursorSec)
    ? activeProgrammeCursorSec : Number(event.tSec) || 0;
  spokenCaptionHistory.unshift({ event, lane, key, startedCursorSec });
  spokenCaptionHistory = spokenCaptionHistory.slice(0, 6);
}
function showSpokenCaption(event, lane) {
  if (!event || lane == null || !lineFor(event).trim()) return;
  spokenCaption = { event, lane };
  rememberSpokenCaption(event, lane);
}

function captionTokens(text) {
  return String(text || '').trim().match(/\S+/g) || [];
}

function captionTokenWeight(token) {
  const letters = token.replace(/[^\p{L}\p{N}]/gu, '').length;
  const pause = /[,.!?;:]$/.test(token) ? 0.7 : /[—–]$/.test(token) ? 0.45 : 0;
  return 1 + Math.min(1.5, letters * 0.08) + pause;
}

function captionTextAt(event, startSec, endSec, cursorSec) {
  const tokens = captionTokens(lineFor(event));
  if (!tokens.length) return '';
  const revealStart = Number(startSec) + CAPTION_POST_SPEECH_DELAY_S;
  if (!Number.isFinite(cursorSec) || cursorSec < revealStart) return '';
  if (tokens.length === 1) return tokens[0];
  const spokenEnd = Math.max(revealStart + 0.25, Number(endSec) || revealStart + 0.25);
  const revealEnd = spokenEnd + CAPTION_FINAL_WORD_TAIL_S;
  if (cursorSec >= revealEnd) return tokens.join(' ');
  const totalWeight = tokens.reduce((sum, token) => sum + captionTokenWeight(token), 0);
  const revealedWeight = Math.max(0, Math.min(1, (cursorSec - revealStart) / (revealEnd - revealStart))) * totalWeight;
  let count = 0, cumulative = 0;
  for (const token of tokens) {
    cumulative += captionTokenWeight(token);
    if (cumulative <= revealedWeight || count === 0) count += 1;
    else break;
  }
  return tokens.slice(0, count).join(' ');
}

function recordedCommentarySchedule(race) {
  // Retained editorial beats control pictures; captions use the actual speech below.
  return recordedPictureSchedule(race);
}

function recordedPlacementPictureEvent(race, item) {
  const scheduled = item && item.event;
  if (scheduled?.courseGuide) return scheduled;
  const sourceSec = Number(item?.sourceTSec);
  if (!Number.isFinite(sourceSec)) return scheduled || null;
  // Delivered-speech ledgers deliberately keep only what reached the microphone. They may therefore
  // describe an authored phase cue as ordinary `commentary`, without its picture-only course fields.
  // Rejoin that measured microphone time to the authoritative render-feed event instead of asking
  // the audio artefact to duplicate course geometry. Matching the immutable source second keeps the
  // mechanism generic across courses, languages and regenerated speech.
  return (race?.events || []).find((event) => (
    event?.courseGuide && Number(event.tSec) === sourceSec
  )) || scheduled || null;
}

function seedRecordedSpeechTiming(race, raceIndex) {
  const schedule = recordedCommentarySchedule(race);
  const windowStartSec = race?.meta?.recordedCommentaryWindow?.startSec;
  if (!recordedPictureProgrammeActive(race, RECORD_LAYOUT || !!hybridSpec)) return;
  courseGuideSpeechStarts = new Map();
  courseGuideSpeechAnchor = null;
  for (const item of schedule) {
    const event = recordedPlacementPictureEvent(race, item);
    if (!event || !event.courseGuide || !Number.isFinite(item.sourceTSec) ||
        !Number.isFinite(item.startSec)) continue;
    if (!courseGuideSpeechStarts.has(item.sourceTSec)) {
      courseGuideSpeechStarts.set(item.sourceTSec, item.startSec);
    }
    if (!courseGuideSpeechAnchor && isCourseGuideOpening(event)) {
      courseGuideSpeechAnchor = {
        raceIndex,
        sourceSec: item.sourceTSec,
        startedSec: item.startSec,
      };
    }
  }
  // A bounded capture deliberately carries no audio that ended before its first frame. Reconstruct
  // only that historical structural state from authored programme seconds; measured in-window
  // starts above always win. Without this, seeking into the final course overview falsely restarted
  // and held the Start→M1 fallback arrow.
  const historicalStarts = courseGuideStartsBeforeWindow(race?.events, windowStartSec);
  for (const [sourceSec, startedSec] of historicalStarts) {
    if (!courseGuideSpeechStarts.has(sourceSec)) courseGuideSpeechStarts.set(sourceSec, startedSec);
  }
  if (!courseGuideSpeechAnchor) {
    const opening = (race?.events || []).find((event) => (
      isCourseGuideOpening(event) && courseGuideSpeechStarts.has(Number(event.tSec))
    ));
    if (opening) {
      courseGuideSpeechAnchor = {
        raceIndex,
        sourceSec: Number(opening.tSec),
        startedSec: courseGuideSpeechStarts.get(Number(opening.tSec)),
      };
    }
  }
}

function recordedBoatIntroDevice(race, cursorSec) {
  const schedule = recordedCommentarySchedule(race);
  if (!recordedPictureProgrammeActive(race, RECORD_LAYOUT || !!hybridSpec)) return null;
  return activeRosterDevice(schedule, cursorSec);
}

function recordedBoatIntroCameraDevice(race, cursorSec) {
  const schedule = recordedCommentarySchedule(race);
  if (!recordedPictureProgrammeActive(race, RECORD_LAYOUT || !!hybridSpec)) return null;
  return rosterCameraDevice(schedule, cursorSec);
}

function recordedCaptionHistory(race, cursorSec) {
  if (!CAPTURE && !hybridSpec) return null;
  if (!recordedCaptionsEnabled) return [];
  if (hybridSpec && replayWordCaptions.length && recordedCaptionLanguage===null) {
    let lo=0, hi=replayWordCaptions.length;
    while (lo<hi) {
      const mid=Math.floor((lo+hi)/2);
      if (replayWordCaptions[mid][0]<=cursorSec) lo=mid+1;
      else hi=mid;
    }
    const cue=replayWordCaptions[lo-1];
    if (!cue || cursorSec>=cue[1]) return [];
    return [{event:{commentaryRole:cue[4] || 'lead'}, lane:'replay-caption', key:'word-group-'+cue[2],
      startedCursorSec:cue[0], captionText:cue[3], current:true}];
  }
  const schedule=recordedCaptionSchedule(race);
  const rows=recordedCaptionRowsAt(schedule,recordedCaptionLanguage,cursorSec,CAPTION_POST_SPEECH_DELAY_S);
  return rows.map(({item, text}, index) => ({
      event: item.event,
      lane: `recorded-${item.sourceTSec}-${item.seq || 0}`,
      key: `recorded|${item.sourceTSec}|${item.seq || 0}|${item.startSec}`,
      startedCursorSec: item.startSec,
      captionText: text,
      current: cursorSec <= Number(item.endSec) + 0.2 || index === 0,
    }));
}

function clearBrowserSpeechFallback(lane = null) {
  if (lane != null && browserSpeechWatchLane !== lane && fallbackCaption?.lane !== lane) return;
  if (browserSpeechStartTimer) clearTimeout(browserSpeechStartTimer);
  if (browserSpeechHoldTimer) clearTimeout(browserSpeechHoldTimer);
  browserSpeechStartTimer = null;
  browserSpeechHoldTimer = null;
  if (lane == null || browserSpeechWatchLane === lane) browserSpeechWatchLane = null;
  if (lane == null || fallbackCaption?.lane === lane) fallbackCaption = null;
}

function showBrowserSpeechFallback(event, lane) {
  if (lane !== audioLaneId || audioLaneKind !== 'browser' || programmeSpeechAudible) return;
  if (browserSpeechStartTimer) clearTimeout(browserSpeechStartTimer);
  browserSpeechStartTimer = null;
  fallbackCaption = { event, lane };
  rememberSpokenCaption(event, lane);
  if (browserSpeechHoldTimer) clearTimeout(browserSpeechHoldTimer);
  const holdMs = Math.round(estimatedSpeechSeconds(event) * 1000);
  browserSpeechHoldTimer = setTimeout(() => {
    if (lane !== audioLaneId || audioLaneKind !== 'browser' || programmeSpeechAudible) return;
    // Detach this failed utterance before cancelling the global Web Speech queue. Its synthetic
    // `error` callback must not reopen the caption or release a newer lane after the hold expires.
    const stuck = browserUtterance;
    if (stuck) stuck.onstart = stuck.onend = stuck.onerror = null;
    browserUtterance = null;
    try { speechSynthesis.cancel(); } catch (_) { /* unavailable engine */ }
    releaseAudioLane(lane, 'browser');
  }, holdMs);
}

function armBrowserSpeechFallback(event, lane) {
  clearBrowserSpeechFallback();
  browserSpeechWatchLane = lane;
  browserSpeechStartTimer = setTimeout(() => {
    if (lane !== audioLaneId || audioLaneKind !== 'browser' || programmeSpeechAudible) return;
    // A trusted renderer has already been launched under Chromium's autoplay policy. Resume once
    // more in case a restored speech service is paused; the caption below remains the guaranteed
    // output if the engine still refuses to start without a gesture.
    if (TRUSTED_AUTOPLAY_AUDIO) {
      try { speechSynthesis.resume(); } catch (_) { /* Chrome recovery hint */ }
    }
    showBrowserSpeechFallback(event, lane);
  }, BROWSER_SPEECH_START_GRACE_MS);
}
function clipDone(id, audio) {
  if (id !== audioLaneId || audioLaneKind !== 'clip' || curAudio !== audio) return;
  curAudio = null;
  releaseAudioLane(id, 'clip');
}

// The countdown is a race-office signal, not a reason to cut a commentator off.  A real audio clip
// can be mixed quietly under an editorial voice, so it keeps the on-water clock without interrupting
// analysis.  Web Speech has one global, non-mixing queue; its fallback is deliberately scheduled at
// the next sentence boundary instead of cancelling the commentator just to say a late number.
const COUNTDOWN_BED_VOLUME = 0.42;
function playCountdownBed(clip, event) {
  const id = ++countdownAudioId;
  if (countdownAudio) {
    try { countdownAudio.pause(); } catch (_) { /* superseded signal */ }
    countdownAudio = null;
  }
  const a = new Audio(new URL(clip, audioBase).href);
  a.volume = COUNTDOWN_BED_VOLUME;
  // These are measured source takes. Do not add an independent player acceleration.
  a.playbackRate = 1;
  a.preservesPitch = true;
  countdownAudio = a;
  a.onended = a.onerror = () => {
    if (id === countdownAudioId && countdownAudio === a) countdownAudio = null;
  };
  a.play().catch(() => {
    if (id === countdownAudioId && countdownAudio === a) countdownAudio = null;
  });
  return true;
}
function hasCountdownBed(event) {
  const raw = lineFor(event);
  return !!(event && event.type === 'countdown' && raw && audioIndex[lang] && audioIndex[lang][raw]);
}

// FILL AN UNCOVERED LINE WITH THE BROWSER VOICE — on a LIVE feed, or for a mandatory structural
// line in an interactive replay.
//
// The silence-on-miss rule below is correct for the recorded MP4 and wrong for live, and the reason
// is the clip index's key: it is the line's EXACT rendered text, numbers and all ("Blue now 28 metres
// clear on the last boat" — 496 of the 625 English keys carry a digit). For a recording, `synth.py`
// covered every line of that exact run by construction, so a miss genuinely meant "someone added a
// line, go and synthesize it". Live, the distances are recomputed from race geometry every frame:
// the boat that was 28 metres clear is 27 metres clear a moment later, the text is new, and it can
// NEVER have been pre-covered. The same goes for a fleet the clips were not rendered for — the
// existing English set speaks of "Blue Socks" and "Red Hats".
//
// So on a live feed a miss is the normal case, not a defect, and the trade inverts exactly as it
// already does for `countdown`: an unpinned browser voice is a worse picture of the commentary team
// than the neural clips, and silence through the racing is a worse broadcast than either. The
// recorded MP4 path stays strict, while an interactive replay may recover only the structural lines
// without which its race introduction would disappear.
//
// `?fillgaps=0` forces the silence back on a live feed and `?fillgaps=1` forces filling anywhere.
// A feed may also declare that it has deliberately pinned a neural commentary cast.  That cast must
// never change halfway through a race just because a newly generated line has not reached the index
// yet. In that mode a missing clip is a visible-to-operator coverage gap; neither a URL override
// nor the trusted live launcher may replace the declared production cast.
let neuralTtsOnly = false;
function productionCastLocked() {
  const meta = director && director.race && director.race.meta;
  return !!meta && (meta.productionCast != null || meta.speechSynthesis?.provider === 'elevenlabs');
}
function requiresStructuralSpeech(event) {
  return !!(event && (event.courseGuide || event.type === 'race_open' || event.type === 'boat_intro'));
}
function fillGapsAllowed(event = null) {
  if (CAPTURE || productionCastLocked()) return false;
  if (QP.has('fillgaps')) return _truthy(QP.get('fillgaps'));
  // A replay has a finite, pre-synthesizable script. Ordinary colour must never change cast to the
  // operating-system voice because one cache entry is late or missing; expose and synthesize that
  // gap instead. The race identity, course explanation and boat-by-boat line-up are different: they
  // are mandatory programme structure. Losing one makes its card flash for a frame and leaves the
  // viewer unable to identify the picture, so an interactive replay speaks that bounded subset with
  // the browser voice if its neural asset is absent. Deterministic capture remains neural-only.
  // Live speech is open-ended and cannot pre-cover dynamic names, distances and wind, so the trusted
  // renderer may retain the browser recovery lane only without a declared production cast.
  // An unpinned live renderer can recover from cloud-quota failure. Neural clips
  // remain preferred, but every live commentary class may use the installed browser voice on a
  // cache miss. The trust flag is paired with Chromium's autoplay permission by the dedicated
  // launcher; ordinary viewers retain the gesture boundary and recorded output stays neural-only.
  if (TRUSTED_AUTOPLAY_AUDIO && FEED_KIND === 'live') return true;
  if (FEED_KIND !== 'live') return requiresStructuralSpeech(event);
  const meta = director && director.race && director.race.meta;
  return !neuralTtsOnly || !!(meta && meta.neuralTtsFallback);
}
function speakEvent(e) {
  if (hybridSpec) return false;
  // The scheduler is the normal guard; this one is the hard safety boundary.  Nothing — not a
  // priority cue, an old callback or a second render loop — may create a second simultaneous voice.
  if (muted || !e) return false;
  const voice = e.commentaryRole || (e.voice === 'm' ? 'lead' : e.voice === 'r' ? 'rules' : 'tactical');
  const raw = lineFor(e);
  if (!raw.trim()) return;                   // empty split part in this language — say nothing (never leak another language's voice)
  if (e.type === 'countdown' && !claimCountdown(e)) return true;
  const haveClips = audioIndex[lang] && Object.keys(audioIndex[lang]).length > 0;
  const clip = haveClips && audioIndex[lang][raw];
  if (e.type === 'countdown' && clip) return playCountdownBed(clip, e);
  if (ttsSpeaking || audioLaneKind) return false;
  if (clip) {                                // high-quality pre-rendered neural clip (already gendered)
    const lane = claimAudioLane('clip', LINE_GAP_MS);
    if (lane == null) return false;
    lastAudioBackend = 'neural';
    const a = neuralClips.take(new URL(clip, audioBase).href);
    curAudio = a;
    a.onended = a.onerror = () => clipDone(lane, a);
    a.onplaying = () => {
      if (lane === audioLaneId && curAudio === a && audioLaneKind === 'clip') {
        beginProgrammeSpeech();
        reportCommentaryStarted(e, 'neural');
        noteCourseGuideSpeechStarted(e);
        showSpokenCaption(e, lane);
      }
    };
    a.play().catch(() => {
      if (lane !== audioLaneId || curAudio !== a || audioLaneKind !== 'clip') return;
      a.onended = a.onerror = null;
      curAudio = null;
      if (!fillGapsAllowed(e)) {
        releaseAudioLane(lane, 'clip');
        return;
      }
      lastAudioBackend = 'browser';
      if (handoffAudioLane(lane, 'browser')) speakRaw(raw, voice, lane, e);
    });
    return true;
  }
  if (!raw) { return; }                       // an empty split slot (a language that needed fewer parts)
  // A countdown normally speaks even if a recorded programme has a cache miss: it is a signal, not
  // colour.  A neural-only programme is the exception: the pinned cast is more important than
  // substituting a system voice for "three".  Everywhere else a live feed may choose the browser
  // fallback while a recording stays silent and exposes the missing synthesis work.
  if (haveClips && e.type === 'countdown' && fillGapsAllowed(e)) return speakRaw(raw, voice, null, e);
  if (haveClips) {
    // Reported either way, once per line: on a recording it is the gap to go and synthesize, and on
    // a live feed it is the coverage measurement — which lines the browser voice is carrying, and so
    // what `synth.py` should be given next.
    if (!_warnedNoVoice[lang + ':' + raw]) {
      _warnedNoVoice[lang + ':' + raw] = true;
      console.warn(`[tts] no neural clip for this ${lang} line — ` + (fillGapsAllowed(e)
        ? 'filling it with the browser voice (live feed; run live/tts/synth.py to cover it properly)'
        : 'staying silent to preserve the pinned commentary team (run live/tts/synth.py to cover it)')
        + `: ${raw}`);
    }
    if (!fillGapsAllowed(e)) {
      refreshAudioIndex();                 // a live cache may have finished this exact line moments ago
      return false;
    }
  }
  // Reached two ways: this language has no neural clips at all (the zero-setup fallback), or the
  // current live policy explicitly allows a browser fallback for an uncovered line.
  return speakRaw(raw, voice, null, e);
}
function speakRaw(raw, role, lane = null, event = null) {
  // Enforce this at the consumer too: an entirely empty neural index previously
  // bypassed fillGapsAllowed and silently selected an operating-system voice.
  if (CAPTURE || productionCastLocked()) {
    if (lane != null) releaseAudioLane(lane, 'browser');
    return false;
  }
  if (!window.speechSynthesis) {
    if (lane != null) releaseAudioLane(lane, 'browser');
    return false;
  }
  const id = lane == null ? claimAudioLane('browser', LINE_GAP_MS) : lane;
  if (id == null || !handoffAudioLane(id, 'browser')) return false;
  lastAudioBackend = 'browser';
  let spoken = raw.replace(/—/g, ', ');
  if (lang === 'en') spoken = spoken.replace(/\bUSA\b/g, 'United States');  // read the nation
  const u = new SpeechSynthesisUtterance(spoken);
  const captionEvent = event || { text: raw, commentaryRole: role };
  u.lang = ui().tts;
  const v = voiceFor(lang, role);
  if (v) u.voice = v;                        // matched voice; else let u.lang drive the engine
  else if (!_warnedNoVoice[lang]) {          // no in-language voice on this device
    _warnedNoVoice[lang] = true;
    console.warn(`[tts] no "${u.lang}" voice installed and no neural clip — run live/tts/synth.py ` +
                 `for high-quality ${lang} audio; falling back to the browser default voice.`);
  }
  // Browser recovery must not invent a higher/lower character for a commentary role.
  const requestedRate = Number(event && event.speechRate);
  u.rate = event && event.type === 'countdown'
    ? 1
    : (Number.isFinite(requestedRate)
      ? Math.max(0.95, Math.min(1.10, requestedRate))
      : 1);
  u.pitch = 1;
  u.onstart = () => {
    if (id !== audioLaneId || audioLaneKind !== 'browser') return;
    clearBrowserSpeechFallback(id);
    beginProgrammeSpeech();
    reportCommentaryStarted(event, 'browser');
    noteCourseGuideSpeechStarted(event);
    showSpokenCaption(event, id);
  };
  u.onend = () => {
    if (browserUtterance === u) browserUtterance = null;
    releaseAudioLane(id, 'browser');
  };
  u.onerror = () => {
    if (id !== audioLaneId || audioLaneKind !== 'browser') return;
    if (programmeSpeechAudible) {
      if (browserUtterance === u) browserUtterance = null;
      releaseAudioLane(id, 'browser');
    } else {
      showBrowserSpeechFallback(captionEvent, id);
    }
  };
  // One voice at a time is enforced by the scheduler (it only starts a line when the speaker is free)
  // plus smooth live pacing (no backlog to stack). Do NOT cancel() right before speak() — a Chrome bug
  // swallows the utterance, giving silence.
  try { speechSynthesis.resume(); } catch (_) { /* Chrome keep-alive */ }
  browserUtterance = u;
  speechSynthesis.speak(u);
  armBrowserSpeechFallback(captionEvent, id);
  return true;
}
function stopVoice() {
  invalidateAudioLane();
  curUnit = null;
  pendingPriorityUnit = null;
  handoverNarrationLock = false;
  handoverIntroInProgress = null;
  suspendedUnit = null;
  suspendedPartIdx = 0;
  activeBoatIntroUnit = null;
  activeBoatIntroDevice = null;
  if (curAudio) {
    curAudio.onended = curAudio.onerror = null;              // its late callback belongs to the old race
    try { curAudio.pause(); } catch (_) { /* */ }
    curAudio = null;
  }
  if (countdownAudio) {
    countdownAudio.onended = countdownAudio.onerror = null;
    try { countdownAudio.pause(); } catch (_) { /* already stopped */ }
    countdownAudio = null;
  }
  if (window.speechSynthesis) speechSynthesis.cancel();
}

// A race hand-over changes the picture and event queue, but it is never permission to cut a human
// sentence or a neural clip in half.  Drop only unsaid parts from the outgoing race and let the one
// line already on air release its own lane naturally; the incoming race's opening then waits for it.
function finishCurrentVoiceBeforeRaceChange() {
  curUnit = null;
  curPartIdx = 0;
  pendingPriorityUnit = null;
  suspendedUnit = null;
  suspendedPartIdx = 0;
  activeBoatIntroUnit = null;
  activeBoatIntroDevice = null;
  if (!ttsSpeaking) stopVoice();
}

// OBS keeps one Chromium process but can suspend a browser source's MEDIA players while another
// scene is on programme.  A suspended neural <audio> then remains paused without `ended`, and Web
// Speech can remain `pending` forever; both leave `ttsSpeaking` claimed and silence every later
// commentator after the production cuts back.  Recover the current clip where possible.  A browser
// utterance that stays pending after repeated resume attempts is already inaudible, so retire only
// that lane and let the scheduler choose the freshest current line.
const BROWSER_SPEECH_STALL_MAX_MS = 8_000;
function recoverProgrammeAudio() {
  if (hybridSpec) return;
  if (CAPTURE || muted || !(voiceUnlocked || TRUSTED_AUTOPLAY_AUDIO)) return;
  if (audioLaneKind === 'clip' && curAudio) {
    const id = audioLaneId, audio = curAudio;
    if (audio.ended) {
      clipDone(id, audio);
    } else if (audio.paused) {
      audio.play().catch(() => {
        if (id === audioLaneId && audioLaneKind === 'clip' && curAudio === audio) clipDone(id, audio);
      });
    }
    return;
  }
  if (audioLaneKind !== 'browser' || !window.speechSynthesis) return;
  if (speechSynthesis.speaking) {
    browserSpeechStalledAt = null;
    try { speechSynthesis.resume(); } catch (_) { /* 15 s-cutoff and OBS reactivation keep-alive */ }
    return;
  }
  if (!speechSynthesis.pending) {
    releaseAudioLane(audioLaneId, 'browser');                // onend never arrived — free this turn
    return;
  }
  try { speechSynthesis.resume(); } catch (_) { /* retry until the bounded stall expires */ }
  const now = performance.now();
  if (browserSpeechStalledAt == null) browserSpeechStalledAt = now;
  if (now - browserSpeechStalledAt < BROWSER_SPEECH_STALL_MAX_MS) return;
  const id = audioLaneId;
  if (browserUtterance) browserUtterance.onstart = browserUtterance.onend = browserUtterance.onerror = null;
  browserUtterance = null;
  try { speechSynthesis.cancel(); } catch (_) { /* unavailable engine */ }
  releaseAudioLane(id, 'browser');
}
setInterval(recoverProgrammeAudio, 2000);

// Spoken UNITS for the on-screen race: a unit is a single event, or the GROUP of short sub-events a
// long comment was split into (same `grp`). A group is spoken as one contiguous block (its parts in
// `seq` order, a breath between), never sliced apart by another line — mirrors demo/record/build_audio.
let speakUnits = [];
let curUnit = null, curPartIdx = 0;          // the split-comment group currently being read out
let pendingProgrammeReturnEvent = null;
let programmeReturnRotation = 0;
// A committee signal is urgent, but it must not cut a commentator off in the middle of a sentence.
// Hold the priority unit until the current utterance ends, then resume any remaining sentence-parts.
// Browser speech synthesis cannot reliably resume inside a cancelled utterance, so never cancel it.
let pendingPriorityUnit = null;
// The identifying opening of an incoming race is a broadcast gate: it must have the next free
// microphone, ahead of ordinary commentary and later priority observations from the new feed.
// This is deliberately a unit reference, not a timer; the card can remain readable for as long as
// the actual spoken introduction needs, regardless of language or race title length.
let requiredHandoverIntroUnit = null;
// The opening can arrive in the delta immediately after the static live header. Remember which
// structural line has been armed so a later delta neither loses it nor queues it twice.
let raceOpeningSourceSec = null;
// The first line of an authored course walk is a structural part of the introduction, not ordinary
// colour.  A live cursor can already be several seconds into the race when the hand-over card has
// finished, so the normal freshest-line policy would otherwise skip that opening sentence.
let requiredCourseGuideUnit = null;
// A race hand-over has an explicit editorial gate.  The incoming picture may not replace the
// outgoing race merely because a new feed header arrived: the race card and its identifying line
// must begin first.  If audio is unavailable, the readable card itself releases the gate after a
// short minimum hold, so an accessibility/audio failure cannot freeze the programme forever.
let handoverPresentationReady = true;
// A race card is timed from when this renderer puts the race on air. `race_open.tSec` is a source
// timeline point and may already be old when coverage switches during the final pre-start minute.
let raceCardPresentation = null;

function racePresentationClockSec(d) {
  return FEED_KIND === 'live' && !CAPTURE ? performance.now() / 1000 : d.cursorSec;
}

function racePresentationState(d) {
  if (suppressRacePresentation(d.race.meta) || (reviewExcerpt && d.index === 0)) {
    return racePresentationAt(
      d.cursorSec, d.index, null, null, racePresentationClockSec(d),
    );
  }
  const ups = d.race.eventsUpTo(d.cursorSec);
  let opening = null;
  for (let index = ups.length - 1; index >= 0; index--) {
    if (ups[index].type === 'race_open' && ups[index].cardTitle) {
      opening = ups[index];
      break;
    }
  }
  return racePresentationAt(d.cursorSec, d.index, opening, raceCardPresentation,
                            racePresentationClockSec(d));
}
// Keep the editorial microphone on one hand-over story at a time.  Without this lock, an incoming
// race's time-zero colour line can interleave with the previous winner's wrap-up while the card is
// still being read, making every other sentence sound as if it belongs to a different race.
let handoverNarrationLock = false;
let handoverIntroInProgress = null;
let suspendedUnit = null, suspendedPartIdx = 0;
function buildSpeakUnits(events, race = {}) {
  const groups = new Map();
  const units = [];
  for (const e of [...events].sort((a, b) => (a.tSec - b.tSec) || ((a.seq || 0) - (b.seq || 0)))) {
    // A hand-over is structural live information, not optional colour.  If it loses the scheduler
    // to a routine tactical line, viewers see the next-race card without hearing which race they
    // have joined.  Treat it like the other broadcast anchors, but still let any current sentence
    // finish before it speaks (the priority queue below never cuts a voice off mid-utterance).
    const prio = e.courseGuide || e.type === 'race_open' || e.type === 'start' ||
      e.type === 'winner' || e.type === 'countdown' || e.type === 'penalty' ||
      e.type === 'coverage';
    if (e.grp == null) { units.push({ tSec: countdownSpeechTime(e, race.meta, race.gunSec), parts: [e], prio }); continue; }
    let g = groups.get(e.grp);
    if (!g) { g = { tSec: e.tSec, parts: [], prio: false }; groups.set(e.grp, g); units.push(g); }
    g.parts.push(e);                         // sorted above -> appended in seq order
    g.prio = g.prio || prio;
  }
  // A unit with nothing to SAY (a camera-only tour beat, a focus-only directive) must not enter
  // the speech queue: it would claim the scheduler's turn and then produce silence, and the line
  // that was actually due behind it would be dropped as stale.
  return units.filter((u) => u.parts.some((e) => (e.text && String(e.text).trim()) || e.i18n))
    .sort((a, b) => a.tSec - b.tSec);
}

function handoverOpeningEvent(unit) {
  return unit && unit.parts
    && unit.parts.find((event) => event.type === 'race_open' && event.cardTitle);
}

function armHandoverOpening(d) {
  const opening = speakUnits.find((unit) => handoverOpeningEvent(unit));
  const event = handoverOpeningEvent(opening);
  if (!event || raceOpeningSourceSec === event.tSec) return opening || null;
  raceOpeningSourceSec = event.tSec;
  requiredHandoverIntroUnit = opening;
  pendingPriorityUnit = opening;
  handoverNarrationLock = true;
  // The card began at the actual switch. Adopt the authoritative event title when its live delta
  // arrives, but never restart the card clock and thereby cover more of the start sequence.
  if (raceCardPresentation && raceCardPresentation.raceIndex === d.index) {
    raceCardPresentation = {
      ...raceCardPresentation,
      sourceSec: event.tSec,
      cardTitle: event.cardTitle,
    };
  }
  return opening;
}
function unitHasCourseGuide(unit) {
  return !!(unit && unit.parts && unit.parts.some((event) => event.courseGuide));
}

function boatIntroEvent(unit) {
  return unit && unit.parts && unit.parts.find((event) => event.type === 'boat_intro');
}

function unitHasBoatIntro(unit) {
  return !!boatIntroEvent(unit);
}

// This is the same conservative speech-duration model used by the scoring engine's framing
// contract.  A guided-course chapter travels while its sentence is being spoken, then holds at its
// named feature until the next sentence begins; it must never use an arbitrary editorial interval.
function estimatedSpeechSeconds(event) {
  const words = String(event && event.text || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2.5, words / 2.7 + 0.8);
}

function courseGuideSpeechEnd(event, events) {
  if (event.grp == null) return event.tSec + estimatedSpeechSeconds(event);
  const parts = events.filter((candidate) => candidate.grp === event.grp)
    .sort((a, b) => (a.seq || 0) - (b.seq || 0));
  const gap = Math.max(0, parts.length - 1) * (LINE_GAP_MS / 1000);
  // Every part of a split utterance has its own event timestamp, but its audible duration begins
  // at the FIRST part.  Starting at the last part held the camera too long for one kind of group
  // and too briefly for another, depending on which part happened to be inspected.
  return parts[0].tSec + parts.reduce((sum, part) => sum + estimatedSpeechSeconds(part), 0) + gap;
}

function startUnit(u) {                       // begin a unit: speak its first part, hold the rest as a group
  if (u === requiredHandoverIntroUnit) {
    requiredHandoverIntroUnit = null;
    handoverPresentationReady = true;
    handoverIntroInProgress = u;
  }
  if (u === requiredCourseGuideUnit) requiredCourseGuideUnit = null;
  const intro = boatIntroEvent(u);
  if (intro) {
    activeBoatIntroUnit = u;
    activeBoatIntroDevice = intro.deviceId || null;
  }
  curUnit = u;
  curPartIdx = 0;
  speakEvent(u.parts[curPartIdx++]);
}

// The three brief race-office tones live in `start_signal_audio.js`. Its WebAudio graph is created
// only by `unlockVoice`; commentary continues to use neural clips or browser speech on their own
// permission paths.

function fitFrame() {
  // Deterministic recording screenshots use an exact 16:9 viewport. Anchor the fixed broadcast
  // canvas at its top-left corner so browser screenshot dimensions map to the full 1920x1080
  // composition. Center-origin scaling can otherwise translate part of the frame outside a smaller
  // capture viewport, producing the cropped/off-centre recordings seen at 1280x720.
  if (RECORD_LAYOUT) {
    const frame = $('frame');
    const stage = $('stage');
    const controls = $('controls');
    const cameraControl = $('camctl');
    const scale = Math.min(stage.clientWidth / 1920, stage.clientHeight / 1080);
    if (controls) controls.style.display = 'none';
    if (cameraControl) cameraControl.style.display = 'none';
    stage.style.display = 'block';
    frame.style.position = 'absolute';
    frame.style.inset = '0 auto auto 0';
    frame.style.transformOrigin = 'top left';
    frame.style.transform = `scale(${scale})`;
    return;
  }
  const ctl = $('controls');
  const reserve = (ctl && ctl.style.display !== 'none') ? (hybridSpec ? ctl.getBoundingClientRect().height : 64) : 0;   // no controls bar (live) → no dead strip
  const availW = $('stage').clientWidth, availH = Math.max(1, $('stage').clientHeight - reserve);
  const sw = availW / 1920, sh = availH / 1080;
  const frame = $('frame');
  // Default: FIT the fixed 16:9 frame inside the window (letterbox if the window isn't 16:9 — correct,
  // and pixel-perfect in OBS / fullscreen). ?fill=cover (or ?fill=1): FILL edge-to-edge instead, which
  // scales up to cover the window and crops the overflow (so the top clock / left sidebar may clip).
  // ?fill=window: fill the window with NOTHING cropped — see below.
  const fillParam = (QP.get('fill') || '').toLowerCase();
  if (document.documentElement.classList.contains('mobile-replay')) {
    // Keep the broadcast graphics in their design coordinates; the camera sees
    // the actual stage aspect. Cap the raster area at the mobile 16:9 budget.
    const stage = $('stage');
    const width = stage.clientWidth;
    const height = Math.max(1, stage.clientHeight - reserve);
    const aspect = width / height;
    const scale = width / 1920;
    Object.assign(frame.style, {position:'absolute', inset:'0 auto auto 0', width:'1920px',
      height:`${height / scale}px`, transformOrigin:'top left', transform:`scale(${scale})`});
    $('stage').style.display = 'block';
    if (scene) {
      const w = Math.floor(Math.sqrt(1920 * 1080 * aspect));
      const h = Math.floor(w / aspect);
      if (scene._rtSize?.w !== w || scene._rtSize?.h !== h) {
        scene.camera.zoom = Math.min(1, aspect / (4 / 3));
        scene.resize(w, h);
      }
    }
    return;
  }
  if (fillParam === 'window') {
    // FULL-SCREEN mode (the sim's --fullscreen): the picture spans the whole browser window with no
    // letterbox bars and nothing cropped. 1080 stays the composition's design height — every overlay
    // offset and font size in index.html is authored against it — while the frame's WIDTH follows the
    // window's aspect, so the 3D camera simply sees more or less water sideways instead of the picture
    // being padded out to 16:9. An exactly-16:9 window resolves back to 1920x1080.
    //
    // The frame must be ANCHORED at the window's top-left for this, exactly as the recorder above does
    // it, and NOT left as a centred grid item: at design widths wider than the viewport the #stage grid
    // track grows to the item instead of centring it, so the scaled frame ends up pushed down-right by
    // the overflow — black bands top and left, the picture clipped bottom and right.
    const scale = sh;                                    // design height 1080 → span the window's height
    // Width in DESIGN px that, once scaled, spans the window exactly. Clamped so a freak viewport
    // (a collapsed or very tall window) can't ask the renderer for an absurd canvas.
    const w = Math.round(Math.min(7680, Math.max(960, availW / scale)));
    $('stage').style.display = 'block';
    frame.style.position = 'absolute';
    frame.style.inset = '0 auto auto 0';
    frame.style.transformOrigin = 'top left';
    frame.style.width = `${w}px`;
    frame.style.transform = `scale(${scale})`;
    if (scene) scene.resize(w, 1080);
    return;
  }
  const cover = fillParam === 'cover' || fillParam === '1';
  const scale = cover ? Math.max(sw, sh) : Math.min(sw, sh);
  // ANCHOR the fixed composition at the window's top-left and centre it by hand. Left as a centred
  // grid item it is only centred while it FITS: on any window smaller than 1920x1080 CSS px the
  // #stage track grows to the 1920x1080 box instead of centring it, so the scaled frame sits at the
  // track's origin and ends up pushed down-right by half the overflow — black bands top and left,
  // picture clipped bottom and right, on a window that should simply have shown a clean letterbox.
  // (Measured in Chrome at 1474x900: frame at (223,125), 223 px off the right edge.) In cover mode
  // the same arithmetic gives the symmetric negative offsets that crop evenly, which is the intent.
  $('stage').style.display = 'block';
  frame.style.position = 'absolute';
  frame.style.transformOrigin = 'top left';
  frame.style.width = '1920px';
  frame.style.inset = `${Math.round((availH - 1080 * scale) / 2)}px auto auto `
                    + `${Math.round((availW - 1920 * scale) / 2)}px`;
  frame.style.transform = `scale(${scale})`;
}

function teamColor(race, teamId) {
  const t = race.teams.find((x) => x.teamId === teamId);
  return (t && t.boats[0] && t.boats[0].color) || '#1565c0';
}

// The leaderboard row identifies the boat by the jib fitted with its rig — never the team colour
// and never the stale neutral `boat.color` retained by an imported race allocation. A reserve hull
// may carry another boat's rig, so use the same rig profile that drives the rendered sail rather
// than the physical hull's paint profile.
function boatJibColor(race, boat) {
  const identity = boatPresentationIdentity(race?.meta, boat);
  return identity.rigSailProfile.jibColour
    || identity.physicalHullProfile.jibColour
    || (boat && boat.color)
    || '#888888';
}

function boatSailHtml(race, boat, className = 'num') {
  const identity = boatPresentationIdentity(race?.meta, boat);
  const qualifier = identity.displayQualifier
    ? `<small class="sail-note">${escapeHtml(identity.displayQualifier)}</small>` : '';
  return `<span class="${className}">${escapeHtml(identity.displaySailId)}${qualifier}</span>`;
}

//: Which identity graphic this EVENT puts beside a team — its own bib colour, or the nation
//: artwork. Event data (`presentation.teamMark`), never decided here; absent ⇒ the nation, as before.
const teamMarkOf = (race) => ((race && race.meta && race.meta.presentation) || {}).teamMark;

function flagFor(race, team) {
  if(visualTheme)return `<img class="flag" src="${proofFlagURL(presentedTeam(race,team),race?.meta,54,36)}" alt="${escapeHtml(team.name || '')}">`;
  return `<img class="flag" src="${teamMarkDataURL(team, teamMarkOf(race), 54, 36)}" alt="${team.name || ''}">`;
}

// The left leaderboard mirrors the flag physically painted on each mainsail, including approved
// event artwork and any special-entry nationality substitution. Other programme furniture keeps the
// event's general `teamMark` choice; this is specifically the on-water identification key requested
// for following the ordered fleet.
function leaderboardFlagFor(race, team, w = 30, h = 20) {
  const meta = (race && race.meta) || {};
  const src = visualTheme ? proofFlagURL(presentedTeam(race,team),meta,w,h) : sailIdentityMarkURL(team, meta.sailIdentityStreamers || meta.identityStreamers,
    meta.sailFlagByBib, w, h);
  return `<img class="flag mainsail-flag" src="${src}" alt="${team.name || ''}">`;
}

/**
 * The bottom row's subject boat: who is on screen, how fast, how far, and where in the order.
 *
 * The subject is whichever boat the Director is framing. When it is framing the fleet rather than a
 * boat, the block is hidden — a stale identity under a wide shot is worse than none.
 */
function renderBoatBar(d, state, dev) {
  const bar = $('boatBar');
  const st = state && state.standings;
  const bo = dev && st && (st.boats || []).find((b) => b.deviceId === dev);
  // Clear as well as hide. Leaving the markup behind keeps a stale identity one `display:none` away
  // from the picture, and any later rule that shows the row — a panel selection, a capture layout —
  // would put the previous boat's name and speed under a shot of a different boat.
  if (!bo) { bar.classList.remove('on'); bar.innerHTML = ''; return; }

  const team = presentedTeam(d.race, { teamId: bo.teamId, name: bo.teamName });
  const bs = state.boats && state.boats[dev];
  const started = !!(st && st.started);
  // NO bib chip. The bib is the number the crew WEARS: it identifies a team on the water to someone
  // who can see the boat, which is not the job this row does — the team name and the sail number
  // beside it already say who this is, and a third number in a coloured box only competes with them.
  // The chip stays where it is read against a visible crew (`bibChipHtml`, boat-cam) and in the
  // Race Officer's own tiles, where an operator video-matches a bib to a team before allocating.
  const parts = [
    `<span class="who">`
      + `<span>${escapeHtml(team.name || bo.teamName || '')}</span>`
      + boatSailHtml(d.race, bo, 'val') + '</span>',
  ];
  // Speed is m/s on the wire everywhere (`v3/ingest/reads.py`), converted once, here.
  const kn = bs && knotsText(bs.speed);
  if (kn) parts.push(`<span class="val">${kn}</span>`);
  // Distance and order are race facts — meaningless before the gun, so they appear with it.
  if (started && Number.isFinite(bo.toGoalM)) {
    parts.push(`<span class="val">${metresText(bo.toGoalM)}</span>`);
  }
  if (started && bo.place) {
    parts.push(`<span class="val">${escapeHtml(ordinal(bo.place, lang))}</span>`);
  }
  bar.innerHTML = `<span class="fields">${parts.join('')}</span>`;
  bar.classList.add('on');
}

// Persistent per-boat tiles keyed by deviceId, reordered best->worst each frame. We animate
// reordering with FLIP (measure positions before & after, invert, then transition to 0) so a tile
// that changes rank slides into place instead of jumping. Positions are local px (offsetTop, plus
// any live slide transform) — unaffected by the #frame scale, so the inverse translate matches 1:1.
// The slide only fires on the frame the order/heights actually change, so the easing runs uninterrupted.
const tileEls = new Map();
let prevTileOrder = [];                 // last rendered best->worst order, to detect rank changes

function releaseBoatTiles() {
  const host = $('boatTiles');
  for (const [dev, el] of tileEls) {
    const media = el.querySelector('.media');
    if (!media) continue;
    rememberBoatFrame(dev, media);
    media._pendingSrc = null;
    releaseWarmClip(media);
    releaseChildren(media);
  }
  if (host) {
    releaseChildren(host);
    host.replaceChildren();
  }
  tileEls.clear();
  prevTileOrder = [];
}

// A programme segment OWNS every decoder it creates.  Chromium does not reliably free a media
// player merely because its element was detached, and this show revisits the same races forever.
// Release all race-scoped surfaces at the authoritative director transition; otherwise each loop
// silently accumulates players until Chrome degrades or refuses new decoders.  The waiting music is
// intentionally not included — it belongs to the programme hold, not to a race segment.
function releaseProgrammeMediaForRaceChange() {
  releaseBoatTiles();

  const big = $('bigShot');
  if (big) {
    big._pendingSrc = null;
    releaseWarmClip(big);
    const media = big.querySelector('.bs-media');
    if (big._quad) {
      for (const cell of media?.children || []) rememberBoatFrame(cell.dataset.dev, cell.firstChild);
    } else {
      rememberBoatFrame(big._dev, media);
    }
    releaseChildren(media);
    media?.replaceChildren();
    big.classList.remove('show', 'quad', 'tour', 'full');
    big._quad = big._file = big._dev = big._onboard = big._tour = null;
    big._live = big._cached = false;
    updateBigShotLineCameraOverlay(null, big, null, false);
  }

  const raceCard = $('raceCard');
  if (raceCard) {
    releaseChildren(raceCard);
    for (const media of raceCard.querySelectorAll('.rc-media')) media.remove();
    raceCard._for = null;
  }

  const gallery = $('winnerGallery');
  if (gallery) {
    releaseWinnerGalleryMedia(gallery);
    gallery.classList.remove('show');
  }
}

// The tile's current vertical transform offset, in the element's own (unscaled) px — read mid-flight
// from the computed transform so an interrupted slide can re-aim from where it visually is.
function tileTranslateY(el) {
  const t = getComputedStyle(el).transform;
  if (!t || t === 'none') return 0;
  const m3 = t.match(/matrix3d\(([^)]+)\)/);
  if (m3) return parseFloat(m3[1].split(',')[13]) || 0;
  const m = t.match(/matrix\(([^)]+)\)/);
  if (m) return parseFloat(m[1].split(',')[5]) || 0;
  return 0;
}

// Preserve a true 16:9 onboard picture in every leaderboard tile. The panel is a fixed broadcast
// lane but the number of boats is event data, so size each card from the usable lane height rather
// than stretching a source video into a short, heavily cropped strip. Four boats receive the largest
// practical 16:9 cards; more boats shrink together and retain the same aspect ratio.
function fitBoatTilesToSidebar(bt, count) {
  const gapPx = 8;
  const preferredWidth = 300;
  const n = Math.max(1, Number(count) || 1);
  const availableW = Math.max(0, bt.clientWidth);
  const availableH = Math.max(0, bt.clientHeight - gapPx * (n - 1));
  if (!(availableW > 0) || !(availableH > 0)) return false;
  const preferredH = Math.min(preferredWidth, availableW) * 9 / 16;
  const h = Math.min(preferredH, availableH / n);
  const w = Math.min(availableW, h * 16 / 9);
  if (!(w > 0) || !(h > 0)) return false;
  const width = `${Math.round(w * 10) / 10}px`;
  const height = `${Math.round(h * 10) / 10}px`;
  const changed = bt.style.getPropertyValue('--boat-tile-width') !== width
    || bt.style.getPropertyValue('--boat-tile-height') !== height;
  bt.style.setProperty('--boat-tile-width', width);
  bt.style.setProperty('--boat-tile-height', height);
  return changed;
}

// Draw the live cockpit view into a tile's .media (a persistent <canvas>), from the boat's state at
// the shown moment. Keeps the tile's HTML nameplate (flag/number/team) — this replaces only the
// dull clip pixels with the boat's own action.
function renderCockpitTile(mediaEl, d, st, bo, order, col) {
  let cv = mediaEl._cv;
  if (!cv || mediaEl.firstChild !== cv) {
    cv = document.createElement('canvas'); cv.className = 'cockpit';
    cv.style.width = '100%'; cv.style.height = '100%'; cv.style.display = 'block';
    mediaEl.replaceChildren(cv);
    mediaEl.style.display = ''; mediaEl._cv = cv; mediaEl._file = null;
  }
  const rect = mediaEl.getBoundingClientRect();
  const wpx = Math.max(160, Math.round(rect.width)), hpx = Math.max(90, Math.round(rect.height || wpx * 0.5625));
  if (cv.width !== wpx || cv.height !== hpx) { cv.width = wpx; cv.height = hpx; }

  const ps = d.race.stateAt ? (d.race.stateAt(d.cursorSec).boats[bo.deviceId] || null) : null;
  const heelDeg = (ps && scene && scene.heelForState)
    ? scene.heelForState(bo.deviceId, ps.course, ps.speed, d.cursorSec, ps) : 0;
  // Use the identical apparent-wind/tack decision as the 3D hull.  This is not merely decorative:
  // the cockpit view must never show the crew hiking on the opposite rail from the rendered boat.
  const tackSign = (ps && scene && typeof scene._visualTackSign === 'function')
    ? scene._visualTackSign(bo.deviceId, ps.course, d.cursorSec) : 1;
  const leg = (bo.leg || '').toLowerCase();
  const pos = leg.includes('upwind') ? 'up' : (leg.includes('downwind') ? 'dn' : 're');
  // nearest rival by finish-distance gap (the on-water duel), from the standings order
  let rival = null;
  const idx = order.indexOf(bo);
  for (const j of [idx - 1, idx + 1]) {
    const r = order[j];
    if (!r || r.toGoalM == null || bo.toGoalM == null) continue;
    const gap = Math.abs(r.toGoalM - bo.toGoalM);
    const closeness = Math.max(0, 1 - gap / 55);
    if (closeness > (rival ? rival.closeness : 0)) {
      rival = { colour: teamColor(d.race, r.teamId), closeness, side: (j < idx ? -0.4 : 0.4) };
    }
  }
  drawCockpit(cv.getContext('2d'), wpx, hpx, {
    heelDeg, speedKn: ps ? (ps.speed || 0) * 1.94384 : 0, tackSign, colour: col,
    num: boatPresentationIdentity(d.race.meta, bo).rigSailId,
    pointOfSail: pos, t: d.cursorSec, rival,
    bib: nationFor(bo),
  });
}

// Hold a tile's clip on the presentation cursor. `m.tSec` is when the clip STARTS, so the frame the
// scene is showing sits `cursor − m.tSec` into it. Called every frame; does nothing while the clip is
// still loading, has ended, or is already on time.
function renderBoatTiles(d, st) {
  const bt = $('boatTiles');
  // Every presented camera has a reviewed source of its own. The permanently
  // hidden operator grid contributes no pixels to this programme edition.
  const hiddenReviewedGrid = d.race.meta?.filmCameraEdition &&
    document.documentElement.classList.contains('vr-v2-proof');
  if (hiddenReviewedGrid || !st || !st.boats || !st.boats.length) {
    if (tileEls.size) releaseBoatTiles();
    return;
  }
  const order = st.boats;                                  // already best->worst from the engine
  const tileGeometryChanged = fitBoatTilesToSidebar(bt, order.length);

  // FLIP "first": record where each existing tile is *visually right now*, in local px —
  // its layout offsetTop plus any in-flight slide transform. (offsetTop alone is layout-only and
  // unaffected by the #frame scale, so the inverse translate matches 1:1; adding the live transform
  // means a rank change landing mid-slide re-aims smoothly instead of snapping.)
  const firstTop = new Map();
  for (const [dev, el] of tileEls) firstTop.set(dev, el.offsetTop + tileTranslateY(el));

  // create/update content; tiles keyed by deviceId persist across frames
  let layoutChanged = tileGeometryChanged;  // did anything that moves tiles change this frame?
  const present = new Set();
  for (const [place, bo] of order.entries()) {
    present.add(bo.deviceId);
    let el = tileEls.get(bo.deviceId);
    if (!el) {
      el = document.createElement('div'); el.className = 'boatTile';
      el.innerHTML = '<div class="hd"></div><div class="media" style="display:none"></div>';
      tileEls.set(bo.deviceId, el); bt.appendChild(el);
    }
    const col = boatJibColor(d.race, bo);
    // The team ENTRY, not just its name: it carries the canonical nation/team identity used to
    // resolve the same event artwork as the mainsail. Falling back to the name preserves older feeds.
    const teamEntry = presentedTeam(d.race, { teamId: bo.teamId, name: bo.teamName });
    const flag = leaderboardFlagFor(d.race, teamEntry, 54, 36);
    const status = (bo.finishedAtSec != null)
      ? `<div class="d2f fin">🏁 ${ui().finished} ${fmtClock(bo.finishedAtSec)}</div>`
      : `<div class="d2f">${Math.round(bo.toGoalM)} ${ui().toFinish}</div>`;
    el.classList.toggle('finished', bo.finishedAtSec != null);
    el.style.setProperty('--jib-colour', col);
    el.querySelector('.hd').innerHTML =
      `<div class="boat-id"><span class="place" aria-label="Position ${place + 1}">${place + 1}</span>${flag}${boatSailHtml(d.race, bo)}</div>` +
      `<div class="info"><div class="team">${escapeHtml(teamEntry.name || bo.teamName || '')}</div>` +
      `<div class="leg">${legLabel(bo.leg)}</div>${status}</div>`;
    const mediaEl = el.querySelector('.media');
    // COCKPIT MODE: draw a live on-board cockpit view instead of the uploaded clip (the sim has no
    // real footage; this shows each boat's action — heeling horizon, boom, crew, spray, rival).
    const cockpit = COCKPIT_PARAM != null ? COCKPIT_PARAM
      : !!(d.race.meta && d.race.meta.onboardTiles);
    if (cockpit) {
      applyCameraDisplayRotation(mediaEl, null, null);     // synthetic canvas has no physical mount
      renderCockpitTile(mediaEl, d, st, bo, order, col);
      if (!mediaEl._wasCockpit) { layoutChanged = true; mediaEl._wasCockpit = true; }
      continue;
    }
    applyCameraDisplayRotation(mediaEl, d.race.meta, bo.deviceId);
    if (mountLiveCamera(mediaEl, d.race, bo.deviceId)) {
      if (mediaEl._layoutDirty) { layoutChanged = true; mediaEl._layoutDirty = false; }
      continue;
    }
    // latest picture/video for this boat (delayed clip), from the feed's per-boat media timeline.
    // Update the element only when the clip changes, so an <img>/<video> isn't rebuilt every frame.
    const m = d.race.mediaAt ? d.race.mediaAt(bo.deviceId, d.cursorSec) : null;
    // Persisted last-frame rows are useful on explicitly labelled camera-monitoring surfaces, but
    // they are not live video and must never return to the race sidebar as if they were current.
    const file = m && !m.lastFrame ? m.file : null;
    const fileIdentity = mediaFileIdentity(file, mediaBase);
    if (mediaEl._layoutDirty) { layoutChanged = true; mediaEl._layoutDirty = false; }
    if (fileIdentity !== mediaEl._file) {
      mediaEl._file = fileIdentity;
      mediaEl._frozeAt = null;                  // fresh clip → clear any freeze state
      if (!file) {                              // no clip for this boat → collapse the slot
        mediaEl._pendingSrc = null;
        releaseWarmClip(mediaEl);
        rememberBoatFrame(bo.deviceId, mediaEl);
        releaseChildren(mediaEl);
        mediaEl.replaceChildren();
        delete mediaEl.dataset.cameraStill;
        mediaEl.style.display = 'none';
        layoutChanged = true;
      } else {
        // DOUBLE-BUFFER: decode the incoming clip OFF-SCREEN and swap only once its first frame is
        // ready — the previous (frozen) picture holds meanwhile, so a clip change never flashes
        // empty. No `loop`: a finished clip may bridge a short upload gap on its last decoded frame;
        // if nothing newer arrives within MEDIA_FREEZE_MAX_MS the sidebar collapses the media slot.
        const src = new URL(file, mediaBase).href;
        mediaEl._pendingSrc = src;
        const insert = (node) => {
          if (mediaEl._pendingSrc !== src) { releasePlayer(node); return; }  // superseded — free it
          mediaEl._pendingSrc = null;
          rememberBoatFrame(bo.deviceId, mediaEl);
          releaseChildren(mediaEl);             // hand the outgoing clip's decoder back
          mediaEl.replaceChildren(node);
          markLiveCameraFrame(mediaEl, bo.deviceId);
          syncServerLastFrameBadge(mediaEl, m);
          rememberBoatFrame(bo.deviceId, mediaEl);
          mediaEl.style.display = '';
          mediaEl._layoutDirty = true;       // tile may grow → animate the shift next frame
          if (node.tagName === 'VIDEO') node.play().catch(() => {});
        };
        const abandon = (node) => {
          releasePlayer(node);
          if (mediaEl._pendingSrc === src) mediaEl._pendingSrc = null;
        };
        if (m.video) {
          const v = document.createElement('video');
          v.muted = true; v.playsInline = true; v.preload = 'auto';
          registerCaptureMedia(v);
          v.onended = () => {
            rememberBoatFrame(bo.deviceId, mediaEl);
            mediaEl._frozeAt = performance.now();
          };
          v.onerror = () => abandon(v);         // missing file → keep the previous picture
          markClip(v, m);                       // the offset rides on the element (see clip_sync.js)
          v.src = src;
          v.addEventListener('loadeddata', () => insert(v), { once: true });
        } else {
          const img = new Image();
          img.onload = () => insert(img);
          img.onerror = () => abandon(img);
          markClip(img, m);
          img.src = src;
        }
      }
    } else if (mediaEl._frozeAt != null && performance.now() - mediaEl._frozeAt > MEDIA_FREEZE_MAX_MS) {
      mediaEl._frozeAt = null;                  // frozen past the cap → empty until a newer clip lands
      releaseWarmClip(mediaEl);
      rememberBoatFrame(bo.deviceId, mediaEl);
      releaseChildren(mediaEl);
      mediaEl.replaceChildren();
      delete mediaEl.dataset.cameraStill;
      mediaEl.style.display = 'none';
      layoutChanged = true;
    }
    // SEEK THE CLIP TO THE CURSOR. `mediaAt` picks the clip COVERING the cursor, but playing it from
    // its own start puts the frame up to a clip-length away from the instant the 3D boat is showing —
    // synchronised to the clip, not to the moment. Nudge it onto the cursor the same way boatcam.html
    // nudges HLS against PROGRAM-DATE-TIME: big drift seeks, small drift eases, so a steady clip is
    // never made to hitch. A picture that has run AHEAD of the cursor waits rather than rewinding.
    // AFTER the swap block, and by the element's own offset: called before it, this drove whatever
    // was still on screen by the incoming clip's position.
    seekClipToCursor(mediaEl, d.cursorSec, CAPTURE, hybridClock);
    // …and fetch the NEXT clip while this one is still playing. Without it the tile paid the whole
    // fetch at every clip boundary, which on a venue link is a visible stall every couple of
    // seconds — and the boat-cam card is anchored to the wall clock on purpose, so each resume read
    // as the picture jumping. The standalone page has had this; its tiles had not.
    if (m) warmNextClip(mediaEl, (t) => d.race.mediaAt(bo.deviceId, t), m, mediaEl.firstChild,
                        (file) => new URL(file, mediaBase).href);
  }
  for (const [dev, el] of tileEls) {                       // drop tiles no longer in the race
    if (!present.has(dev)) {
      const media = el.querySelector('.media');
      if (media) {
        media._pendingSrc = null;                           // late loadeddata must retire itself
        releaseWarmClip(media);                             // its warm decoder goes with it
        releaseChildren(media);                            // and so does its on-screen decoder
      }
      el.remove(); tileEls.delete(dev);
    }
  }
  const newOrder = order.map((bo) => bo.deviceId);
  const previousRank = new Map(prevTileOrder.map((dev, index) => [dev, index]));
  const nextRank = new Map(newOrder.map((dev, index) => [dev, index]));
  const orderChanged = newOrder.length !== prevTileOrder.length
    || newOrder.some((dev, i) => dev !== prevTileOrder[i]);
  // `appendChild` reparents an existing node even when it is already in the requested slot. Doing
  // that to every card on every render frame detaches its generated rank cue and can disturb the
  // compositor-owned transform before it has left the FLIP start position. Only touch DOM order for
  // a real standings change; an active exchange then owns its nodes until it reaches the new slots.
  if (orderChanged) newOrder.forEach((dev) => bt.appendChild(tileEls.get(dev)));
  prevTileOrder = newOrder;

  // FLIP "last" + explicit Web Animation: move each card from its measured visual position to its
  // new layout slot. Unlike a transition armed indirectly on the next rAF, this begins atomically
  // even in a throttled production Chrome. Because "first" includes the live animated transform, a
  // second rank change mid-flight re-aims from the card's current pixels instead of snapping.
  if (orderChanged || layoutChanged) {
    for (const [dev, el] of tileEls) {
      if (!firstTop.has(dev)) continue;                  // freshly created tile → just appears
      const dy = firstTop.get(dev) - el.offsetTop;       // "last": its true new layout spot (local px)
      if (Math.abs(dy) < 0.5) continue;
      const motion = rankMovePlan({ dy, oldIndex: previousRank.get(dev), newIndex: nextRank.get(dev) });
      if (el._rankAnimation) el._rankAnimation.cancel();
      // Clear inline values left by the former transition implementation before starting the
      // compositor-owned motion. The card has already been measured, so this cannot create a jump.
      el.style.transition = '';
      el.style.transform = '';
      el.classList.remove('rank-up', 'rank-down');
      if (motion.directionClass) el.classList.add(motion.directionClass);
      if (motion.cue) el.dataset.rankDelta = motion.cue;
      else delete el.dataset.rankDelta;
      el.classList.add('moving');
      const animation = el.animate(motion.keyframes, motion.options);
      el._rankAnimation = animation;
      animation.onfinish = () => {
        if (el._rankAnimation !== animation) return;     // superseded by a newer on-water exchange
        el._rankAnimation = null;
        el.classList.remove('moving', 'rank-up', 'rank-down');
        delete el.dataset.rankDelta;
      };
    }
  }

  // the margin: a VERTICAL double-ended arrow bracketing the two teams' trailing-boat tiles down the
  // left edge, labelled with the metres. It slides (CSS transition) as those tiles move.
  const teams = st.teams || [];
  const trailA = teams[0] && tileEls.get(teams[0].trailingBoat);
  const trailB = teams[1] && tileEls.get(teams[1].trailingBoat);
  let arrow = bt.querySelector('.marginArrow');
  // The tile-arrow is a label for the bow-front geometry in the sailing picture, not for the
  // scorer's remaining-course delta.  Hide it rather than substitute a different measurement when
  // the two parallel bow-front lines cannot be established.
  const mShow = (st.marginDisplayFreezeM != null)
    ? st.marginDisplayFreezeM : displayedTeamMarginM(st);
  const showMargin = st.started && mShow != null;
  if (showMargin && trailA && trailB && trailA !== trailB && mShow != null) {
    if (!arrow) { arrow = document.createElement('div'); arrow.className = 'marginArrow'; arrow.innerHTML = '<span class="lbl"></span>'; bt.appendChild(arrow); }
    const ca = trailA.offsetTop + trailA.offsetHeight / 2;
    const cb = trailB.offsetTop + trailB.offsetHeight / 2;
    arrow.style.top = `${Math.min(ca, cb)}px`;
    arrow.style.height = `${Math.abs(cb - ca)}px`;
    arrow.querySelector('.lbl').textContent = `${Math.round(mShow)} m`;
    arrow.style.display = 'block';
  } else if (arrow) {
    arrow.style.display = 'none';
  }
}

function updateOverlays(d, state, focusDev) {
  const result = d.race.result;
  const live = d.mode === 'LIVE';
  const identity = $('identity');
  if (PICTURE_SOURCE) {
    identity.style.display = 'none';
    $('bottomBar').style.display = 'none';
    $('wind').style.display = 'none';
  }
  // Idle (no race armed, meta.idle): hide only the RACE-specific furniture — the standings, the
  // matchup and the race clock — so the 3D fleet + venue show through as the meaningful background.
  // The event name, the stamp, the wind and the mark stay: they are true with or without a race.
  const idle = !!(d.race.meta && d.race.meta.idle);
  $('leftcol').classList.toggle('idleoff', idle);        // standings/leaderboard: race-specific
  $('raceBox').classList.toggle('idleoff', idle);        // race clock: only while a race is on
  $('matchup').classList.toggle('idleoff', idle);
  // The stale chip is driven by DATA AGE, not by the Director's mode. `mode === 'LIVE'` says what the
  // show is meant to be, which is exactly what stays true while the feed is dead: a dropped SSE left a
  // frozen picture under a lit lamp, indefinitely and silently. A feed that has said nothing for
  // `isStale()` is reported as NO SIGNAL, with the age, so the gallery can SEE the outage.
  //
  // NO SIGNAL survives the no-mode-word rule because it states a DATA AGE, not a liveness claim.
  const feed = races && races[d.index];
  const stale = live && feed && typeof feed.isStale === 'function' && feed.isStale();
  // Two different outages wear the same chip but must not carry the same NUMBER. A dropped socket is
  // measured by feed age; a producer that is CONNECTED and publishing nothing reports its own stall
  // (and how long it has lasted), because the transport clock keeps resetting on keepalives and would
  // read as fresh — the 2026-08-02 freeze, where a lit lamp sat over a still picture all day. Prefer
  // the producer's own account when it has given one.
  const ps = feed && feed.producerStale;
  const chip = $('signalChip');
  chip.classList.toggle('on', !!stale);
  if (stale) {
    $('signalText').textContent =
      `${ui().NO_SIGNAL} ${Math.round((ps && ps.stale ? ps.sinceS * 1000 : feed.feedAgeMs()) / 1000)}s`;
  }
  // The AGE of the presented moment — for OPERATORS only (?ops=1). A viewer stream never shows it:
  // there the timestamp is the whole disclosure and the viewer judges the age themselves. Gated on
  // an explicit flag, never on the mode.
  const age = $('ageChip');
  age.classList.toggle('on', OPS && Number.isFinite(d.nowMs) && Number.isFinite(d.cursorMs));
  if (OPS) age.textContent = `+${Math.max(0, Math.round((d.nowMs - d.cursorMs) / 1000))}s`;

  // Lower-right: under whose AUTHORITY this is sailed, above whose broadcast it is. Event data
  // (`presentation.sanctionMark`) — the renderer names no organisation, and an event that declares
  // none simply has an empty corner above the mark. Idempotent, so calling it per tick is free.
  applySanctionMark($('sanction'), d.race.meta);

  // Upper-left: the event, then who is racing. `SIMULATED` is a DESCRIPTION of this instance's data
  // source — nothing branches on it (the broadcast does not know, and must not need to know, whether
  // it is showing live, replay or simulation).
  const evName = d.race.meta.eventName || d.race.meta.title || '';
  $('eventName').innerHTML = (d.offseason ? `${ui().offseason} · ` : '') + escapeHtml(evName)
    // "(Simulated)" reads as part of the title, at the end of it — a chip beside the event name
    // looked like a badge the competition had earned. Still a DESCRIPTION of where the data came
    // from: nothing branches on it (the broadcast does not know, and must not need to know, whether
    // it is showing live, replay or simulation).
    + (d.race.meta.simulated ? `<span class="sim">${ui().SIMULATED}</span>` : '')
    + (reconstructionDisclosure(d.race.meta) ? ` · ${escapeHtml(reconstructionDisclosure(d.race.meta).screenLabel)}` : '');
  $('matchup').innerHTML = matchupHtml(d.race, state && state.standings);
  // NO title on the standings panel. It carried the venue and the course — "STOCKHOLM -
  // DIGITAL M (SIM 9)" — which answers none of the four questions the picture exists to answer:
  // a viewer can see the water, the course is drawn in front of them, and "SIM 9" was an internal
  // run counter that read like part of the competition. Whether the data is simulated is said once,
  // beside the event name, where it belongs.

  // WIND — one of the four things the streamed picture always carries, and the only one that used to
  // come and go. A north-up compass whose arrow points the way the wind blows (downwind =
  // from-bearing + 180°), labelled with the cardinal it comes FROM and the speed.
  //
  // ALWAYS ON. The conditions are true with or without a race, which is why the upper-right anchor is
  // "the conditions" and not "the race's conditions" — but the block was hidden whenever the feed had
  // no wind, and the waiting picture carried none, so it vanished for the first minutes of a race day
  // and every gap between heats. An unknown wind now reads "—", which is honest and keeps the
  // furniture still; it is never faked, and a non-finite reading is treated as unknown rather than
  // pointed at (a wind that is wrong is worse than a wind that is missing).
  const meta = d.race.meta || {};
  const windEl = $('wind');
  windEl.classList.add('on');
  $('windLbl').textContent = ui().WIND;
  $('wcredit').textContent = weatherCredit(meta, ui());
  // Prefer the LIVE wind for this moment (the feed's per-tick wind, which veers through the day);
  // fall back to the static meta wind for feeds that carry no per-tick wind.
  const observedWind = (d.race.windAt ? d.race.windAt(d.cursorSec) : null)
    || (meta.windFromDeg != null ? { fromDeg: meta.windFromDeg, kts: meta.windKts } : null);
  // The compass is a presentation graphic: use the identical smoothed vector that turns the
  // on-water arrows and course funnel. Raw station/local wind remains available to race inference.
  const w = scene.presentationWind ? scene.presentationWind(observedWind) : observedWind;
  const known = !!w && Number.isFinite(w.fromDeg) && Number.isFinite(w.kts);
  if (known) {
    // Use the same presented wind as the mesh on the water.
    const _wt = w.fromDeg + 180;
    if (windArrowDeg == null) windArrowDeg = _wt;
    windArrowDeg += (((_wt - windArrowDeg) % 360) + 540) % 360 - 180;   // nearest equivalent → short-way turn
    $('windArrow').style.transform = `rotate(${windArrowDeg.toFixed(1)}deg)`;
    $('windDir').textContent = cardinal(w.fromDeg);
    // append a gust readout (G##) only when a station/model carried gusts AND they meaningfully
    // exceed the steady wind (≥2 kn) — otherwise the steady speed alone is cleaner.
    const gusty = Number.isFinite(meta.windGustKts) && meta.windGustKts >= w.kts + 2;
    $('windSpd').textContent = `${Math.round(w.kts)} kn`
      + (gusty ? ` G${Math.round(meta.windGustKts)}` : '');
  } else {
    // Unknown. Say so, and HOLD the arrow where it was rather than resetting the unwrapped angle —
    // re-seeding it would make the arrow take the long way round on the next real reading.
    $('windDir').textContent = '—';
    $('windSpd').textContent = '';
  }

  // Bottom-left: every interactive/on-air programme shows the actual venue-local wall clock,
  // independent of a paused, delayed or historical telemetry cursor. A replay used as live
  // programming must not make today's broadcast look as though it is still yesterday. Only the
  // deterministic offline capture path retains the source instant: that keeps separately rendered
  // archive frames reproducible while the race clock below continues to follow the race in both
  // paths. The zone is an event fact; the render machine's zone is wrong by construction (the
  // cloud gateway VM runs UTC).
  const stampMs = CAPTURE ? d.cursorMs : Date.now();
  $('stamp').textContent = stampText(stampMs, venueTimeZone(meta), {
    timeZoneLabel: venueTimeZoneLabel(meta),
  });
  // Race clock counts from the CURRENT race's gun: the program AT THE CURSOR (per-sec, like the boats)
  // carries this tick's gun, which RESETS each heat in a continuous pipeline. Using the cursor's program
  // (not the frontier `program`) keeps the clock's gun aligned with the boats being rendered at the same
  // moment — else at a hand-over the clock jumps to the next heat's gun while the boats still finish the
  // previous one. File feeds have no program → fall back to the header gun (single race, unchanged).
  const prog = d.race.programAt ? d.race.programAt(d.cursorSec) : d.race.program;
  const gunMs = (prog && prog.gunUtcMs != null) ? prog.gunUtcMs : d.race.meta.gunUtcMs;
  const rel = (d.cursorMs - gunMs) / 1000;
  const pre = rel < -0.5;
  // The presentation phase: when it says the shown race is DECIDED, the race box says so instead of a
  // still-ticking clock — a frozen leaderboard must never be mistakable for a running race (nor the
  // reverse).
  //
  // Keyed on the RACE's own state alone. It used to read `live && prog.state === 'result'`, which
  // made the picture branch on whether the broadcast happened to be showing live, replay or
  // simulation — the thing a broadcast must never do. A decided race is decided in a replay too.
  const decided = !!(prog && prog.state === 'result');
  $('raceClock').textContent = decided
    ? fmtClock(d.race.result && d.race.result.winnerSec != null ? d.race.result.winnerSec : Math.abs(rel))
    : raceClockText(rel);
  const rb = $('raceBox');
  const phase = raceClockPhase(rel, decided);
  rb.classList.toggle('pre', phase === 'pre');
  rb.classList.toggle('run', phase === 'run');
  rb.classList.toggle('done', phase === 'done');
  rb.querySelector('.lbl').textContent = decided ? ui().FINISHED : (pre ? ui().TO_START : ui().RACE);

  // The bottom row's subject boat: bib chip, team, sail — then speed, distance, order.
  renderBoatBar(d, state, focusDev);

  const st = state.standings;
  if (st) {
    const started = st.started;            // no leader/margin before the gun
    const rows = $('teamRows');
    rows.innerHTML = '';
    st.teams.forEach((t, i) => {
      const margin = displayedTeamMarginM(st);
      const gap = i === 0 || margin == null ? '' : `+${Math.round(margin)} m`;
      const div = document.createElement('div');
      div.className = 'team' + (started && t.isLeader ? ' lead' : '');
      // This system never declares an official winner (the race committee's call): while racing the
      // leading side is tagged LEADING TEAM, and at the finish PRELIM WINNING TEAM — never a plain
      // official result claim.
      // The race-plane finish detector can decide the preliminary team even when one or more
      // trackers disappeared at the finish.  That persisted result outranks an incomplete local
      // reconstruction, so its winning row must not remain labelled merely LEADING TEAM.
      const preliminaryWinner = !!(result && result.source === 'finish_detector'
        && result.winner === t.teamId && d.cursorSec >= result.winnerSec);
      const tag = (t.finished || preliminaryWinner) ? ui().prelimWin : ui().inLead;
      const right = !started ? '' :
        (t.isLeader ? `<span class="tag">${tag}</span>` : `<span class="gap">${gap}</span>`);
      const team = presentedTeam(d.race, t);
      div.innerHTML = leaderboardFlagFor(d.race, team)
        + `<span class="name">${escapeHtml(team.name || '')}</span>` + right;
      rows.appendChild(div);
    });
  }

  // per-boat tile row — persistent elements, reordered best->worst with a smooth (FLIP) slide
  renderBoatTiles(d, st);

  // Do not take the latest producer event here. The scheduler deliberately drops stale ordinary
  // calls while its one lane is busy; showing them would create a second, much chattier commentary
  // programme. Audible speech owns `spokenCaption`. A browser utterance that was accepted but never
  // started owns `fallbackCaption` after a short grace, so a gesture failure loses sound, not content.
  renderCommentaryStack(d, spokenCaption || fallbackCaption);
  if(scene._proofWater){
    const leader=st?.boats?.[0];
    const footerOrder=completedFooterOrder(st?.boats||[],d.race.result,d.cursorSec);
    const split = publishedSplitAt(d.race.meta.publishedSplits,d.cursorSec,footerOrder.boats);
    scene._proofWater.updateOverlay(state.t,{
      wind:footerWind(observedWind, w, meta, d.cursorSec),
      splitLabel:split?.label,
      orderBasis:footerOrder.complete?'FINISH ORDER':'ORDER: COURSE PROGRESS',
      idle:idle || PICTURE_SOURCE, eventLabel:$('eventName').textContent,
      raceLabel:String(d.race.meta.raceName || ''),
      raceClock:footerRaceClock({relativeSec:rel,cursorSec:d.cursorSec,boats:st?.boats||[],result:d.race.result}),
      legLabel:correctionReview(d.race.meta, 'preStartLabel') && !st?.started ? 'PRE-START' : scene._proofWater.legLabel(leader, d.race.course),
      competitors:(split?.boats ?? footerOrder.boats).map(bo=>({deviceId:bo.deviceId,position:st.started?bo.place:null,
        splitGap:bo.splitGap,
        number:boatPresentationIdentity(d.race.meta,bo).displaySailId,
        jibColor:boatJibColor(d.race,bo),
        finish:proofBoatFinishState(bo,d.cursorSec-d.race.gunSec),
        flagHtml:leaderboardFlagFor(d.race,presentedTeam(d.race,{teamId:bo.teamId,name:bo.teamName}),60,40)})),
    },{transportPaused:!!hybridClock && !hybridClock.playing});
    scene._proofWater.updateWindPresentation(scene, d.cursorSec - d.race.gunSec);
  }
}

function renderCommentaryStack(d, caption) {
  const host = $('subtitle');
  const rows = $('subtitleRows');
  if (!(hybridSpec ? recordedCaptionsEnabled : OPEN_CAPTIONS)) {
    host.classList.remove('show');
    rows.replaceChildren();
    host._captionSignature = '';
    return;
  }
  const cursorSec = Number(d.cursorSec);
  const recorded = recordedCaptionHistory(d.race, cursorSec);
  const visible = recorded || spokenCaptionHistory
    .filter((item) => !Number.isFinite(cursorSec) ||
      (cursorSec >= item.startedCursorSec + CAPTION_POST_SPEECH_DELAY_S &&
       cursorSec - item.startedCursorSec <= 9))
    .slice(0, 3)
    .map((item) => ({
      ...item,
      captionText: captionTextAt(
        item.event,
        item.startedCursorSec,
        item.startedCursorSec + estimatedSpeechSeconds(item.event),
        cursorSec,
      ),
    }))
    .filter((item) => item.captionText);
  const currentLane = recorded ? visible.find((item) => item.current)?.lane : caption?.lane;
  const signature = visible.map((item) => `${item.key}:${item.captionText}`).join('|');
  if (!visible.length) {
    host.classList.remove('show');
    rows.replaceChildren();
    host._captionSignature = '';
    return;
  }
  host.classList.add('show');
  if (host._captionSignature === signature) {
    for (const row of rows.children) row.classList.toggle('current', row.dataset.lane === String(currentLane));
    return;
  }
  const existing = new Map([...rows.children].map((row) => [row.dataset.key, row]));
  const first = new Map([...rows.children].map((row) => [row.dataset.key, row.getBoundingClientRect()]));
  const nodes = visible.map((item) => {
    const event = item.event;
    const role = event.commentaryRole || (event.voice === 'm' ? 'lead' : event.voice === 'r' ? 'rules' : 'tactical');
    const row = existing.get(item.key) || document.createElement('div');
    row.dataset.key = item.key;
    row.dataset.lane = String(item.lane);
    row.className = `subtitleRow ${role}${item.lane === currentLane ? ' current' : ''}`;
    if (!row.firstChild) {
      const speaker = document.createElement('span');
      const text = document.createElement('span');
      speaker.className = 'spk';
      text.className = 'txt';
      row.append(speaker, text);
    }
    row.firstChild.textContent = event.speaker || (role === 'lead' ? 'Lead Commentator'
      : role === 'rules' ? 'Rules Analyst' : 'Tactical Analyst');
    row.lastChild.textContent = item.captionText;
    return row;
  });
  rows.replaceChildren(...nodes);
  requestAnimationFrame(() => {
    if (visualTheme) return; // The proof owns transient text motion on the programme clock.
    for (const row of nodes) {
      const prior = first.get(row.dataset.key);
      const next = row.getBoundingClientRect();
      if (prior) {
        const dy = prior.top - next.top;
        if (Math.abs(dy) > 0.5) row.animate(
          [{ transform: `translateY(${dy}px)` }, { transform: 'translateY(0)' }],
          { duration: 380, easing: 'cubic-bezier(.2,.75,.25,1)' },
        );
      } else row.animate(
        [{ opacity: 0, transform: 'translateY(-18px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 320, easing: 'ease-out' },
      );
    }
  });
  host._captionSignature = signature;
}

// Big boat-camera shot during each boat's presentation: a large picture/video of the focused boat,
// faded in/out via the .show class (CSS opacity transition). Rebuilds only when the boat/clip changes.
/** The cruise tour's name plate: the visited device's NAME, and under it the small verification
 *  strip — slot label, fix age, clip age — the check the mode exists for. Ages arrive ON THE BEAT
 *  (producer-computed at visit time; the renderer computes nothing), and a reading that never
 *  arrived is an em dash, never a zero. A landmark visit (`tour_poi`) shows its name alone. */
function updateTourPlate(beat) {
  const el = $('tourName');
  if (!el) return;
  const tour = beat && (beat.type === 'tour_visit' || beat.type === 'tour_poi');
  if (!tour) { el.classList.remove('show'); el._key = null; return; }
  const key = `${beat.type}:${beat.tSec}:${beat.deviceId || beat.name || ''}`;
  if (el._key !== key) {
    el._key = key;
    const age = (v, word) => `${word} ${v == null ? '—' : fmtAge(v)}`;
    const strip = beat.type === 'tour_visit'
      ? `<span class="tn-strip">${beat.slotLabel ? `${beat.slotLabel} · ` : ''}`
        + `${age(beat.fixAgeS, 'fix')} · ${age(beat.clipAgeS, 'clip')}</span>`
      : '';
    el.innerHTML = `<span class="tn-name">${beat.name ?? ''}</span>${strip}`;
  }
  el.classList.add('show');
}
// Whole seconds young, minutes then hours old — an age is read at a glance, not parsed.
function fmtAge(s) {
  if (s < 90) return `${Math.round(s)} s`;
  if (s < 5400) return `${Math.round(s / 60)} min`;
  return `${(s / 3600).toFixed(1)} h`;
}

// The programme page renders line-vessel footage directly inside #bigShot; it does not embed the
// standalone boatcam page. Keep a controller on this actual delivery surface as well, otherwise an
// event can correctly arm the water-line graphic while the full broadcast silently omits it. The
// controller remains fail-closed: cached/stale pictures and ordinary boat cameras clear the claim.
const bigShotLineCameraOverlays = new Map();
let bigShotLineCameraOverlayRole = null;
function updateBigShotLineCameraOverlay(race, el, role, usable, programmeNowMs = null) {
  if (el) el._lineCameraContext = { race, role, usable, programmeNowMs };
  const canvas = $('bigShotLineOverlay');
  if (!canvas) return;
  const nextRole = race && ['start', 'finish'].includes(role) ? role : null;
  // Both physical-line controllers share the one programme canvas. Clear them only on a real role
  // transition. Clearing the inactive start controller on every finish-camera render also hid the
  // finish controller's freshly painted line during the extra warm RAFs at the same deterministic
  // programme timestamp: the active controller correctly skipped a duplicate sample, but the
  // shared canvas had already been blanked. A short proof launched at the finish had no start
  // controller and therefore could not expose that full-programme failure.
  if (nextRole !== bigShotLineCameraOverlayRole) {
    bigShotLineCameraOverlayRole = clearLineControllersOnRoleTransition(
      bigShotLineCameraOverlays, bigShotLineCameraOverlayRole, nextRole);
  }
  if (!nextRole) {
    canvas.classList.remove('show');
    return;
  }
  let controller = bigShotLineCameraOverlays.get(nextRole);
  if (!controller) {
    controller = new LineCameraOverlay(canvas, { vesselRole: nextRole, params: QP });
    bigShotLineCameraOverlays.set(nextRole, controller);
  }
  const media = el.querySelector('.bs-media');
  const frame = mediaFrameNode(media);
  const held = !!media?.dataset.cameraStill || !!media?.querySelector('[data-server-last-frame="1"]');
  controller.update(race, frame, {
    rotationDeg: Number(media?.dataset.cameraDisplayRotationDeg || 0),
    usable: !!usable && !held,
    nowMs: Number.isFinite(programmeNowMs) ? programmeNowMs : performance.now(),
  });
}

function updateBigShot(d, focusDev, onboard = false, directive = null) {
  if (!directive?.filmCamera) directive = d.race.onboardPlaybackDirective?.(directive) ?? directive;
  if(authoredTransitionBridge(d.race.meta,d.cursorSec,{viewerOverride:!!(hybridSpec && hybridCamera!=='auto'),cameraMode:scene?._camMode})) {
    focusDev=null;onboard=false;directive=null;
  }
  const el = $('bigShot');
  if (!el) return;
  const preparedContext = prepareOrdinaryShot({feed:d.race,cursorSec:d.cursorSec,el,directive,activeMedia:el.querySelector('.bs-media')?.firstChild,
    enabled:(!directive || String(directive.boatId)===String(focusDev)) && !['onboard-triple','onboard-quad'].includes(directive?.shotType) && (!hybridSpec || hybridCamera==='auto') && !['manual','steer'].includes(scene?._camMode),
    // The latch owns future decoders and their admission. They must not block or
    // be rewound by settlement of the currently displayed programme picture.
    createVideo:()=>document.createElement('video'),
    releaseVideo:releasePlayer,markClip,releaseWarm:()=>releaseWarmClip(el),
    onFailure:()=>{const media=el.querySelector('.bs-media');releaseChildren(media);media.replaceChildren();
      el._live=false;el._cached=false;el.classList.remove('show');document.documentElement.classList.remove('full-video-active');}});
  const strictPackets = isStrictPacketDirective(directive);
  el._sourceDirective = strictPackets ? directive : null;
  applyOnboardSourceVisibility(el, el._sourceDirective, d.cursorSec);
  const shotMedia = el.querySelector('.bs-media');
  const vesselCameras = d.race.meta?.vesselCameras || {};
  const declaredLineCamera = (role) => !!(directive &&
    directive.reason === `${role}_line_camera` &&
    String(directive.boatId || '') === String(vesselCameras[role] || '') &&
    String(vesselCameras[role] || ''));
  const typedLineCamera = (role) => !!(directive &&
    directive.shotType === `${role}-camera` &&
    String(directive.boatId || '') === String(vesselCameras[role] || '') &&
    String(vesselCameras[role] || ''));
  // THE CRUISE TOUR'S PANEL: a large PiP beside the 3D view (never full-frame — the 3D boat stays
  // in shot while its camera plays), captioned with the device's NAME and nothing else.
  // Old historical feeds called line vessels tour visits. Resolve their configured identity before
  // layout classes so bypassing the release migration still cannot restore a full-frame line cover.
  const startCamera = typedLineCamera('start') || declaredLineCamera('start');
  const finishCamera = typedLineCamera('finish') || declaredLineCamera('finish');
  const tour = !!(directive && directive.shotType === 'tour-visit' && !startCamera && !finishCamera);
  const wideInset=(scene?.directedWideFull || !!hybridSpec) && onboard && !directive?.fullFrame && !tour && !startCamera && !finishCamera;
  const insertKind = wideInset?'wide-onboard':directive?.editorialPurpose === 'winner' ? 'winner' : tour ? 'tour' : (startCamera ? 'start-camera' : (finishCamera ? 'finish-camera' : 'default'));
  el.classList.toggle('tour', tour);
  el.classList.toggle('start-camera', startCamera);
  el.classList.toggle('gate-editorial', startCamera && protectGateEditorial(d.race.meta,'start'));
  el.classList.toggle('finish-camera', finishCamera);
  const viewerOwnsPicture = !!((hybridSpec && hybridCamera !== 'auto') ||
    ['manual','steer'].includes(scene?._camMode));
  el.classList.toggle('viewer-camera-inset', viewerOwnsPicture);
  const lowerInset = !viewerOwnsPicture && !startCamera && visualTheme?.visualFollowup &&
    (visualTheme.insetPlacement === 'lower-left' ||
      (visualTheme.insetPlacement === 'auto' && (tour || finishCamera)));
  el.classList.toggle('proof-lower-left', !!lowerInset);
  // FULL FRAME when the directive asks for it: an onboard picture is a different CAMERA, not a
  // corner graphic, and a thumbnail of a boat's own view is not worth cutting to.
  const fullFrame = !!(directive && directive.fullFrame && !startCamera && !finishCamera
    && (!hybridSpec || hybridCamera==='auto')
    && !['manual','steer'].includes(scene?._camMode));
  el.classList.toggle('full', fullFrame);
  // Full-frame camera coverage owns the programme picture below the persistent broadcast HUD.
  // A race hand-over card is a separate editorial state and cannot be allowed to overlap one or
  // more live camera cells merely because their schedules happen to touch.
  document.documentElement.classList.toggle('full-video-active', fullFrame);
  // The finish vessel and the 3D crossing are one simultaneous editorial beat. A race hand-over
  // is neither evidence nor context for that beat, so it must not be left floating over the line
  // camera simply because its separate schedule has not yet been dismissed.
  document.documentElement.classList.toggle('finish-camera-active', finishCamera);
  // A boat camera can be only a few seconds long. Make its identity a first-frame fact rather
  // than relying on a fleeting lower-third caption the viewer may not have reached yet.
  el.classList.toggle('onboard-shot', !!onboard && !tour && !startCamera && !finishCamera);
  const rosterPhoto=rosterPhotographs.select(d.race,focusDev,d.cursorSec,
    {blocked:!!directive || onboard || viewerOwnsPicture});
  if(rosterPhoto){
    applyCameraDisplayRotation(shotMedia,null,null);
    updateBigShotLineCameraOverlay(null,el,null,false);
    el.classList.remove('quad','triple');el._quad=null;
  }
  if(paintRosterPhotograph(el,rosterPhoto,{releaseChildren}))return;
  // THE MULTIVIEW — three or four available cameras at once. Handled entirely here and returned
  // early: it has no single `_dev`.
  if (directive && ['onboard-triple', 'onboard-quad'].includes(directive.shotType)) {
    el.classList.remove('onboard-shot'); // the labelled cells carry their own identities
    applyCameraDisplayRotation(shotMedia, null, null);
    updateBigShotLineCameraOverlay(null, el, null, false);
    updateQuadShot(d, el, directive);
    return;
  }
  if (el._quad) {
    const media = el.querySelector('.bs-media');
    for (const cell of media.children) rememberBoatFrame(cell.dataset.dev, cell.firstChild);
    releaseChildren(media);
    media.replaceChildren();
    el._quad = null;
    el._file = null;
  }
    el.classList.remove('quad', 'triple');
  if (!focusDev) {
    rememberBoatFrame(el._dev, el.querySelector('.bs-media'));
    applyCameraDisplayRotation(shotMedia, null, null);
    el.classList.remove('show', 'onboard-shot');
    el._dev = el._file = el._onboard = el._tour = el._insertKind = null;
    el._cached = false;
    updateBigShotLineCameraOverlay(null, el, null, false);
    return;
  }
  // A tour stop may be a device with no roster entry at all (a line phone on a buoy slot) — its
  // name rides the directive, because there is no team to read one from.
  const bm = d.race.boatMeta[focusDev]
    || ((tour || startCamera || finishCamera)
      ? { teamName: (directive && directive.name) || '', sailId: null }
      : null);
  if (!bm) {
    el.classList.remove('show');
    updateBigShotLineCameraOverlay(null, el, null, false);
    return;
  }
  applyCameraDisplayRotation(shotMedia, d.race.meta, focusDev);
  const subjectId = rosterSubject(directive?.filmCamera);
  if (focusDev !== el._dev || onboard !== el._onboard || insertKind !== el._insertKind || subjectId !== el._rosterSubject) {
    el._rosterSubject = subjectId;
    rememberBoatFrame(el._dev, el.querySelector('.bs-media'));
    if (focusDev !== el._dev) el._file = undefined;       // force a per-device media/cache decision
    el._dev = focusDev; el._onboard = onboard; el._tour = tour; el._insertKind = insertKind;
    if (startCamera) {
      // A committee vessel has no racing identity. Its stable production role is the complete
      // caption, and the simultaneous 3D view remains responsible for line and boat positions.
      el.querySelector('.bs-cap').innerHTML = '<span class="start-chip">START VESSEL</span>';
    } else if (finishCamera) {
      // A line vessel has no nation, crew or sail number. Its role is enough and remains stable
      // across every race on the course.
      el.querySelector('.bs-cap').innerHTML = '<span class="finish-chip">FINISH CAMERA</span>';
    } else if (tour) {
      // Name only: no flag (a cruise boat has no nation to claim), no sail, no ONBOARD chip.
      el.querySelector('.bs-cap').innerHTML = `<span>${bm.teamName ?? ''}</span>`;
    } else {
      const team = presentedTeam(d.race, { name: bm.teamName, teamId: bm.teamId });
      const flag = flagFor(d.race, team);
      // An ONBOARD cut (RIE onboard insert) tags the caption so it reads as a live onboard camera.
      if (wideInset) {
        const name=sailingNationLabel({...team,nationCode:bm.nationCode})||team.name||bm.teamName||'';
        el.querySelector('.bs-cap').innerHTML='<span class="wide-camera-icon" aria-label="Onboard camera"></span>'+
          '<span>'+escapeHtml(name)+'</span>'+boatSailHtml(d.race,bm);
      } else if (onboard) {
        el.querySelector('.bs-cap').innerHTML = (directive?.editorialPurpose === 'winner'
          ? '<span class="onboard-chip">RACE WINNERS</span>' : '<span class="onboard-chip">ONBOARD CAMERA</span>')
          + `<span class="onboard-vessel">${flag}`
          + `<span class="onboard-team">${escapeHtml(team.name || bm.teamName || '')}</span>`
          + boatSailHtml(d.race, bm)
          + '</span>';
      } else {
        el.querySelector('.bs-cap').innerHTML = `${flag}${boatSailHtml(d.race, bm)}`
          + `<span>${escapeHtml(team.name || bm.teamName || '')}</span>`;
      }
    }
    const subjectMeta = subjectId && d.race.boatMeta[subjectId];
  let subjectBadge = el.querySelector('.roster-subject');
  if (subjectMeta) {
    if (!subjectBadge) {
      subjectBadge = document.createElement('span'); subjectBadge.className = 'roster-subject';
      el.querySelector('.bs-cap').appendChild(subjectBadge);
    }
    const subjectTeam = presentedTeam(d.race, {name:subjectMeta.teamName, teamId:subjectMeta.teamId});
    subjectBadge.innerHTML = `IN VIEW: ${escapeHtml(subjectTeam.name || subjectMeta.teamName || '')} ${boatSailHtml(d.race, subjectMeta)}`;
  } else subjectBadge?.remove();
  }
  const m = directive?.cameraCueSource==='observed_finish_progress'
    ? receivedRosterMediaAt(directive,d.race.media,focusDev,d.cursorSec,d.race.endSec)
    : directive?.filmCamera ? filmCameraMediaAt(directive.filmCamera,d.cursorSec)
    : (d.race.mediaAt ? d.race.mediaAt(focusDev, d.cursorSec) : null);
  // Camera identity stays stable across original packet boundaries. Operators can
  // inspect held exposures without putting a changing diagnostic on the programme.
  const reviewCaption = directive?.reviewOriginalPicture
    ? originalPictureCaption(directive, !m || !Number.isFinite(m.sourceEndSec) || d.cursorSec >= m.sourceEndSec)
    : '';
  el.dataset.sourceReview = reviewCaption;
  let reviewBadge = el.querySelector('.source-review-gap');
  if (OPS && reviewCaption) {
    if (!reviewBadge) {
      reviewBadge = document.createElement('span');
      reviewBadge.className = 'source-review-gap';
      el.querySelector('.bs-cap').appendChild(reviewBadge);
    }
    reviewBadge.textContent = reviewCaption;
  } else reviewBadge?.remove();
  if (preparedContext && presentOrdinaryPrepared({...preparedContext,cursorSec:d.cursorSec,el,
      media:shotMedia,nativeMedia:m,seek:(media,t)=>seekPreparedClip(media,t,CAPTURE,hybridClock,seekClipToCursor),
      sourceVisibility:()=>applyOnboardSourceVisibility(el,el._sourceDirective,d.cursorSec),
      releaseNative:()=>{if(el._pendingNode){releasePlayer(el._pendingNode);el._pendingNode=null;}
        el._pendingSrc=null;releaseWarmClip(el);releaseChildren(shotMedia);},
      markLive:()=>markLiveCameraFrame(shotMedia,focusDev)})) {
    if(!el.classList.contains('show'))document.documentElement.classList.remove('full-video-active');
    updateBigShotLineCameraOverlay(d.race,el,finishCamera?'finish':(startCamera?'start':null),el._live,d.cursorMs);
    return;
  }
  const file = m ? m.file : null;
  const fileIdentity = mediaFileIdentity(file, mediaBase);
  if (fileIdentity !== el._file) {
    const warmedNative=strictPackets?takeOrdinaryNativePacket({feed:d.race,el,directive,nativeMedia:m,cursorSec:d.cursorSec}):null;
    if(el._pendingNode){releasePlayer(el._pendingNode);el._pendingNode=null;}
    // A native load owns the only pending decoder; preparation can try again before shot entry.
    el._preparedLatch?.dropPending();
    el._file = fileIdentity;
    el._frozeAt = null; el._dropped = false;
    const media = el.querySelector('.bs-media');
    if (strictPackets) {
      el._pendingSrc = null; el._live = false; el._cached = false;
      releaseChildren(media); media.replaceChildren();
    }
    if (file) {
      // double-buffer (see renderBoatTiles): the old shot holds until the new one can paint
      const src = new URL(file, mediaBase).href;
      el._pendingSrc = src;
      const insert = (node) => {
        if (el._pendingNode !== node || el._pendingSrc !== src) { releasePlayer(node); return; }
        el._pendingSrc = null; el._pendingNode=null;
        rememberBoatFrame(focusDev, media);
        releaseChildren(media);
        media.replaceChildren(node);
        markLiveCameraFrame(media, focusDev);
        syncServerLastFrameBadge(media, m);
        rememberBoatFrame(focusDev, media);
        el._live = true; el._cached = false;
        if (node.tagName === 'VIDEO' && !strictPackets) node.play().catch(() => {});
      };
      const abandon = (node) => {
        releasePlayer(node);
        if(el._pendingNode===node){el._pendingNode=null;el._pendingSrc=null;}
      };
      if (m.video) {
        const v = warmedNative || document.createElement('video'); el._pendingNode=v;
        v.muted = true; v.playsInline = true; v.preload = 'auto';   // no loop — freeze, then retire
        registerCaptureMedia(v);
        v.onended = () => {
          if (strictPackets && (directive?.packetClockReview || hybridClock)) return; // bounded by programme-time admission
          if (strictPackets) {
            el._live = false; el._cached = false;
            releaseChildren(media); media.replaceChildren();
            return;
          }
          rememberBoatFrame(focusDev, media);
          el._frozeAt = performance.now();
        };
        v.onerror = () => abandon(v);
        if(warmedNative)insert(v);
        else {
          markClip(v, m);
          v.addEventListener('loadeddata', () => insert(v), { once: true });
          if(directive?.replayOriginal) {
            replayBytes.load(src,directive.displayPackets[0].outputSha256).then(blob=>{
              if(el._pendingNode!==v) return;
              v._replayBlob=URL.createObjectURL(blob);
              v.src=v._replayBlob;
            }).catch(()=>abandon(v));
          } else v.src = src;
        }
      } else {
        const img = new Image(); el._pendingNode=img;
        img.onload = () => insert(img);
        img.onerror = () => abandon(img);
        markClip(img, m);
        img.src = src;
      }
    } else {
      el._pendingSrc = null; el._live = false;
      rememberBoatFrame(focusDev, media);
      el._cached = strictPackets ? false : showBoatLastFrame(media, focusDev);
      if (!el._cached) { releaseChildren(media); media.innerHTML = ''; }
    }
  } else if (el._frozeAt != null && performance.now() - el._frozeAt > MEDIA_FREEZE_MAX_MS) {
    el._frozeAt = null; el._dropped = true; el._live = false;
    const media = el.querySelector('.bs-media');
    releaseWarmClip(el);
    rememberBoatFrame(focusDev, media);
    el._cached = showBoatLastFrame(media, focusDev);
    if (!el._cached) { releaseChildren(media); media.replaceChildren(); }
  }
  // Same cursor lock as the tiles, and it matters most here: this is the full-frame onboard cut RIE
  // narrates over, so a picture a few seconds off the moment being described is the one people
  // notice. After the swap block — before it, this drove the outgoing shot by the incoming one's
  // offset, which on a 404 became permanent.
  const nativeClip=shotMedia.firstChild;
  if (strictPackets && nativeClip?.tagName==='VIDEO' && !nativeClip._nativeEntryAligned) {
    // A cue can enter midway through an original packet. Align at the CURRENT picture,
    // not the earlier loadeddata callback's cursor, before source visibility can admit it.
    // Once aligned, preserve the ordinary native ongoing/hold policy.
    const wanted=Math.min(nativeClip.duration-.05,Math.max(0,d.cursorSec-nativeClip._clipTSec));
    const aligned=()=>nativeClip.readyState>=2 && !producerMediaSeeking(nativeClip) && !nativeClip.error
      && Number.isFinite(wanted) && Math.abs(producerMediaTime(nativeClip)-wanted)<=.09;
    // A predecoded final sample can already be aligned. Playing an ended VIDEO
    // restarts it at zero; let the ordinary clock retain its admitted last frame.
    if(aligned()) {
      nativeClip._nativeEntryAligned=true;
    } else {
      seekPreparedClip(shotMedia,d.cursorSec,CAPTURE,hybridClock,seekClipToCursor);
      nativeClip._nativeEntryAligned=aligned();
    }
  }
  if (!(strictPackets && nativeClip?.tagName==='VIDEO' && !nativeClip._nativeEntryAligned))
    seekClipToCursor(shotMedia, d.cursorSec, CAPTURE, hybridClock);
  if (m && !directive?.replayOriginal && !d.race.readyMediaRegistry) warmNextClip(el, (t) => directive?.filmCamera ? filmCameraMediaAt(directive.filmCamera,t) : d.race.mediaAt(focusDev, t), m,
                      el.querySelector('.bs-media').firstChild,
                      (file) => new URL(file, mediaBase).href);
  const showingLivePicture = !!file && !el._dropped && !!el._live;
  el.classList.toggle('show', !!el._cached || showingLivePicture);
  applyOnboardSourceVisibility(el, el._sourceDirective, d.cursorSec);
  updateBigShotLineCameraOverlay(d.race, el,
    finishCamera ? 'finish' : (startCamera ? 'start' : null), showingLivePicture, d.cursorMs);
}

// Ordinary inset collision avoidance uses current projected race objects and visible HUD rectangles.
// It does not alter camera, boat, source visibility or media authority.
function updateAdaptiveInsetLayout(d) {
  if (!scene?.insetLayoutObstacles) return;
  const frameElement = $('frame');
  const frame = frameElement?.getBoundingClientRect();
  if (!frame) return;
  // DOM/projected bounds are screen pixels; CSS slots are authored in frame pixels.
  // Keep scoring and reserved rectangles in that same screen coordinate system.
  const scale = frameElement.clientWidth>0 ? frame.width/frameElement.clientWidth : 1;
  const safeEdge = Number.parseFloat(getComputedStyle(frameElement).getPropertyValue?.('--proof-safe-edge'));
  const edgePx = (Number.isFinite(safeEdge) && safeEdge>=0 ? safeEdge : 36)*scale;
  const lowerClearancePx = 180*scale;
  const panels = [$('bigShot'), $('winnerGallery')];
  const placement = panel => insetPlacementLifetime({
    directive:panel?._sourceDirective,raceId:d.race.meta?.instanceId,raceSec:d.cursorSec,
    visible:panel?.classList.contains('show'),full:panel?.classList.contains('full'),
    previous:panel?._adaptiveInsetState,
  });
  const fixed = panel => panel?.classList.contains('viewer-camera-inset') || panel?.classList.contains('start-camera');
  // Do not project the fleet every frame when no movable inset is on air or pending decode.
  if (!panels.some(panel=>panel && !fixed(panel) && placement(panel).retain)) {
    for (const panel of panels) if (panel) {
      panel._adaptiveInsetState=null;delete panel.dataset.proofInsetSlot;
      if (!isStrictPacketDirective(panel._sourceDirective)) panel.style.removeProperty('opacity');
    }
    window.__proofInsetLayoutTrace=[];return;
  }
  const obstacles = scene.insetLayoutObstacles();
  const reserve = (element,kind,weight) => {
    if (!element || element.hidden) return;
    const style=getComputedStyle(element),r=element.getBoundingClientRect();
    if (style.display==='none' || style.visibility==='hidden' || Number(style.opacity)===0
        || !(r.width>0 && r.height>0)) return;
    obstacles.push({left:r.left,top:r.top,right:r.right,bottom:r.bottom,kind,weight,protected:true});
  };
  reserve(scene.fleetLocator?.root,'tactical-overview',30);
  // A concurrent result panel is an obstacle before choosing the camera lane.
  for (const panel of panels) if (panel?.classList.contains('show') && !panel.classList.contains('full'))
    reserve(panel,`picture:${panel.id}`,15);
  if (finishIdentityOverlay && !finishIdentityOverlay.hidden) {
    const r=finishIdentityOverlay.getBoundingClientRect();
    obstacles.push({left:r.left,top:r.top,right:r.right,bottom:r.bottom,
      kind:'finish-order',weight:22,protected:true});
  }
  const layoutTrace = [];
  for (const panel of panels) {
    // Viewer-controlled 3D and start-camera evidence retain their stable upper-left lanes.
    if (panel?.classList.contains('viewer-camera-inset') || panel?.classList.contains('start-camera')) {
      panel._adaptiveInsetState = null;
      delete panel.dataset.proofInsetSlot;
      if (!isStrictPacketDirective(panel._sourceDirective)) panel.style.removeProperty('opacity');
      continue;
    }
    const lifetime = insetPlacementLifetime({
      directive: panel?._sourceDirective, raceId: d.race.meta?.instanceId,
      raceSec: d.cursorSec, visible: panel?.classList.contains('show'),
      full: panel?.classList.contains('full'), previous: panel?._adaptiveInsetState,
    });
    if (!panel || !lifetime.retain) {
      if (panel) {
        panel._adaptiveInsetState = null;
        delete panel.dataset.proofInsetSlot;
        if (!isStrictPacketDirective(panel._sourceDirective)) panel.style.removeProperty('opacity');
      }
      continue;
    }
    if(['bigShot','replayDeck'].includes(panel.id) && frameElement.dataset?.wideTeamLayout==='split' && !panel.classList.contains('full')){
      delete panel.dataset.proofInsetSlot;
      panel._adaptiveInsetState=null;
      if(!isStrictPacketDirective(panel._sourceDirective)) panel.style.removeProperty('opacity');
      layoutTrace.push({panel:panel.id,slot:'right-dock',targetSlot:'right-dock'});
      continue;
    }
    const measured = panel.getBoundingClientRect();
    const previous = lifetime.previous;
    let choice = chooseInsetSlot({ frame, panel: measured,
      obstacles:obstacles.filter(o=>o.kind!==`picture:${panel.id}`),
      previous, raceSec: d.cursorSec, edgePx, lowerClearancePx, lockSelection: panel.id==='replayDeck' || !frameElement.dataset?.wideTeamLayout,
      preferredSlot: null });
    if (!choice) continue;
    let transition = previous?._transition || null;
    if (choice.protectedEscape) transition=null;
    if (transition) choice = { ...choice, slot: transition.toSlot,
      sinceRaceSec: previous.sinceRaceSec, changed: false };
    else if (previous && choice.changed && !choice.protectedEscape) transition = {
      fromSlot: previous.slot, toSlot: choice.slot, startRaceSec: d.cursorSec,
    };
    const display = transition
      ? insetTransitionFrame(transition.fromSlot, transition.toSlot,
        d.cursorSec - transition.startRaceSec)
      : { slot: choice.slot, opacity: 1, complete: true };
    if (display.complete) transition = null;
    const state = { ...choice, raceId: d.race.meta?.instanceId, insertKey: lifetime.insertKey,
      lastRaceSec: d.cursorSec, _transition: transition };
    panel._adaptiveInsetState = state;
    panel.dataset.proofInsetSlot = display.slot;
    if (!isStrictPacketDirective(panel._sourceDirective))
      panel.style.setProperty('opacity', String(display.opacity), 'important');
    layoutTrace.push({ panel: panel.id, slot: display.slot, targetSlot: choice.slot,
      opacity: display.opacity,
      score: choice.score, alternatives: choice.alternatives,
      overlaps: choice.intersections.map(({ kind, fraction }) => ({ kind, fraction })) });
    // Reserve the selected panel before considering a second simultaneous picture.
    for (let i=obstacles.length-1;i>=0;i--) if (obstacles[i].kind===`picture:${panel.id}`) obstacles.splice(i,1);
    obstacles.push({ ...insetSlotRect(display.slot, frame, measured, {edgePx,lowerClearancePx}),
      kind: `picture:${panel.id}`, weight: 15, protected:true });
  }
  window.__proofInsetLayoutTrace = layoutTrace;
}

// A finish-vessel insert is admissible only during a verified finish window and only when the
// event's declared finish camera has actual timed media. The race meta owns the camera identity;
// the result owns the window. This prevents a generic boat camera from being mistaken for line
// evidence, and means a race without that camera simply stays on the 3D finish rather than drawing
// an empty or synthetic picture-in-picture.
function finishCameraInsertAt(d, result, won) {
  const preview = won ? null : observedFinishCameraAt(d);
  if (preview) return preview;
  const deviceId = d.race.meta?.vesselCameras?.finish;
  const planned = d.race.onboardDirectiveAt ? d.race.onboardDirectiveAt(d.cursorSec) : null;
  const verified = planned?.shotType === 'finish-camera' && planned.boatId === deviceId
    && planned.tSec <= d.cursorSec && d.cursorSec < planned.endSec
    && planned.coverageAuthority === 'viewregatta/onboard-rhythm-review/1'
    && Array.isArray(planned.verifiedPackets) && planned.verifiedPackets.length > 0;
  if (!result) {
    // The local producer publishes a prepared camera cue before it can publish all finishers.
    // Show only the verified line picture covering this tick. The result remains embargoed.
    if (!verified || !d.race.meta?.preparedOriginalCuts || planned.fullFrame !== false) return null;
    const shot = filmCameraShot(d.race.meta.filmCameraEdition, planned, d.cursorSec)?.filmCamera;
    if (shot?.role !== 'finish' || shot.end !== planned.endSec || !filmCameraMediaAt(shot, d.cursorSec)) return null;
  }
  // Keep the actual packet contract: a fresh automatic object would discard the
  // bounded sample clock and reintroduce packet-boundary flashes during finishes.
  // Once a winning-crew shot has completed, do not flash the remaining tail
  // of the line-camera window back on screen. A later actual crossing still
  // owns its evidence, including the short hold used by the finish checker.
  const completedCelebration = d.race.meta?.filmCameraEdition?.shots?.some(s =>
    s.role === 'winner' && s.end <= d.cursorSec);
  const crossingsSettled = result?.finishers?.length && result.finishers.every(f =>
    Number.isFinite(f.finishSec) && f.finishSec + .6 <= d.cursorSec);
  if (won && completedCelebration && crossingsSettled) return null;
  if (verified) return { ...planned, priority: Number.MAX_SAFE_INTEGER };
  // The result becoming complete must not erase the last crossing's evidence.
  // An authored, source-bound window owns its short post-crossing hold; only the
  // unplanned catalogue fallback stops immediately at the winner presentation.
  if (won) return null;
  // Measured programmes must never borrow the catalogue-only live fallback.
  if (d.race.meta?.onboardRhythmReview) return null;
  const finishers = Array.isArray(result.finishers) ? result.finishers : [];
  const times = finishers.map((entry) => Number(entry?.finishSec)).filter(Number.isFinite);
  if (!deviceId || !times.length) return null;
  const firstFinish = Math.min(...times);
  const lastFinish = Number.isFinite(result.maxFinishSec) ? result.maxFinishSec : Math.max(...times);
  // Two seconds ahead gives viewers the approach, while a short hold after the final crossing lets
  // them read the evidence before the post-finish winner presentation takes over.
  if (d.cursorSec < firstFinish - 2 || d.cursorSec > lastFinish + 1) return null;
  const media = d.race.mediaAt ? d.race.mediaAt(deviceId, d.cursorSec) : null;
  if (!media?.file) return null;
  return { shotType: 'finish-camera', boatId: deviceId, priority: Number.MAX_SAFE_INTEGER,
    reason: 'verified-finish', fullFrame: false };
}


// Source-known camera choice only: the winner/result remains embargoed by the producer.
// The received clip must cover this exact picture time; no still or stale tail qualifies.
function observedFinishCameraAt(d) {
  const race=d.race, t=d.cursorSec, meta=race.meta || {};
  if (meta.onboardRhythmReview || meta.onboardPresentation==='drone-only') return null;
  const cue=race.onboardDirectiveAt?.(t), camera=meta.vesselCameras?.finish;
  const racers=new Set((race.teams || []).flatMap(team=>(team.boats || []).map(b=>b.deviceId)));
  if (!camera || racers.has(camera) || cue?.shotType!=='finish-camera'
      || cue.type!=='finish_camera_preview' || cue.cameraCueSource!=='observed_finish_progress'
      || cue.boatId!==camera || cue.fullFrame!==false || !racers.has(cue.crossingBoatId)
      || cue.physicalPhaseCalibrated!==false) return null;
  const at=cue.crossingSec, known=cue.observedThroughSec;
  if (![t,at,known,race.endSec,cue.tSec,cue.endSec].every(Number.isFinite)
      || at<0 || at>known || known>race.endSec || known>t+22
      || cue.tSec!==Math.max(0,at-2) || cue.endSec!==at+1
      || t<cue.tSec || t>=cue.endSec) return null;
  if (cue.sourceCoverageStatus!=='admitted' || cue.generation!==meta.cameraMediaGeneration
      || cue.receivedSourceAuthority!=='viewregatta/received-original/1'
      || !Array.isArray(cue.sourcePacketReceipts) || !cue.sourcePacketReceipts.length
      || !cue.windowAdmission?.complete) return null;
  for (const packet of cue.sourcePacketReceipts) {
    const media=(race.media[camera] || []).find(m=>m.file===packet.file);
  const p=media?.receivedOriginal;
  const same=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-6;
  if (!media || media.video!==true || media.lastFrame || (media.boatId && media.boatId!==camera)
      || p?.schema!=='viewregatta/received-original-packet/1'
      || !meta.cameraMediaGeneration || p.generation!==meta.cameraMediaGeneration
      || p.completionSourceEpoch!==p.generation || p.boatId!==camera || p.cameraSlot!==camera
      || p.file!==media.file || p.sha256!==media.sha256 || !/^[0-9a-f]{64}$/.test(p.sha256)
      || !same(p.sourceStartSec,media.tSec) || !same(p.sourceEndSec,media.sourceEndSec)
      || ![p.receivedAtSourceSec,p.admissionReadyAtSourceSec,p.receivedAtPresentationSec,p.admissionReadyAtPresentationSec].every(Number.isFinite)
      || p.sourceEndSec>p.receivedAtSourceSec || p.receivedAtSourceSec>p.admissionReadyAtSourceSec
      || p.admissionReadyAtSourceSec>cue.knownThroughSec || p.receivedAtSourceSec-p.receivedAtPresentationSec<0
      || p.receivedAtSourceSec-p.receivedAtPresentationSec>22
      || p.sourceEndSec>p.receivedAtPresentationSec+22
      || p.admissionReadyAtSourceSec-p.admissionReadyAtPresentationSec<0
      || p.admissionReadyAtSourceSec-p.admissionReadyAtPresentationSec>22
      || p.sourceEndSec>p.admissionReadyAtPresentationSec+22
      || !Array.isArray(p.framePtsSec) || p.framePtsSec.length<2
      || !p.framePtsSec.every(Number.isFinite) || p.framePtsSec.some((v,i)=>i&&v<=p.framePtsSec[i-1])
      || !same(p.sourceEndSec-p.sourceStartSec,p.durationSec)
      || p.framePtsSec.at(-1)-p.framePtsSec[0]>p.durationSec+1e-9) return null;
    if (packet.generation!==p.generation || packet.completionSourceEpoch!==p.completionSourceEpoch
        || packet.sha256!==p.sha256 || packet.boatId!==camera || packet.cameraSlot!==camera
        || !['sourceStartSec','sourceEndSec','durationSec','receivedAtSourceSec','admissionReadyAtSourceSec',
          'receivedAtPresentationSec','admissionReadyAtPresentationSec'].every(k=>same(packet[k],p[k]))
        || JSON.stringify(packet.originalFramePtsSec)!==JSON.stringify(p.framePtsSec)) return null;
  }
  return receivedRosterMediaAt(cue,race.media,camera,t,race.endSec) ? cue : null;
}

// The camera evidence and the rendered evidence must name the same immediate crossing. Keep the
// small subject set centred on boats whose verified finish is current (or about to happen), then
// include the declared finish point in the scene framing. This operates on finish timestamps and
// course waypoints, so it applies to any fleet size and any course layout.
function finishCameraFocusAt(result, cursorSec) {
  const rows = Array.isArray(result?.finishers) ? result.finishers
    .filter((row) => row && Number.isFinite(Number(row.finishSec)) && row.deviceId) : [];
  if (!rows.length || !Number.isFinite(cursorSec)) return [];
  // The next boat to cross is stronger finish evidence than one already sailing away. Keep a six-
  // second look-ahead, then use recent crossers only to fill the pair. This prevents a late finisher
  // from disappearing merely because an already-finished boat is symmetrically closer in time.
  const upcoming = rows
    .filter((row) => Number(row.finishSec) >= cursorSec && Number(row.finishSec) - cursorSec <= 6)
    .sort((a, b) => Number(a.finishSec) - Number(b.finishSec));
  const recent = rows
    .filter((row) => Number(row.finishSec) < cursorSec && cursorSec - Number(row.finishSec) <= 3)
    .sort((a, b) => Number(b.finishSec) - Number(a.finishSec));
  const choices = [...upcoming, ...recent];
  if (!choices.length) {
    choices.push(...rows.sort((a, b) =>
      Math.abs(Number(a.finishSec) - cursorSec) - Math.abs(Number(b.finishSec) - cursorSec)));
  }
  return [...new Set(choices.slice(0, 2).map((row) => String(row.deviceId)))];
}

function finishCameraMarkIndex(race) {
  // `scene.js` constructs its path as [start, ...waypoints, finish].  This keeps the last point
  // declarative even when a venue changes the number of marks during an event.
  return 1 + (Array.isArray(race?.course?.waypoints) ? race.course.waypoints.length : 0);
}

/** The MULTIVIEW: three or four racing boats' cameras at once, filling the frame.
 *
 *  What a quiet stretch is for. A drone circling a fleet that is simply sailing along is the least
 *  interesting thing the broadcast can show, and nothing is being said to tell it where to look — so
 *  the picture goes to the boats themselves, all of them, and nothing is missed while no one moment
 *  is claimed to be the story.
 *
 *  Reuses the tiles' own media path: `mediaAt` for the clip, `seekClipToCursor` so every tile shows
 *  the SAME UTC instant as the 3D underneath, and the drawn cockpit when a boat has no footage — the
 *  directive's `fallbackVisualSource`, which is what makes this work at all in a sim with no uploads.
 */
function updateQuadShot(d, el, directive = null) {
  const media = el.querySelector('.bs-media');
  const st = d.race.stateAt ? d.race.stateAt(d.cursorSec).standings : null;
  // A score snapshot identifies teams and their current order, but deliberately carries no roster
  // in several historical feeds.  Treat it as a roster only when it actually contains boats;
  // otherwise the immutable feed roster remains the authority.  A truthy-but-skeletal standings
  // array used to make a valid four-camera directive render as an empty full-frame panel.
  const standingsHaveRoster = Array.isArray(st?.teams)
    && st.teams.some((team) => Array.isArray(team?.boats) && team.boats.length);
  // No standings — or standings without boats — falls back to the feed's roster: the fleet is the
  // header's fact, the standings only its per-second ordering.
  const teams = standingsHaveRoster ? st.teams : (d.race.teams || []);
  const roster = teams.flatMap((t) => t.boats || []).filter((b) => b && b.deviceId);
  const requested = Array.isArray(directive?.boatIds) ? directive.boatIds.map(String) : [];
  const byId = new Map(roster.map((boat) => [String(boat.deviceId), boat]));
  const boats = (requested.length ? requested.map((boatId) => byId.get(boatId)).filter(Boolean) : roster)
    .slice(0, directive?.shotType === 'onboard-triple' ? 3 : 4);
  if (!boats.length) {
    releaseChildren(media);
    media.replaceChildren();
    el._quad = null;
    el.classList.remove('show', 'quad', 'triple');
    return;
  }
  const key = `${directive?.shotType || 'onboard-quad'}:${boats.map((b) => b.deviceId).join('|')}`;
  if (el._quad !== key) {                       // rebuild only when the fleet itself changes
    el._quad = key;
    for (const cell of media.children) rememberBoatFrame(cell.dataset.dev, cell.firstChild);
    releaseChildren(media);
    media.replaceChildren(...boats.map((b) => {
      const bm = d.race.boatMeta[b.deviceId] || {};
      const cell = document.createElement('div');
      cell.className = 'q';
      cell.dataset.dev = b.deviceId;
      const inner = document.createElement('div');
      inner.style.cssText = 'position:absolute;inset:0';
      const cap = document.createElement('div');
      cap.className = 'qcap';
      // The cruise tour's quad captions each cell with the NAME alone — no flag (nothing national
      // to claim), no sail beside a name that may itself be the hull number.
      const team = presentedTeam(d.race, { name: bm.teamName, teamId: bm.teamId });
      cap.innerHTML = (directive && directive.reason === 'tour')
        ? `<span>${bm.teamName ?? ''}</span>`
        : `${flagFor(d.race, team)}`
          + `<span>${escapeHtml(team.name || bm.teamName || '')}</span>`
          + boatSailHtml(d.race, bm);
      cell.append(inner, cap);
      return cell;
    }));
    el.classList.add('quad');
    el.classList.toggle('triple', directive?.shotType === 'onboard-triple');
  }
  for (const cell of media.children) {
    const dev = cell.dataset.dev;
    const inner = cell.firstChild;
    const m = d.race.mediaAt ? d.race.mediaAt(dev, d.cursorSec) : null;
    if (m && m.file) {
      applyCameraDisplayRotation(inner, d.race.meta, dev);
      const src = new URL(m.file, mediaBase).href;
      const fileIdentity = mediaFileIdentity(src);
      if (inner._file !== fileIdentity && inner._pendingFile !== fileIdentity) {
        inner._pendingFile = fileIdentity; inner._cv = null;
        const node = m.video ? document.createElement('video') : new Image();
        if (m.video) {
          node.muted = true; node.playsInline = true; node.preload = 'auto';
          registerCaptureMedia(node);
          node.onended = () => rememberBoatFrame(dev, inner);
        }
        markClip(node, m);
        node.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block';
        const insert = () => {
          if (inner._pendingFile !== fileIdentity) { releasePlayer(node); return; }
          inner._pendingFile = null;
          inner._file = fileIdentity;
          rememberBoatFrame(dev, inner);
          releaseChildren(inner);
          inner.replaceChildren(node);
          markLiveCameraFrame(inner, dev);
          syncServerLastFrameBadge(inner, m);
          if (m.video && !CAPTURE) node.play().catch(() => {});
        };
        const abandon = () => {
          releasePlayer(node);
          if (inner._pendingFile === fileIdentity) inner._pendingFile = null;
        };
        if (m.video) node.addEventListener('loadeddata', insert, { once: true });
        else node.onload = insert;
        node.addEventListener('error', abandon, { once: true });
        node.src = src;
      }
      seekClipToCursor(inner, d.cursorSec, CAPTURE, hybridClock);
    } else if (directive && directive.fallbackVisualSource === 'none') {
      // A CRUISE invents nothing: a camera with no footage is an empty dark cell under its own
      // name — the honest statement — never a drawn substitute.
      rememberBoatFrame(dev, inner);
      applyCameraDisplayRotation(inner, d.race.meta, dev);
      if (!showBoatLastFrame(inner, dev) && (inner._file !== null || inner.firstChild)) {
        releaseChildren(inner); inner.replaceChildren();
      }
      inner._file = null;
    } else {
      // Prefer that boat's own last decoded camera image; only a boat that has never supplied a
      // frame falls through to the synthetic cockpit used by simulation and rehearsal.
      rememberBoatFrame(dev, inner);
      inner._file = null;
      const held = showBoatLastFrame(inner, dev);
      applyCameraDisplayRotation(inner, held ? d.race.meta : null, held ? dev : null);
      if (!held) {
        const bo = (st && st.boats ? st.boats.find((x) => x.deviceId === dev) : null)
          || { deviceId: dev };
        renderCockpitTile(inner, d, st, bo, 0, null);
      }
    }
  }
  el.classList.add('show');
}

function clearWinnerCardMedia(card) {
  if (!card) return;
  card._pendingFile = null;
  releaseWarmClip(card);
  for (const node of Array.from(card.children || [])) {
    if (!node.classList?.contains('lab')) {
      releaseChildren(node);
      node.remove();
    }
  }
  card._file = null;
  card._frozeAt = null;
}

function releaseWinnerGalleryMedia(el) {
  if (!el) return;
  for (const card of el.querySelectorAll('.wg-card')) clearWinnerCardMedia(card);
  const boats = el.querySelector('.wg-boats');
  boats?.replaceChildren();
  el._built = false;
  el._key = null;
}

// Winner gallery at the finish: the winning team's flag + name and its two boats' pictures + numbers.
function updateWinnerGallery(d, won, res) {
  const el = $('winnerGallery');
  if (!el) return { active: false, visibleRaceBoatIds: [] };
  const galleryPackets=new Map();
  if(won && hybridSpec){
    const winners=d.race.teams.find(team=>team.teamId===res.winner)?.boats || [];
    for(const boat of winners){
      const shot=replayOnboardShot(replayCameraTracks,d.cursorSec,[boat.deviceId]);
      if(shot?.boatId===boat.deviceId)galleryPackets.set(boat.deviceId,shot.displayPackets[0]);
    }
    won=winners.length>0 && galleryPackets.size===winners.length;
  }
  if (!won) {
    document.documentElement.classList.remove('winner-gallery-active');
    if (el._built) releaseWinnerGalleryMedia(el);
    el.classList.remove('show');
    return { active: false, visibleRaceBoatIds: [] };
  }
  // The gallery is the end-of-race video presentation. Retire an ordinary lingering PiP instead of
  // letting two independently scheduled picture boxes occupy the same right-side lane.
  document.documentElement.classList.add('winner-gallery-active');
  const team = presentedTeam(d.race, d.race.teams.find((t) => t.teamId === res.winner) || {});
  const teamBoats = team.boats || [];
  const key = `${team.teamId || res.winner}|${teamBoats.map((b) => b.deviceId).join('|')}`;
  if (!el._built || el._key !== key) {
    if (el._built) releaseWinnerGalleryMedia(el);
    el._built = true;
    el._key = key;
    const flag = flagFor(d.race, { name: team.name, teamId: team.teamId });
    el.querySelector('.wg-head').innerHTML = `${flag}<span>${escapeHtml(team.name)} — ${ui().prelimWinFull}</span>`;
    const cards = teamBoats.map((b) => {
      const meta = d.race.boatMeta[b.deviceId] || b;
      const card = document.createElement('div');
      card.className = 'wg-card';
      card.dataset.cameraDevice = b.deviceId;
      const label = document.createElement('div');
      label.className = 'lab';
      label.textContent = `${team.name} ${boatDisplayText(d.race.meta, meta)}`;
      card.appendChild(label);
      return card;
    });
    const boats = el.querySelector('.wg-boats');
    releaseChildren(boats);
    boats.replaceChildren(...cards);
  }

  // Keep resolving media for the whole finish presentation. Camera clips commonly arrive after the
  // result itself, so a gallery built only on its first frame remains blank even though the same
  // video becomes available moments later in team presentations and the sidebar.
  for (const [index, b] of teamBoats.entries()) {
    const card = el.querySelectorAll('.wg-card')[index];
    if (!card) continue;
    applyCameraDisplayRotation(card, d.race.meta, card.dataset.cameraDevice);
    const m = d.race.mediaAt ? d.race.mediaAt(b.deviceId, d.cursorSec) : null;
    const packet=galleryPackets.get(b.deviceId);
    const file = m && !m.lastFrame && (!hybridSpec || packet?.file===m.file) ? m.file : null;
    const identity = mediaFileIdentity(file, mediaBase);
    if (!file) {
      // A catalogue can have a sub-second hole between adjacent camera segments. Keep the current
      // decoder (or an in-flight replacement) across that hole, just as the race sidebar does. If an
      // ended clip could not be captured as a disclosed last frame, the bounded fallback below still
      // clears it. Clearing immediately made every short segment gap cancel the next load and left
      // otherwise complete winner galleries permanently black.
      if (card._frozeAt != null && performance.now() - card._frozeAt > 2000) {
        clearWinnerCardMedia(card);
      }
      continue;
    }
    const now = performance.now();
    if (identity !== card._file && identity !== card._pendingFile && now >= (card._retryAfter || 0)) {
      const src = new URL(file, mediaBase).href;
      card._pendingFile = identity;
      const insert = (node) => {
        if (card._pendingFile !== identity) { releasePlayer(node); return; }
        card._pendingFile = null;
        card._file = identity;
        card._retryAfter = 0;
        card._frozeAt = null;
        for (const old of Array.from(card.children)) {
          if (!old.classList?.contains('lab')) { releaseChildren(old); old.remove(); }
        }
        const label = card.querySelector('.lab');
        card.insertBefore(node, label || null);
        markLiveCameraFrame(card, b.deviceId);
        if (node.tagName === 'VIDEO') node.play().catch(() => {});
      };
      const abandon = (node) => {
        releasePlayer(node);
        if (card._pendingFile === identity) {
          card._pendingFile = null;
          card._retryAfter = performance.now() + 1500;
        }
      };
      const node = m.video ? document.createElement('video') : new Image();
      node.className = 'ph';
      node.dataset.device = b.deviceId;
      if (m.video) {
        node.muted = true; node.playsInline = true; node.preload = 'auto';
        registerCaptureMedia(node);
        node.addEventListener('loadeddata', () => insert(node), { once: true });
        node.addEventListener('ended', () => {
          // The winner gallery is explicitly a post-finish recap, so holding that boat's final
          // decoded pixels is both useful and honest when labelled LAST FRAME. Convert the player to
          // a canvas and release its decoder; never let a short final clip decay into a black card.
          rememberBoatFrame(b.deviceId, card);
          card._frozeAt = showWinnerLastFrame(card, b.deviceId) ? null : performance.now();
        });
      } else {
        node.onload = () => insert(node);
      }
      node.addEventListener('error', () => abandon(node), { once: true });
      markClip(node, m);
      if(hybridSpec){
        replayBytes.load(src,packet.outputSha256).then(blob=>{
          if(card._pendingFile!==identity){releasePlayer(node);return;}
          node._replayBlob=URL.createObjectURL(blob);
          node.src=node._replayBlob;
        }).catch(()=>abandon(node));
      }else node.src=src;
    }
    const media = card.querySelector('video');
    if (media) seekClipToCursor(media.parentElement, d.cursorSec, CAPTURE, hybridClock);
    if (card._frozeAt != null && performance.now() - card._frozeAt > 2000) {
      // If canvas capture was unavailable, an ended clip may bridge only a short upload gap; it must
      // not become an unlabelled last-frame presentation.
      for (const old of Array.from(card.children)) {
        if (!old.classList?.contains('lab')) { releaseChildren(old); old.remove(); }
      }
      card._frozeAt = null;
    }
  }
  const visibleRaceBoatIds = Array.from(el.querySelectorAll('.wg-card'))
    .filter((card) => card.querySelector('video.ph, img.ph, canvas.ph'))
    .map((card) => String(card.dataset.cameraDevice || ''))
    .filter(Boolean);
  const active = visibleRaceBoatIds.length > 0;
  el.classList.toggle('show', active);
  return { active, visibleRaceBoatIds };
}

// Race card: the versus card that OPENS a race. A race change used to be invisible — the director
// swapped feeds and the next race simply appeared, with nothing on screen naming it. The card is
// driven by the production layer's `race_open` beat (v3/scoring/programme.py) so the picture and the
// words arrive together, and it is held for RACE_CARD_S from that beat.
// A hand-over needs long enough to be read while the drone establishes the new fleet.  It is
// deliberately anchored to the identifying opening beat, rather than to the later "where in this
// race are we?" orientation line; otherwise the latter replaced the incoming race name after one
// second and made a genuine hand-over look like an unexplained cut.
// A hand-over sentence may name the championship, session/stage, race and both teams.  Keep the
// compact strip readable for a full natural delivery rather than letting a fixed short card vanish
// halfway through the introduction.
function updateRaceCard(d, presentation = racePresentationState(d)) {
  const el = $('raceCard');
  const frame = $('frame');
  if (!el) return presentation;
  // The graphic itself is the no-audio fallback for the mandatory hand-over presentation.  It is
  // deliberately released only after it has been readable: no race may simply appear because an
  // audio lane was blocked by a browser or a remote output device.
  if (!handoverPresentationReady && presentation.readable) {
    handoverPresentationReady = true;
  }
  if (!presentation.active) {
    if (el._for != null) {
      releaseChildren(el);
      for (const media of el.querySelectorAll('.rc-media')) media.remove();
    }
    el.classList.remove('show');
    if (frame) frame.classList.remove('race-card-active');
    el._for = null;
    return presentation;
  }
  const cardKey = `${d.index}:${presentation.shownAtClockSec ?? presentation.shownAtSec}:${presentation.title}`;
  if (el._for !== cardKey) {
    el._for = cardKey;
    // The card identifies the incoming race; it must not repeat the entire spoken hand-over.
    // `cardTitle` preserves Race Office titles such as "Semi-final 2" as well as "Race 47".
    el.querySelector('.rc-title').textContent = `${ui().NEXT}: ${presentation.title}`;
    el.querySelector('.rc-teams').innerHTML = (d.race.teams || []).slice(0, 2).map((t, i) => {
      const chips = (t.boats || []).map((b) => {
        const meta = d.race.boatMeta[b.deviceId] || {};
        return `<span class="chip" data-device="${escapeHtml(b.deviceId)}"><span class="rc-shade"></span>` +
               `<span class="dot" style="background:${meta.color || '#888'}"></span>` +
               `${boatSailHtml(d.race, meta, 'sail')}</span>`;
      }).join('');
      const card = `<div class="rc-team">${flagFor(d.race, { name: t.name, teamId: t.teamId })}` +
                   `<div class="nm">${t.name}</div><div class="sails">${chips}</div></div>`;
      return i === 0 ? card : `<div class="rc-v">v</div>${card}`;
    }).join('');
  }
  // The same real clip timeline as the leaderboard, also visible while the teams are introduced.
  // Missing footage stays missing: never replace evidence with the synthetic cockpit renderer.
  if (hybridSpec) return presentation;
  for (const chip of el.querySelectorAll('.chip[data-device]')) {
    const dev = chip.dataset.device;
    applyCameraDisplayRotation(chip, d.race.meta, dev);
    const media = d.race.mediaAt ? d.race.mediaAt(dev, d.cursorSec) : null;
    const file = media && media.file;
    const fileIdentity = mediaFileIdentity(file, mediaBase);
    if (fileIdentity !== chip._file && fileIdentity !== chip._pendingFile) {
      if (!file) {
        chip._pendingFile = null;
        chip._file = null;
        const old = chip.querySelector('.rc-media');
        if (old) releasePlayer(old);
        old?.remove();
      } else {
        chip._pendingFile = fileIdentity;
        const node = media.video ? document.createElement('video') : new Image();
        node.className = 'rc-media';
        if (media.video) {
          node.muted = true; node.playsInline = true; node.preload = 'auto';
          registerCaptureMedia(node);
        }
        const insert = () => {
          if (chip._pendingFile !== fileIdentity) { releasePlayer(node); return; }
          chip._pendingFile = null;
          chip._file = fileIdentity;
          const old = chip.querySelector('.rc-media');
          if (old) releasePlayer(old);
          old?.remove();
          chip.prepend(node);
          if (media.video && !CAPTURE) node.play().catch(() => {});
        };
        const abandon = () => {
          releasePlayer(node);
          if (chip._pendingFile === fileIdentity) chip._pendingFile = null;
        };
        if (media.video) node.addEventListener('loadeddata', insert, { once: true });
        else node.onload = insert;
        node.addEventListener('error', abandon, { once: true });
        markClip(node, media);
        node.src = new URL(file, mediaBase).href;
      }
    }
    syncServerLastFrameBadge(chip, media);
    seekClipToCursor(chip.querySelector('.rc-media'), d.cursorSec, CAPTURE, hybridClock);
  }
  // The hand-over card may sit over the sailing picture, but never over a competing collection of
  // cockpit tiles, standings or an outgoing lower-third.  Those are race-specific graphics, so they
  // fade as one layer while the live 3D picture remains visible behind the incoming matchup.
  // This strip deliberately coexists with persistent broadcast overlays.  A race change is useful
  // context, not a reason to hide the score, wind or identity layers.
  if (frame) frame.classList.remove('race-card-active');
  el.classList.add('show');
  return presentation;
}

function updateCoverageNotice(d) {
  const el = $('coverageNotice');
  if (!el) return;
  const missing = unfinishedTrackingGaps(
    d.race.coverageMissingAt ? d.race.coverageMissingAt(d.cursorSec) : [],
    d.race.result, d.cursorSec);
  if (!missing.length || d.race.meta?.idle) {
    el.classList.remove('show');
    el.textContent = '';
    el._key = '';
    return;
  }
  const labels = [...new Set(missing.map((dev) => {
    const meta = d.race.boatMeta[dev] || {};
    const team = (d.race.teams || []).find((entry) =>
      (entry.boats || []).some((boat) => boat.deviceId === dev));
    const teamName = (team && (team.fullName || team.name));
    const internalName = /^racemgmt-team-/i.test(String(teamName || ''));
    return `${internalName ? 'Boat' : (teamName || 'Boat')} ${boatDisplayText(d.race.meta, meta)}`.trim();
  }))];
  const reconstructed = disclosedReconstruction(d.race.meta);
  const awaitingFleet = reconstructed && missing.length === Object.keys(d.race.boatMeta).length
    && missing.every(dev => d.race.awaitingFirstObservedPosition(dev, d.cursorSec));
  const key = JSON.stringify([reconstructed, awaitingFleet, labels]);
  if (el._key !== key) {
    el._key = key;
    const subject = labels.length === 1 ? labels[0] :
      `${labels.slice(0, -1).join(', ')} and ${labels.at(-1)}`;
    if (awaitingFleet) el.textContent = 'Boat positions appear when tracking begins.';
    else if (reconstructed) el.textContent = `Position unavailable in the reconstruction: ${subject}.`;
    else el.textContent = `Tracking lost for ${subject}; ` +
      `${labels.length === 1 ? 'it remains' : 'they remain'} in the race.`;
  }
  el.classList.add('show');
}

// The card used to hide a CUT: on its falling edge the drone was put straight onto the new race's
// framing, so it was already there when the graphic cleared. That is exactly the moment the audience
// stops believing in one camera — the vantage changed while their view of it was blocked. The card is
// now just a card, and the drone flies the reframing underneath it (fast, because it is far — see
// DRONE.travelS). Nothing to drive.
function driveRaceCard(d) {
  return updateRaceCard(d);
}

// Programme-gap presentation. `meta.idle` is the producer's authoritative declaration that no
// race is on air; the client never guesses from a quiet tracking feed. This makes the card safe for
// a real delay between heats as well as for the simulator's reserve queue.
// Keep each waiting-card view on screen long enough to be read, and use a deliberately calm
// dissolve when alternating between the immediate next race and the near programme.
const WAITING_CARD_CYCLE_MS = 16000;
// Event configuration deliberately stores portable asset ids such as
// `partners/trwc2026-event-lockup.webp`, not web-root-relative URLs.  The scene resolves these
// against its `assets/` directory, whereas the waiting-card HTML had used the id verbatim and
// therefore asked the browser for `/core/web/partners/...`.  That is why the holding slate showed
// broken-image glyphs in an otherwise fully loaded presentation.  Keep this normalisation local to
// DOM images and accept an absolute URL only for an externally managed production asset.
function presentationAssetURL(asset) {
  const raw = String(asset || '').trim();
  if (!raw) return '';
  if (/^(?:https?:|data:)/i.test(raw)) return raw;
  return new URL(`assets/${raw.replace(/^\/+/, '')}`, document.baseURI).href;
}
function updateWaitingCard(d) {
  const el = $('waitingCard');
  if (!el) return;
  const meta = d.race && d.race.meta;
  const recorded = recordedOpeningReview(meta, d.cursorSec, CAPTURE && scene?._visualTheme?.visualFollowup);
  const waiting = recorded?.waiting || (meta && meta.idle && meta.waitingPresentation);
  document.documentElement.classList.toggle('recorded-opening-review', !!recorded);
  document.documentElement.classList.toggle('opening-footer-hidden', !openingFooterVisible(meta, d.cursorSec));
  el.style.opacity = recorded ? String(recorded.cardOpacity) : '';
  el.style.transition = recorded ? 'none' : '';
  // A programme gap is its own picture state, not merely a race with empty data.  Do not leave
  // yesterday's clock, boat stack or commentary furniture competing with the venue shot: the
  // waiting slate intentionally gives the city and water room to breathe.
  document.documentElement.classList.toggle('programme-hold', !!waiting);
  syncWaitingMusic(waiting);
  if (!waiting) {
    el.classList.remove('show');
    return;
  }
  const programme = Array.isArray(waiting.upcoming) ? waiting.upcoming.slice(0, 5) : [];
  const sponsors = Array.isArray(waiting.sponsors) ? waiting.sponsors : [];
  // The upcoming programme is deliberately presented as one numbered column: a two-column list
  // looked like two possible reading orders at a glance.  Keep the championship identity and its
  // confirmed partner marks present throughout the pause, then alternate only the editorial panel.
  const phase = recorded ? 0 : Math.floor(Date.now() / WAITING_CARD_CYCLE_MS) % 2;
  const panel = el.querySelector('.wc-panel');
  const brand = waiting.eventMark || {};
  const sponsorKey = sponsors.map((s) => `${s.id || ''}:${s.name || ''}:${s.assetHolding || ''}:${s.assetLight || s.asset || ''}:${s.assetDark || s.asset || ''}:${s.panel || ''}:${s.holdingRender || ''}:${JSON.stringify(s.holdingKeyColour || [])}:${s.holdingKeyTolerance || ''}`).join('|');
  const programmeKey = programme.map((r) =>
    `${r.instanceId || ''}:${r.title || ''}:${r.scheduledStartUtcMs || ''}:${(r.teams || []).join(' v ')}`).join('|');
  const stableKey = `${brand.asset || ''}|${waiting.eventTitle || ''}|${waiting.headline || ''}|${waiting.message || ''}|${waiting.location || ''}|${programmeKey}|${sponsorKey}`;
  const stableChanged = el._waitingStableKey !== stableKey;
  const first = programme[0];
  const scheduledStart = first && Number(first.scheduledStartUtcMs);
  const scheduledStartText = Number.isFinite(scheduledStart)
    ? stampText(scheduledStart, venueTimeZone(meta), {
        timeZoneLabel: venueTimeZoneLabel(meta),
      }).replace(/(\d{2}:\d{2}):\d{2}/, '$1')
    : '';
  const headline = first
    ? `Next race: ${first.title || 'To be confirmed'}`
    : (waiting.headline || 'Waiting for the next race');
  // Older and current producers may carry the same fallback in both fields.  Headline and panel are
  // two editorial slots, not two opportunities to draw the same sentence; let the headline own it
  // when no upcoming programme gives the panel distinct content.
  const message = typeof waiting.message === 'string' ? waiting.message.trim() : '';
  const distinctMessage = !!message
    && message.toLocaleLowerCase() !== headline.trim().toLocaleLowerCase();
  panel.hidden = !!recorded && !programme.length && !distinctMessage;
  const panelMarkup = () => {
    if (phase === 0 && first) {
      const teams = (first.teams || []).join('  v  ');
      const startStatus = scheduledStartText
        ? `Scheduled start ${scheduledStartText}`
        : 'Waiting for the start';
      const detail = [teams, startStatus].filter(Boolean).join('  ·  ');
      return `<div class="wc-next"><span class="race">${escapeHtml(first.title || 'Next race')}</span>` +
        `<span class="teams">${escapeHtml(detail)}</span></div>`;
    } else if (programme.length) {
      return `<div class="wc-list">${programme.map((r, index) =>
        `<div class="wc-row"><span class="n">${index + 1}. ${escapeHtml(r.title || 'Next')}</span>` +
        `<span class="t">${escapeHtml((r.teams || []).join(' v ') || 'Teams to be confirmed')}</span></div>`).join('')}</div>`;
    }
    return distinctMessage ? escapeHtml(message) : '';
  };
  if (stableChanged) {
    el._waitingStableKey = stableKey;
    el.querySelector('.wc-event').textContent = recorded && !waiting.singleLine ? waiting.eventTitle : '';
    const brandEl = el.querySelector('.wc-brand');
    const brandAsset = presentationAssetURL(brand.asset);
    brandEl.innerHTML = brandAsset
      ? `<img src="${escapeHtml(brandAsset)}" alt="${escapeHtml(waiting.eventTitle || 'Event logo')}">`
      : '';
    el.querySelector('.wc-head').textContent = headline;
    el.querySelector('.wc-sub').textContent = waiting.location || '';
  }
  const panelKey = `${phase}|${waiting.message || ''}|${programmeKey}`;
  if (el._waitingPanelKey !== panelKey) {
    el._waitingPanelKey = panelKey;
    const outgoing = panel.querySelector('.wc-panel-view.current');
    // Do not measure either DOM tree here. A synchronous geometry read forces layout of the complete
    // 1920×1080 composition inside the render loop; at the absolute 16-second phase boundary that
    // blocked the Stockholm pan for 400–680 ms. Row height is part of this component's CSS contract,
    // so the target is known without inspecting layout and the shell can still resize smoothly.
    const nextPanelHeight = phase === 0 && first ? 56
      : (programme.length ? Math.max(56, 18 + programme.length * 42) : (distinctMessage ? 56 : 0));
    panel.style.height = `${nextPanelHeight}px`;
    const incoming = document.createElement('div');
    incoming.className = outgoing ? 'wc-panel-view enter' : 'wc-panel-view current';
    incoming.innerHTML = panelMarkup();
    panel.appendChild(incoming);
    if (outgoing) {
      // Two animation frames establish the enter state without a forced style/layout read. Opacity
      // and transform then stay on the compositor while the panel shell animates its known height.
      requestAnimationFrame(() => requestAnimationFrame(() => {
        incoming.classList.remove('enter');
        incoming.classList.add('current');
        outgoing.classList.remove('current');
        outgoing.classList.add('leave');
        setTimeout(() => outgoing.remove(), 1400);
      }));
    }
  }
  if (stableChanged) {
    const partners = el.querySelector('.wc-partners');
    partners.innerHTML = sponsors.map((s) => {
      const name = escapeHtml(s.name || 'Partner');
      return `<div class="wc-partner" aria-label="${name}"></div>`;
    }).join('');
    // Use the very same transparent monochrome painter as the start and finish credits.  This
    // avoids treating the holding slate as a second, subtly different logo system and makes a
    // legacy white-backed WebP look like a clean light-on-dark mark without inventing artwork.
    [...partners.children].forEach((host, index) => {
      const sponsor = sponsors[index] || {};
      const mark = {
        name: sponsor.name || 'Partner',
        // The event may nominate a dedicated transparent source for this compact slate.  This
        // keeps a low-resolution board export (or its white artboard) from being enlarged here.
        // Other programme surfaces remain entirely governed by assetLight/assetDark.
        assetLight: sponsor.assetHolding || sponsor.assetLight || sponsor.asset || '',
        assetDark: sponsor.assetHolding || sponsor.assetDark || sponsor.asset || '',
        panel: sponsor.panel || 'light',
        holdingKeyColour: sponsor.holdingKeyColour,
        holdingKeyTolerance: sponsor.holdingKeyTolerance,
      };
      if (!mark.assetLight && !mark.assetDark) {
        host.textContent = mark.name;
        return;
      }
      // Some event-supplied holding assets are already transparent vector marks. Keep those in
      // their native form rather than rasterising a white-on-transparent logo through a generic
      // colour-key pipeline. This is an explicit event declaration, not a logo-specific exception.
      if (sponsor.holdingRender === 'native') {
        const image = document.createElement('img');
        image.className = 'wc-partner-native';
        image.src = presentationAssetURL(mark.assetLight);
        image.alt = mark.name;
        image.addEventListener('load', () => {
          const desiredInkH = 44;
          // The programme composition is always authored at 1920×1080 and scaled as one object.
          // Viewport-derived logo sizes made the same slate change hierarchy in a small preview.
          const maxCssW = 188;
          const ratio = image.naturalWidth / Math.max(1, image.naturalHeight);
          let cssH = desiredInkH;
          let cssW = ratio * cssH;
          if (cssW > maxCssW) { cssW = maxCssW; cssH = cssW / Math.max(ratio, 0.01); }
          image.style.width = `${cssW.toFixed(1)}px`;
          image.style.height = `${cssH.toFixed(1)}px`;
        }, { once: true });
        host.appendChild(image);
        return;
      }
      const painter = partnerSurfaceCanvas([mark], {
        proofScale: visualTheme ? 4 : null,
        panel: 'dark', cells: 1, kicker: false, transparent: true, monochrome: true,
        // A compact 3:1 canvas keeps the visible lock-up large on the holding slate.  The old
        // 5:1 source canvas was appropriate for a long gate apron, but turned every sponsor into
        // a postage stamp when the slate correctly wrapped them into rows.
        // The card is captured at HD/retina resolution.  Build this small offscreen texture at
        // four times its on-picture resolution, then downsample it into the visible crop; this
        // preserves fine type such as Gransegel instead of scaling a 100-pixel raster upward.
        wPx: 768, hPx: 256,
      });
      // The common painter deliberately keeps generous clear space around a mark: that is right
      // for a rink or gate, but wrong for a compact holding slate.  Copy only the painted logo
      // rectangle into a presentation canvas.  The CSS can then give every partner the same
      // visible height without retaining supplier-export margins as invisible, oversized cells.
      const visibleMark = document.createElement('canvas');
      visibleMark.setAttribute('role', 'img');
      visibleMark.setAttribute('aria-label', mark.name);
      host.appendChild(visibleMark);
      const fitVisibleMark = () => {
        const layout = painter.layout && painter.layout.logo;
        if (!layout || !(layout.h > 0)) return;
        const pad = 3;
        const sx = Math.max(0, Math.floor(layout.x - pad));
        const sy = Math.max(0, Math.floor(layout.y - pad));
        const sw = Math.min(painter.canvas.width - sx, Math.ceil(layout.w + 2 * pad));
        const sh = Math.min(painter.canvas.height - sy, Math.ceil(layout.h + 2 * pad));
        visibleMark.width = Math.max(1, sw);
        visibleMark.height = Math.max(1, sh);
        const g = visibleMark.getContext('2d');
        g.clearRect(0, 0, visibleMark.width, visibleMark.height);
        g.drawImage(painter.canvas, sx, sy, sw, sh, 0, 0, visibleMark.width, visibleMark.height);
        // The slate is read at broadcast distance: visible ink, not the original artboard,
        // receives a common cap height. Wide wordmarks are constrained only by their own column.
        const desiredInkH = 44;
        const maxCssW = 188;
        let cssH = desiredInkH;
        let cssW = visibleMark.width * cssH / visibleMark.height;
        if (cssW > maxCssW) { cssW = maxCssW; cssH = visibleMark.height * cssW / visibleMark.width; }
        visibleMark.style.width = `${cssW.toFixed(1)}px`;
        visibleMark.style.height = `${cssH.toFixed(1)}px`;
      };
      fitVisibleMark();
      painter.onReady(fitVisibleMark);
    });
  }
  el.classList.add('show');
}

// The FIRST bind is not a hand-over. `onRaceChange` forces `curIndex = -1`, so `curIndex === -1`
// cannot tell "the scene has never been built" from "the next race just went on air" — and the
// difference decides whether the drone cuts or flies. A one-way latch answers it.
let sceneBound = false;
// A capture RESTORE asked for the scene to be re-bound — it is not a race change. `setDirState`
// forces the rebind by clearing `curIndex`, which the frame loop below could only read as "the race
// on screen changed" and answered with a hand-over that was never happening: in a single-race
// recording there is no other race to fly to, and the transition then owned the camera for the whole
// film. Distinguished rather than inferred, because the two look identical from `curIndex` alone.
let forceRebind = false;
// A race waiting for the drone to get high enough to be swapped in beneath it (see beginHandover).
let pendingRace = null;
// A live header replaces its feed buffers immediately. Keeping the outgoing scene until a climb has
// completed would therefore leave its boats on the last sampled positions while the new race's audio
// and race card already advance. Live hands-over swap the fresh, seeded race at once; the same drone
// transition then settles and descends over moving boats. Recorded programmes retain the scenic swap.
let liveRaceSwap = false;
let discardCommentaryAfterResume = false;
let programmeIdleActive = false;

// One rendered frame at an explicit clock step — shared by the live rAF loop and the deterministic
// capture stepper (which feeds a fixed dt per frame so the output is reproducible and resumable).
function renderFrame(dtMs, speedMul) {
  if (hybridClock) {
    director.seek(races[0].meta.trackStartUtcMs + hybridClock.sample(dtMs)*1000);
    speedMul=1;
  }
  const d = director.tick(hybridClock || excerptPreparing ? 0 : dtMs, speedMul);
  const programmeIdle = !!(d.race && d.race.meta && d.race.meta.idle);
  const enteringProgrammeIdle = programmeIdle && !programmeIdleActive;
  programmeIdleActive = programmeIdle;
  // A programme hold is an editorial boundary, not the tail of the previous race. Stop any neural
  // clip or browser utterance immediately so a delayed course guide cannot leak over the waiting
  // picture. The waiting bed and environmental ambience use independent audio lanes below.
  if (enteringProgrammeIdle) {
    stopVoice();
    pendingProgrammeReturnEvent = null;
    requiredHandoverIntroUnit = null;
    requiredCourseGuideUnit = null;
    courseGuideSpeechAnchor = null;
    courseGuideSpeechStarts = new Map();
    resetCountdownDelivery();
    resetStartSignalToneDelivery();
  }
  if (discardCommentaryAfterResume) {
    // The only truthful line after a hidden interval is one about the picture now on screen. Retire
    // every old due unit in one assignment; the normal fresh-only scheduler handles later events.
    spokenUntil = d.cursorSec;
    discardCommentaryAfterResume = false;
  }
  activeProgrammeCursorSec = d.cursorSec;
  neuralTtsOnly = !!(d.race && d.race.meta && d.race.meta.neuralTtsOnly);
  updateStartSignalTones(d);
  if (d.index !== curIndex) {           // race changed on screen
    const previousIndex = curIndex;
    const restoring = forceRebind;      // …or a capture restored its state; see `forceRebind`
    forceRebind = false;
    if (previousIndex >= 0 && !restoring) releaseProgrammeMediaForRaceChange();
    // A finite playlist is allowed to return to the SAME waiting card and music asset on its next
    // lap.  `waitingMusicEndedHoldKey` protects a late live snapshot during one hand-over; carrying
    // it across an authoritative director segment change suppressed every later hold forever.
    if (previousIndex >= 0 && d.race && d.race.meta && d.race.meta.idle) {
      waitingMusicEndedHoldKey = '';
      waitingMusicAutoplayBlocked = false;
    }
    curIndex = d.index;
    if (!restoring) {
      courseGuideSpeechAnchor = null;
      courseGuideSpeechStarts = new Map();
      resetCountdownDelivery();
      resetStartSignalToneDelivery();
      // Segment render-health counters at the same authoritative transition that binds a new race.
      // A capture restore rebinds the same race and deliberately does not reset this telemetry.
      beacon.beginRace((d.race && d.race.meta && (d.race.meta.raceName || d.race.meta.id)) || `race-${d.index}`);
      raceOpeningSourceSec = null;
      // Do not time the incoming identity from its historical coverage start. A race selected
      // during its final pre-start minute must still receive the same readable card as an early join.
      raceCardPresentation = ((d.race && d.race.meta && d.race.meta.idle)
        || !shouldStartSwitchRelativeRacePresentation({
          capture: CAPTURE, replay: !!hybridClock, previousRaceIndex: previousIndex, restoring,
        })) ? null : {
        raceIndex: d.index,
        shownAtSec: d.cursorSec,
        shownAtClockSec: racePresentationClockSec(d),
        sourceSec: null,
        cardTitle: racePresentationTitle((d.race && d.race.meta) || {}),
      };
    }
    if (!sceneBound || restoring) {
      scene.setRace(d.race); sceneBound = true; handoverPresentationReady = true;
    } else {
      // A HAND-OVER, flown as one continuous shot: the drone climbs to the wide look-down pose
      // first, and the race is swapped in beneath it at altitude (below), behind the full-frame race
      // card. Swapping here instead would pop one fleet out and another in at eye level — which is
      // what a race change looked like for as long as the picture froze through it anyway.
      scene.beginHandover();
      // Keep the established picture up while the incoming race is named.  An immediate live swap
      // made a header arrival look like an unexplained cut, especially when browser audio was late.
      pendingRace = d.race;
      liveRaceSwap = false;
      handoverPresentationReady = false;
    }
    // Retire unsaid material from the old race BEFORE building the new queue.  Doing this afterwards
    // used to clear the new race's opening from the priority queue, which made the card appear
    // without its spoken identification.
    finishCurrentVoiceBeforeRaceChange();
    speakUnits = buildSpeakUnits(d.race.events, d.race);   // group split-comment parts into contiguous units
    builtUnitsLen = d.race.events.length;
    seedRecordedSpeechTiming(d.race, d.index);
    // skip lines strictly BEFORE the join, but keep one at the join second (so the welcome at
    // race-second 0 still plays — `e.tSec > spokenUntil` is strict).
    const courseOpening = speakUnits.find((u) => u.parts.some(isCourseGuideOpening));
    requiredHandoverIntroUnit = null;
    requiredCourseGuideUnit = courseOpening || null;
    // A late/live hand-over can legitimately arrive without the historical `race_open` beat (for
    // example after the bounded coverage window has already pruned it). The spoken/card gate then
    // has nothing that can ever release it. Leaving it false holds `pendingRace` forever: the drone
    // stays in its Stockholm-wide climb until the frame backstop expires, then the old fleet freezes.
    // With no identifying beat available there is nothing honest to wait for, so let the seeded live
    // race replace the outgoing scene as soon as the camera reaches its ordinary hand-over height.
    handoverNarrationLock = false;
    handoverIntroInProgress = null;
    const opening = armHandoverOpening(d);
    if (!opening) handoverPresentationReady = true;
    // Queue the one current-race identity directly, but retire every other historical beat. A
    // viewer joining in pre-start needs the race name, not a catch-up burst of old course narration.
    spokenUntil = d.cursorSec - 1;
  } else if (d.cursorSec < spokenUntil - 1) {
    // cursor rewound on the SAME race (the director starting a fast replay, or a manual seek-back)
    // — re-arm the spoken cursor so commentary plays through the replay instead of staying silent.
    spokenUntil = d.cursorSec - 1;
    courseGuideSpeechAnchor = null;
    courseGuideSpeechStarts = new Map();
    resetCountdownDelivery();
    stopVoice();
  }
  if (d.race.events.length !== builtUnitsLen) {   // live: new commentary streamed in → refresh the units
    speakUnits = buildSpeakUnits(d.race.events, d.race);
    builtUnitsLen = d.race.events.length;
    armHandoverOpening(d);
  }
  // Do not accumulate a silent commentary backlog during a hold. Only events that arrive after the
  // next race has actually taken the programme may become eligible for speech.
  if (programmeIdle) {
    spokenUntil = d.cursorSec;
    requiredHandoverIntroUnit = null;
    requiredCourseGuideUnit = null;
    pendingPriorityUnit = null;
  }
  // …and the swap itself, once the drone is wide overhead. Holding the outgoing fleet for the second
  // or so the climb takes retains the bound scene's last boat and guidance state. The scene
  // accepts only camera/world drawing while pendingRace is set, so reused hull IDs and a mutable
  // live feed cannot apply the incoming race's telemetry before the visual swap.
  if (pendingRace && scene.handoverReady() && handoverPresentationReady) {
    scene.setRace(pendingRace); pendingRace = null;
  }
  // Tracking can continue after the last verified finish, sometimes with
  // unrelated positions from a subsequent activity on the same water. The
  // race picture must never follow that data. Keep the real-time editorial
  // clock (winner card, recap and hand-over) running, but freeze the on-water
  // state at the last boat's recorded finish. This is deliberately based on
  // `maxFinishSec`, not the winning boat, so every finisher remains visible
  // until the race is genuinely complete.
  const presentationSnapshot = presentationSnapshotAt(d.race.meta,d.cursorSec,d.race.result?.maxFinishSec,
    {awaitingLiveResult: director.live});
  const pictureSec = presentationSnapshot?.sourceTrackSec ?? reviewPictureSec(d.cursorSec, d.race.result?.maxFinishSec, d.race.meta, d.race.presentationObservations);
  const sampledState = d.race.stateAt(pictureSec);
  // Legacy feeds hold the finish; an explicit review may retain later observed positions. The
  // scene also uses `state.t` for its winner-view orbit, water, cloth and other continuous motion;
  // handing it the sampled finish second stopped the complete 3D rendering dead while independent
  // onboard decoders correctly kept playing through the result hold.  Keep the measured geometry
  // at the finish and let the programme clock continue to drive the living picture into hand-over.
  const state = presentationSnapshot ? presentationSnapshotState(sampledState,presentationSnapshot)
    : (sampledState && (pictureSec !== d.cursorSec || d.race.windAuthority))
    ? { ...sampledState, t: d.cursorSec }
    : sampledState;
  return withRecordedProgrammeFrame({scene,race:d.race,pictureSec,cursorSec:d.cursorSec,pendingRace,awaitGeometry:CAPTURE},state,(state)=>{
  // Sample the authoritative wind before advancing the scene. `setWind` stores a target; the scene
  // follows it continuously inside `update`, so no graphics receive a one-hertz direction step.
  const pictureWind = d.race.windAt ? d.race.windAt(pictureSec) : null;
  // The outgoing scene remains bound during the handover climb/narration hold.
  // Incoming context must wait for the same scene swap as its course and fleet.
  if (!pendingRace && scene.feed === d.race && pictureWind) scene.setWind(pictureWind.fromDeg, pictureWind.kts, pictureWind);
  // Place marks and rebuild their graphics before editorial focus and scene visibility/camera
  // updates consume them. A post-update rebuild would show an unqualified, one-frame-old course.
  // Recorded exports and hybrid playback share causal source-time mark placement.
  if (!pendingRace && scene.feed === d.race) scene._liveClearance?.activate?.(pictureSec);
  if (!pendingRace && scene.feed === d.race && d.race.marksAt) scene.updateMarks(d.race.marksAt(pictureSec), dtMs, pictureSec, {recorded:CAPTURE || !!hybridClock});
  // Freeze the verified bow-front reading at the deciding finish.  Do not use result.marginM here:
  // that is an internal course-progress difference and is not the on-water metric labelled to viewers.
  const _stx = state && state.standings;
  if (_stx) {
    const margin=(_stx.winner && d.race.result && d.race.result.displayMarginM != null)
      ? d.race.result.displayMarginM : null;
    if(Object.isFrozen(_stx)) {
      if(_stx.marginDisplayFreezeM!==margin)throw Error('Programme margin differs from its verified frame');
    } else _stx.marginDisplayFreezeM=margin;
  }

  // The final minute and the gun are a hard editorial boundary.  A delayed course walk or boat
  // presentation is stale once this window begins: retaining either its microphone or its camera
  // hides the only start the race will have.  Retire only those structural pre-start units; live
  // tactical commentary remains eligible and the independently mixed countdown keeps its clock.
  const startSequenceActive = mainStartCameraActive(d.cursorSec, d.race.gunSec);
  if (startSequenceActive) {
    // Course and individual-boat tours are stale now, but race identity is not: a late switch in
    // the final minute must still tell viewers which race and teams they are about to watch.
    const prestartUnit = (unit) => unitHasCourseGuide(unit) || unitHasBoatIntro(unit);
    requiredCourseGuideUnit = null;
    if (prestartUnit(pendingPriorityUnit)) pendingPriorityUnit = null;
    if (prestartUnit(suspendedUnit)) { suspendedUnit = null; suspendedPartIdx = 0; }
    if (prestartUnit(curUnit)) stopVoice();
    activeBoatIntroUnit = null;
    activeBoatIntroDevice = null;
    // Audio starting the identity, or the card's five-second readable fallback, releases the scene
    // swap. Do not bypass that gate merely because the start camera has taken visual priority.
  }

  // Pre-start boat presentation: zoom the camera onto the boat currently being introduced. Driven
  // by the active `boat_intro` event so it tracks the speaker; the focus is held for up to one dwell
  // (20 s) after each intro, then released back to the fleet cinematic.
  // NOT mode-gated: the hold is measured in RACE seconds, so it is correct at any replay speed, and
  // the off-season loop presents finished races as 'REPLAY' — gating this on LIVE left the whole
  // off-season show (and every fast-replay join) without presentations, camera or a winner.
  //
  // The hold ENDS at the next boat's intro. A race the broadcast joined late compresses the line-up
  // so every boat still gets presented (`score_race.build_prestart_script`), and at a five-second
  // dwell a flat twenty-second hold would leave the camera on the first boat while the Caller
  // introduced the other three.
  // The speech queue may have overrun the authored course timings. Do not allow a later timeline
  // boat cue to tear down that structural guide while one of its chapters still owns the mic.
  const measuredProgrammeSchedule = recordedCommentarySchedule(d.race);
  const recordedProgrammeActive = recordedPictureProgrammeActive(d.race, RECORD_LAYOUT || !!hybridSpec);
  // Deterministic frame capture never plays the browser speech queue: its measured programme audio
  // is built and muxed separately. Without a recorded schedule, treating an unplayed browser unit
  // as "still queued" leaves the opening course camera authoritative for the entire race. That can
  // put the completed route arrow and its overview camera over live racing hundreds of seconds
  // later. In capture mode the authored course interval is the bounded fallback until the recorder
  // attaches its measured schedule; only an audible browser session may extend it from queue state.
  const courseGuideSpeechQueued = !CAPTURE && !recordedProgrammeActive &&
    [requiredCourseGuideUnit, pendingPriorityUnit, curUnit, suspendedUnit].some(unitHasCourseGuide);
  const recordedCourseGuidePending = recordedProgrammeActive && measuredProgrammeSchedule.some((item) =>
    recordedPlacementPictureEvent(d.race, item)?.courseGuide
      && Number(item.endSec) + 12 > d.cursorSec);
  let focusDev = startSequenceActive ? null
    : (recordedBoatIntroDevice(d.race, d.cursorSec) || activeBoatIntroDevice);
  // The camera may travel to the next roster boat before its name/PiP appear. That silent pre-roll
  // is essential after a course fly-through; do not reuse it for overlays or speech.
  let cameraFocusDev = startSequenceActive ? null
    : (recordedBoatIntroCameraDevice(d.race, d.cursorSec) || focusDev);
  if (!cameraFocusDev && !courseGuideSpeechQueued && !recordedProgrammeActive && !CAPTURE) {
    const ups = d.race.eventsUpTo(d.cursorSec);
    for (let i = ups.length - 1; i >= 0; i--) {
      if (ups[i].type === 'boat_intro') {
        const next = d.race.events.find((e) => e.type === 'boat_intro' && e.tSec > ups[i].tSec);
        const hold = Math.min(20, next ? next.tSec - ups[i].tSec : 20);
        if (d.cursorSec - ups[i].tSec < hold) {
          focusDev = ups[i].deviceId;
          cameraFocusDev = ups[i].deviceId;
        }
        break;
      }
    }
  }
  // Pre-start cinematic: a `cam` directive (welcome/venue -> zoom-out, course line -> flythrough)
  // drives a scripted camera over the arena and course until the boat presentations take over.
  let cine = null;
  if (!cameraFocusDev) {
    const evs = d.race.events;
    for (let i = evs.length - 1; i >= 0; i--) {
      const e = evs[i];
      const fixedCoursePreRoll = ['fixed', 'calm'].includes(COURSE_CAM) && e.cam === 'course'
        && e.tSec > d.cursorSec
        && e.tSec - d.cursorSec <= FIXED_COURSE_CAMERA_PREROLL_S;
      if (e.tSec > d.cursorSec && !fixedCoursePreRoll) continue;
      // Older feeds also assigned the conversational handoff a course camera.
      if (e.rie?.kind === 'generated_prestart_handover') {
        if (e.tSec > d.cursorSec || courseGuideSpeechQueued || recordedCourseGuidePending) continue;
        break;
      }
      // An over-running guide remains the current programme even after the authored boat-intro
      // timestamps have passed. Search through those later cues for the guide camera until its
      // ordered speech has drained; otherwise the first late intro removes the course picture.
      if (e.type === 'boat_intro') {
        if (courseGuideSpeechQueued || recordedCourseGuidePending) continue;
        break;
      }
      if (e.cam) {
        let t1 = d.race.gunSec != null ? d.race.gunSec : e.tSec + 12;
        for (let j = i + 1; j < evs.length; j++) {
          if (evs[j].cam || evs[j].type === 'boat_intro') { t1 = evs[j].tSec; break; }
        }
        // An EXPLICIT bound wins over "until something else happens": the cruise tour's skyline
        // breather (`cam: "venue"` + `camUntilSec`) has no gun and no next cam event to end it,
        // so without this the one venue cue would own every quiet moment for the rest of the show.
        t1 = boundedCameraCueEnd(e, t1);
        // Course-walk CHAPTERS: every course beat carries the path-fraction range it describes
        // (courseFrac) — collect [{t, tEnd, f}] so the flythrough camera shows exactly the slice of
        // the course each spoken beat covers (speech and picture stay in step).
        let chapters = null;
        let courseGuideDelayS = 0;
        if (e.cam === 'course' && e.courseFrac) {
          const authoredPlan = Array.isArray(e.courseGuidePlan) ? e.courseGuidePlan.filter((chapter) =>
            chapter && Number.isFinite(chapter.offsetS) && Number.isFinite(chapter.durationS)
              && Array.isArray(chapter.courseFrac)).map(chapter => recordedProgrammeActive
                ? measuredCourseChapter(chapter, e.tSec, measuredProgrammeSchedule) : chapter) : [];
          if (authoredPlan.length) {
            // The producer knows the whole course before the first sentence airs.  Live events after
            // this one still arrive only at their spoken timestamps.  The schedule is therefore a
            // route MAP, not a licence for the picture to run ahead of delayed audio: expose a
            // chapter only once its own sentence has actually begun.  The current route tip holds
            // at the named mark until the next audible phrase starts. This also makes a cache miss
            // impossible to create the observed permanent one-leg lead.
            const started = authoredPlan.map((chapter) => {
              const sourceT = e.tSec + chapter.offsetS;
              const actualT = courseGuideSpeechStarts.get(sourceT) ??
                ((CAPTURE && !recordedProgrammeActive && d.cursorSec >= sourceT) ? sourceT : null);
              if (!Number.isFinite(actualT)) return null;
              return { t: actualT, tEnd: actualT + Math.max(0.1, chapter.durationS),
                       spokenEnd: actualT + Math.max(0.1, chapter.durationS),
                       sourceT, f: chapter.courseFrac };
            }).filter(Boolean);
            // Once a following sentence starts, let the preceding camera motion meet it exactly.
            // If speech was late, the route simply held at the mark during the gap.
            for (let k = 0; k + 1 < started.length; k++) started[k].tEnd = started[k + 1].t;
            chapters = started;
            if (!chapters.length) {
              // Before the opening voice is confirmed, retain one bounded visual fallback. The
              // trusted production player normally replaces this immediately with the measured
              // start above; a broken audio device cannot freeze the entire broadcast forever.
              const delay = courseGuideVisualDelay(e.tSec, d.cursorSec);
              const first = authoredPlan[0];
              const t = e.tSec + delay;
              chapters = [{ t, tEnd: t + Math.max(0.1, first.durationS), spokenEnd: t,
                            sourceT: e.tSec, f: first.courseFrac }];
            }
          } else {
            // Compatibility with recorded and external feeds produced before courseGuidePlan.
            chapters = [{ t: e.tSec, f: e.courseFrac, spokenEnd: courseGuideSpeechEnd(e, evs) }];
            for (let j = i + 1; j < evs.length; j++) {
              const e2 = evs[j];
              if (e2.cam || e2.type === 'boat_intro') break;
              // a long beat is emitted as several sub-events with the SAME slice — one chapter, not two
              if (e2.courseGuide && e2.courseFrac && String(e2.courseFrac) !== String(chapters[chapters.length - 1].f)) {
                chapters.push({ t: e2.tSec, f: e2.courseFrac, spokenEnd: courseGuideSpeechEnd(e2, evs) });
              }
            }
            for (let k = 0; k < chapters.length; k++) {
              // Chapters meet at their editorial hand-off, not at the end of the preceding spoken
              // sentence.  Speech commonly completes a second before the next sentence begins; using
              // its end as the camera endpoint made the drone and route arrow pause at EVERY rounding.
              // Let the current move use that small interval to continue smoothly into the next leg.
              // The final chapter still ends with its own speech, before the separate full-course view.
              chapters[k].tEnd = k + 1 < chapters.length ? chapters[k + 1].t : chapters[k].spokenEnd;
            }
          }
          // The route may have a final explanatory line (for example, the starboard-hand rounding)
          // that shares the last route fraction.  It is still one course-guide voice, even though it
          // is not another camera chapter. Hold the completed overview only AFTER that final line,
          // rather than letting it disappear while the analyst is still concluding the walk.
          const guideEvents = evs.slice(i).filter((candidate) => candidate.courseGuide);
          const streamedGuideEnd = Math.max(...guideEvents.map((candidate) =>
            courseGuideSpeechEnd(candidate, evs)));
          const authoredGuideEnd = Number.isFinite(e.courseGuideEndOffsetS)
            ? e.tSec + e.courseGuideEndOffsetS : streamedGuideEnd;
          let courseGuideEnd = Math.max(streamedGuideEnd, authoredGuideEnd);
          if (authoredPlan.length && courseGuideSpeechStarts.size) {
            const startedEnds = guideEvents
              .filter((candidate) => courseGuideSpeechStarts.has(candidate.tSec))
              .map((candidate) => courseGuideSpeechStarts.get(candidate.tSec) +
                estimatedSpeechSeconds(candidate));
            const allStarted = guideEvents.every((candidate) =>
              courseGuideSpeechStarts.has(candidate.tSec));
            // Do not reveal the completed overview while the concluding course-guide lines are
            // still waiting for the microphone. The large finite hold is recomputed every frame and
            // disappears as soon as all phrases have actually begun.
            courseGuideEnd = allStarted ? Math.max(...startedEnds) : d.cursorSec + 3600;
          }
          // Keep a quiet overview long enough for the viewer to read the completed route. It remains
          // part of the single-voice course guide, so other commentary cannot cut across it.
          // A high overview is a real camera move from the low flyover, not a cut. Twelve seconds
          // gives the spring time to climb, settle and let the viewer read the whole traced route.
          const overviewHoldS = 12;
          // The opening line owns the first camera beat.  Its real audio start may lag the planned
          // programme time behind a hand-over or a neural-buffer request.  Shift the ENTIRE authored
          // walk by that measured delay: this keeps all chapter hand-offs, the moving route arrow and
          // the final overview internally aligned instead of only holding the first frame.
          courseGuideDelayS = courseGuideSpeechStarts.size
            ? 0 : courseGuideVisualDelay(e.tSec, d.cursorSec);
          if (courseGuideDelayS > 0 && !authoredPlan.length) {
            chapters = chapters.map((chapter) => ({
              ...chapter,
              t: chapter.t + courseGuideDelayS,
              tEnd: chapter.tEnd + courseGuideDelayS,
              spokenEnd: chapter.spokenEnd + courseGuideDelayS,
            }));
          }
          if (authoredPlan.length) {
            // The scene needs the COMPLETE plan from the opening frame to derive one physical arrow
            // speed. `chapters` itself intentionally contains only phrases whose audio has begun.
            chapters.motionPlan = authoredPlan.map((chapter) => ({
              f: chapter.courseFrac, durationS: Math.max(0.1, chapter.durationS),
            }));
          }
          t1 = courseGuideEnd + overviewHoldS + courseGuideDelayS;
          chapters.courseGuideEnd = courseGuideEnd + courseGuideDelayS;
          chapters.overviewHoldS = overviewHoldS;
        }
        // For the venue establishing shot, pass the centre->city bearing so the camera looks toward
        // the nearest town (derived from the course coordinates; see meta.venue).
        const venueMeta = d.race.meta && d.race.meta.venue;
        const cameraPreRollS = fixedCoursePreRoll ? FIXED_COURSE_CAMERA_PREROLL_S : 0;
        cine = { mode: e.cam, t0: e.tSec - cameraPreRollS + courseGuideDelayS, t1, lookBearingDeg: venueMeta ? venueMeta.cityBearingDeg : null,
                 courseCam: COURSE_CAM, chapters, overviewHoldS: chapters && chapters.overviewHoldS };
        break;
      }
    }
  }
  // The authored visual duration is an estimate; a neural voice may read the same sentence more
  // slowly. Keep the course editorial lock until the ordered speech queue has actually drained,
  // otherwise the last chapters fall back into the ordinary freshest-comment policy at cine.t1.
  if (cine && d.cursorSec >= cine.t1 &&
      !(cine.mode === 'course' && (courseGuideSpeechQueued || recordedCourseGuidePending))) cine = null;
  // Release the compact tour between crew portraits as soon as its measured hold ends.
  const guideEnd = d.race.meta?.programmeOpeningReview?.wholeCourseOverviewUntilTrackSec;
  if (cine?.mode === 'course' && Number.isFinite(guideEnd) && d.cursorSec >= guideEnd &&
      d.race.meta?.onboardPresentation !== 'drone-only' && rosterFleetAt(d.race.meta?.filmCameraEdition,d.cursorSec)) cine = null;
  const courseGuideActive = !startSequenceActive && !!(cine && cine.mode === 'course'
    && (d.cursorSec < cine.t1 || courseGuideSpeechQueued || recordedCourseGuidePending));
  // Authored calls frame the boats they're about, so the speaker and the zoom stay on the same pair.
  // Not mode-gated (see the boat-intro note above): the hold is race-relative, so the picture must
  // follow the words in a replay and in the off-season loop exactly as it does live.
  //
  // Resolved BEFORE the establishing shot below, because Part D.3 rule 1 says a line about specific
  // boats is honoured immediately — so the wide has to be able to see that a beat is framing, and it
  // could not when it was computed first.
  let focusGroup = null;
  let focusBeat = null;          // the beat that owns the framing — its shot and its mark travel with it
  {
    // Offline capture has a measured schedule for the rendered neural audio. It is authoritative:
    // source `tSec` describes race evidence, not necessarily the instant a busy microphone actually
    // begins the phrase. In an interactive/live programme the current speech lane is the equivalent
    // authority. Both paths keep named boats on picture while the viewer hears their name.
    const currentMicrophoneEvent = (spokenCaption || fallbackCaption)?.event || null;
    // Both offline capture modes mux the measured programme audio after rendering. `capture=1`
    // (frame capture) and `record=1` (real-time screencast) must therefore use the exact same
    // measured schedule for camera authority. Keying this only on CAPTURE left screencast pictures
    // on source-event/focusUntil timing while their final audio used delivered timing — a latent
    // picture/sound disagreement that no speech-placement audit alone could detect.
    const audible = recordedProgrammeActive && !LIVE_CAMERA_PROOF
      ? commentaryCameraSceneAt(recordedCommentarySchedule(d.race), d.cursorSec,
        // Retained picture subjects cannot change when a viewer selects translated captions.
        { race: d.race })
      : commentaryCameraLiveSceneAt(d.race.events, d.cursorSec, {
        // `endSec` is the latest telemetry already held locally. In live it is the producer
        // frontier; in the deterministic proof the helper's own 20-second cap recreates that view.
        knownThroughSec: d.race.endSec,
        activeEvent: currentMicrophoneEvent,
        race: d.race,
        textFor: lineFor,
      });
    if (audible) {
      focusBeat = audible;
    } else if (!recordedProgrammeActive || LIVE_CAMERA_PROOF) {
      // A recorded picture gap returns control to ordinary race direction. Source-time
      // speech or POI fallbacks must not silently introduce undeclared camera beats.
      const ups = d.race.eventsUpTo(d.cursorSec);
      for (let i = ups.length - 1; i >= 0; i--) {
        // A `poi` beat (the cruise tour's landmark / vessel visit) is a framing instruction about a
        // POINT rather than boats — it rides the same scan so the same hold/expiry rules govern it.
        const spokenBeat = commentaryCameraBeat(ups[i], d.race, lineFor(ups[i]));
        if (spokenBeat || ups[i].poi) {
          const focusActive = ups[i].focusUntilSec != null
            ? d.cursorSec <= ups[i].focusUntilSec
            : d.cursorSec - ups[i].tSec < (spokenBeat?.focusUntilSec != null
              ? Math.max(0, spokenBeat.focusUntilSec - ups[i].tSec) : 12);
          if (focusActive && (spokenBeat || ups[i].poi)) {
            focusBeat = spokenBeat || ups[i];
            break;
          }
          // A newer directive can have expired while an earlier, longer one is
          // still holding the same visual story. Continue looking rather than
          // dropping to a fleet shot simply because the last instruction seen
          // is no longer active.
        }
      }
    }
    focusGroup = (focusBeat && focusBeat.focus && focusBeat.focus.length) ? focusBeat.focus : null;
  }
  // A measured tactical/rules line with an explicit subject ends any roster-camera tail. The
  // roster PiP may linger briefly after an introduction in a quiet gap, but it cannot outrank the
  // pre-roll or audible interval of a later commentary scene. Otherwise the renderer can correctly
  // resolve the next subject group and still leave `focusDev` on the previously introduced hull.
  if (focusBeat && focusBeat.type !== 'boat_intro' && focusGroup) {
    focusDev = null;
    cameraFocusDev = null;
  }
  const courseGuideCameraActive = courseGuideOwnsCamera(courseGuideActive, focusBeat);
  // Countdown/start events deliberately carry no arbitrary subject pair: the subject is the entire
  // fleet at the line.  Materialise that group here so `line-engagement` reaches the scene instead
  // of being discarded by the ordinary "only beats with explicit focus" scan above.
  if (startSequenceActive) {
    focusGroup = mainStartCameraBoats(d.race.boatMeta);
    focusBeat = { shotType: 'line-engagement', markIndex: null };
  }
  // Periodic establishing shot (URL-gated): during live racing (not during a boat intro, the opening
  // cinematic, or while a beat is framing), every ESTABLISH.everyMs cut to the venue zoom-out for
  // ESTABLISH.holdMs so the viewer sees the whole course + the city, then spring back to the action.
  // t0/t1 are in race-seconds so the venue shot's progress (p) sweeps 0→1 across the hold window.
  //
  // `!focusGroup` is the rule-2 guard: "even between events the camera sits on live action, not an
  // arbitrary wide" (D.3). Without it a wall-clock timer could pull the picture off a rule call
  // mid-sentence — `_cine` outranks the focus branch in the renderer — which is exactly what it did.
  // `ambient: true` marks this as the one cinematic nothing said asked for, so `scene.js` can refuse
  // it independently rather than trusting this guard alone.
  if (ESTABLISH && d.mode === 'LIVE' && !cameraFocusDev && !cine && !focusGroup) {
    const gun = d.race.gunSec != null ? d.race.gunSec : 0;
    if (d.cursorSec > gun + 5) {                       // let the start play out before pulling wide
      const phaseMs = ((d.nowMs % ESTABLISH.everyMs) + ESTABLISH.everyMs) % ESTABLISH.everyMs;
      if (phaseMs < ESTABLISH.holdMs) {
        const t0 = d.cursorSec - phaseMs / 1000;
        cine = { mode: 'venue', t0, t1: t0 + ESTABLISH.holdMs / 1000, ambient: true,
                 lookBearingDeg: ESTABLISH.bearingDeg, courseCam: COURSE_CAM };
      }
    }
  }
  // After the full finish presentation, pull the camera out wide and raise the winning-boats gallery.
  // Not mode-gated: a replayed or off-season race reaches its finish too, and a race that ends
  // without presenting its winner reads as a broadcast that stopped rather than one that concluded.
  const res = d.race.result;
  // A preliminary team winner can be known while the other pair is still racing. Live results carry
  // an explicit null until the penultimate crossing, then the last crossing or bounded 15-second
  // tail. Older recorded feeds have no field and retain their max-finish/winner fallback.
  const presentationEnd = res && Object.prototype.hasOwnProperty.call(res, 'presentationEndSec')
    ? res.presentationEndSec
    : (res && Number.isFinite(res.maxFinishSec) ? res.maxFinishSec : res?.winnerSec);
  const authoritativePreliminary = !!(res && res.source === 'finish_detector' && res.winner);
  const won = !!(res && Number.isFinite(presentationEnd) && state.standings
    && (state.standings.winner || authoritativePreliminary) && d.cursorSec >= presentationEnd);
  // Resolve finish evidence before driving the 3D camera: the simultaneous finish camera needs the
  // renderer to frame the verified crossers and the finish line, rather than leaving a wide scene
  // beside a perfectly good line picture.
  const picturePolicy = d.race.meta?.onboardPresentation;
  const droneOnly = picturePolicy === 'drone-only';
  const filmEdition = d.race.meta?.filmCameraEdition;
  const preparedRoster = !won && !droneOnly && filmEdition ? rosterFleetAt(filmEdition,d.cursorSec) : null;
  const boatWindow = picturePolicy === 'boat-window' || !!preparedRoster;
  document.documentElement.classList.toggle('drone-only',droneOnly);
  const onb = won || droneOnly ? null : (d.race.onboardDirectiveAt ? d.race.onboardDirectiveAt(d.cursorSec) : null);
  const crewCamera = droneOnly || !filmEdition ? null : winningCrewCamera(filmEdition,res,d.cursorSec,d.race.events);
  const automaticFinishCamera = droneOnly || crewCamera ? null : finishCameraInsertAt(d, res, won);
  const finishCamera = automaticFinishCamera && filmEdition
    ? filmCameraShot(filmEdition,automaticFinishCamera,d.cursorSec) : automaticFinishCamera;
  const candidateShot = crewCamera || (!won && (onb || boatWindow) && filmEdition ? filmCameraShot(filmEdition,onb,d.cursorSec) : onb);
  const windowBounds = boatWindow && !crewCamera && candidateShot?.boatId && candidateShot.fullFrame !== false
    ? hullWindowBounds(candidateShot,d.race.onboardDirectives) : null;
  const inWindow = !windowBounds || (windowBounds.start <= d.cursorSec && d.cursorSec < windowBounds.end);
  const programmeShot = inWindow ? candidateShot : null;
  let pictureInsert = finishCamera || (programmeShot?.shotType === 'finish-camera' ? null : programmeShot);
  const finishFocus = finishCamera ? finishCameraFocusAt(res || {finishers:finishCamera.finishCrossings}, d.cursorSec) : [];
  const wideRace=scene.directedWideFull && !droneOnly && !won && !preparedRoster && !cine &&
    !scene._viewerCameraOverride && scene._camMode==='auto' && !['roster','tour-visit'].includes(focusBeat?.shotType);
  if(wideRace && !pictureInsert && inWindow) pictureInsert=continuousOnboard(d.race,d.cursorSec,
    focusGroup??[],$('bigShot')._dev);
  const sceneFocusGroup = finishFocus.length ? finishFocus : focusGroup;
  const sceneFocusShotType = finishFocus.length ? 'finish-line' : (focusBeat ? focusBeat.shotType : null);
  const sceneFocusMarkIndex = finishFocus.length ? finishCameraMarkIndex(d.race)
    : (focusBeat ? focusBeat.markIndex : null);
  const sceneFocusEditorialSceneId = finishFocus.length
    ? `finish:${Number(presentationEnd).toFixed(3)}`
    : (focusBeat ? focusBeat.editorialSceneId : null);
  // Monty Python foot gag (demo only): a `foot_drop` event drops the giant foot over the racing area and
  // CUTS to a pulled-back shot that frames the whole thing (it spans the racing-area width, ~400 m tall).
  // Not mode-gated, so it shows in the live show AND the recorded capture; the drop is race-timed, and
  // playFootDrop dedupes by tSec. FOOT_GAG_SECS bounds both the animation window and the special camera.
  const FOOT_GAG_SECS = 8;
  let footEv = null;
  {
    const ups = d.race.eventsUpTo(d.cursorSec);
    for (let i = ups.length - 1; i >= 0; i--) {
      if (ups[i].type === 'foot_drop') {
        if (d.cursorSec - ups[i].tSec < FOOT_GAG_SECS) footEv = ups[i];
        break;
      }
    }
  }
  const footCine = (footEv && !won) ? { mode: 'foot', t0: footEv.tSec, t1: footEv.tSec + FOOT_GAG_SECS } : null;
  // A boat-specific spoken beat always owns the picture.  In particular, a late-arriving
  // port/starboard or mark encounter must not be narrated over the pre-start course flyover just
  // because that authored camera cue is still active.  Once the beat ends the normal cinematic can
  // resume; while it is heard, the named boats are the only truthful subject.
  // A POINT visit (the tour's landmark / vessel beat) suppresses an ambient cinematic the same way
  // a boat-specific beat does: the named point is the only truthful subject while it is spoken of.
  const poiBeat = (!won && focusBeat && focusBeat.poi) ? focusBeat : null;
  // A declared finish-camera window starts its 3D approach well before the crossing.  It is a
  // verified evidence beat, so it outranks a lingering structural course-guide hold: the viewer
  // must never be left with a course overview beside the camera that proves the finish.
  const finishEvidenceOwnsCamera = finishFocus.length > 0;
  scene.setCinematic(cinematicForProgrammeFrame({
    won,
    focusDev: cameraFocusDev,
    courseGuideCameraActive: courseGuideCameraActive && !finishEvidenceOwnsCamera,
    cine,
    footCine,
    poiBeat,
    focusGroup: sceneFocusGroup,
  }));
  // Idle / waiting (no race armed, meta.idle): the scene runs its own dedicated high, steeply look-DOWN
  // slow orbit (setIdle) so the water fills the frame (no sky) and it pans — the director cinematics
  // weren't engaging in the lobby. Cleared the moment a real race is presented.
  scene.setIdle(!won && d.race.meta && !!d.race.meta.idle);
  const rosterFleet = courseGuideCameraActive ? null : preparedRoster;
  if (rosterFleet) cameraFocusDev = null;
  scene.setFocusBoat(won ? null : cameraFocusDev);
  // The shot and its mark come from the SAME beat that supplied the focus. A second scan used its
  // own hard-coded twelve-second window here, so it could return a different beat's framing than the
  // one whose boats were on screen — the picture and the words disagreeing by construction.
  scene.setFocusGroup((won || (courseGuideCameraActive && !finishEvidenceOwnsCamera)) ? null : (rosterFleet || sceneFocusGroup),
                      rosterFleet ? 'fleet' : sceneFocusShotType, rosterFleet ? null : sceneFocusMarkIndex, rosterFleet ? 'roster' : sceneFocusEditorialSceneId);
  // The cruise tour's point visit: dive to and hold on the beat's fixed lat/lon. The stand-off is
  // the PRODUCER's statement of what kind of thing is framed (a landmark vs a vessel). The
  // excursion's moving aim adds two more producer statements, both passed through untouched:
  // `poiBearingDeg` (TRUE compass bearing aim→camera, so the camera trails the flight looking
  // forward) and `poiSpeedMps` (the recall home-run's raised spring cap).
  scene.setPoiFocus((poiBeat && !courseGuideCameraActive && !finishEvidenceOwnsCamera)
    ? { lat: poiBeat.poi.lat, lon: poiBeat.poi.lon, distM: poiBeat.poiDistM,
        bearingDeg: poiBeat.poiBearingDeg, speedMps: poiBeat.poiSpeedMps } : null);
  const proofFinish = scene._proofWater ? proofFinishSequence(won,d.cursorSec,presentationEnd,res,state.standings?.boats) : null;
  scene.setFinishFraming(won, state.standings?.boats, d.cursorSec);
  scene.setWinnerView(won,proofFinish);
  // The 3D scene keeps running beneath a full-frame onboard or quad cut, but no world-space margin
  // measurement is meaningful over a real camera image. It is restored with the drone picture.
  scene.setMarginGizmoEnabled(!!hybridSpec || !(onb?.fullFrame || finishCamera?.fullFrame));
  if (footEv) scene.playFootDrop(footEv.tSec);
  // SpaceMouse: cycle mode on the puck button, then feed the latest axes. Done AFTER the authored
  // focus above so STEER/MANUAL override it; the scene ignores the puck in AUTO. No-op when unplugged.
  if (manualCam && manualCam.connected) {
    if (manualCam.takeButtonEdge()) cycleCamMode();
    scene.setPuck(manualCam.sample());
  }
  // Rink openings and contextual hulls must use the same picture tick. These known-position
  // non-competitors remain outside the scorer, camera-framing fleet and standings.
  const contextFleet = d.race.fleetContextAt ? d.race.fleetContextAt(pictureSec) : d.race.ghostsAt(pictureSec);
  const venueBriefing=!!hybridSpec && hybridCamera==='auto' &&
    d.race.meta.programmeOpeningReview?.enabled && pictureSec>=d.race.meta.programmeOpeningReview.startTrackSec &&
    pictureSec<d.race.meta.programmeOpeningReview.wholeCourseOverviewUntilTrackSec;

  if (!pendingRace && scene.feed === d.race) prepareLiveHullClearance(scene,pictureSec);
  if (!pendingRace && scene.feed === d.race) scene.updateFleetGhosts(contextFleet, dtMs);
  if (hybridSeekPending) { scene.resetCameraForUserSeek(); hybridSeekPending=false; }
  // Course and live-mark rebuilds above must finish before history reaches the new guide objects.
  if (CAPTURE) guidanceContinuation.applyAfterRebind(scene, {sourceSec: state.t, raceIndex: d.index});
  const updatedScene=scene.update(state, { advanceCaptureFrame: dtMs > 0, holdRacePicture: !!pendingRace });
  const finishFrame=()=>{
  const galleryRequested = !crewCamera && (scene._proofWater ? !!proofFinish?.gallery : won);
  const finishPresentation = visualTheme?.visualFollowup
    ? finishListAndVideoAt({raceType:d.race.meta?.raceType,
      result:res,cursorSec:d.cursorSec,presentationEndSec:presentationEnd,
      galleryRequested,sequentialTeam:visualTheme.finishPresentation === 'sequential'})
    : {showGallery:galleryRequested};
  updateFinishIdentityOverlay(d.race,scene._finishOccludedIdentities,finishPresentation);
  updateFinishListLayout(d);
  updateClosingResult($('closingResult'),d.race,d.cursorSec);
  if (!pendingRace && scene.feed === d.race) scene.updateAIS(d.race.aisAt(pictureSec), dtMs);   // AIS context vessels at the same cursor (Work item 3)
  // Resolve the end-of-race gallery before ambience. Its visible boat-camera frames are a real
  // programme source, independent of the ordinary PiP directive that ended with the race.
  const winnerGallery = updateWinnerGallery(d, !hybridSpec && !droneOnly && !boatWindow && finishPresentation.showGallery, res);
  // Resolve the camera insert before audio perspective. The 3D drone keeps moving underneath an
  // onboard cut, but it must not keep sounding like the microphone viewers can no longer see.
  const ambientWind = pictureWind;
  const seaState = (d.race.meta && d.race.meta.seaState) || {};
  const scenePerspective = scene.ambientAudioContext ? scene.ambientAudioContext(state) : {};
  const programmeSource = programmeCameraSource({
    directive: pictureInsert,
    virtualOnboard: scene._virtualOnboardTrace,
    finishCamera,
    winnerGalleryBoatIds: winnerGallery.visibleRaceBoatIds,
  });
  const ambientPerspective = programmeAmbientPerspective(scenePerspective, state, programmeSource);
  const venue = (d.race.meta && d.race.meta.venue) || {};
  marineAmbience.update({
    ...(ambientWind || {}),
    ...ambientPerspective,
    // The real gull field recording is deliberately sparse in both live and offline playback.
    // The race picture clock gives the WebAudio path the same deterministic call windows as the
    // captured programme mix, without inferring a sound change from a camera pan.
    programmeTimeSec: pictureSec,
    programmeCameraKind: programmeSource.kind,
    gustKts: ambientWind?.gustKts ?? d.race.meta?.windGustKts,
    waveHeightM: seaState.waveHeightM ?? d.race.meta?.waveHeightM,
    wavePeriodS: seaState.wavePeriodS ?? d.race.meta?.wavePeriodS,
    // Venue metadata can explicitly opt in/out. A known city bearing is the backward-compatible
    // indication that the producer has identified an urban skyline around the arena.
    urban: venue.ambientProfile === 'urban' ||
      (venue.ambientProfile !== 'natural' && Number.isFinite(Number(venue.cityBearingDeg))),
  });
  marineAmbience.setState({
    enabled: !hybridSpec && AMBIENCE_ON && !CAPTURE && !muted && playing
      // Waiting music owns the bed when it is genuinely audible. If its media element is missing,
      // blocked or failed, retain the camera-aware environmental sound instead of broadcasting
      // silence. A programme hold must never depend on a single optional audio asset.
      && (!programmeIdle || !waitingMusicIsAudible()),
    speechActive: programmeSpeechAudible || !!countdownAudio,
  });
  updateOverlays(d, state, won ? null : focusDev);
  // (The venue location is now spoken by the Caller as a normal call — no on-screen caption. The
  // meta.venue bearing is still used above to aim the establishing shot toward the nearest town.)
  // RIE onboard insert — the boats' own cameras. Three pictures, all planned by one director
  // (v3/rie/onboard_director.py) so they compete on one priority: a confirmed tack/gybe/rounding
  // puts THAT boat up; a quiet stretch with cameras puts them ALL up (the quad); with a single
  // camera it is the leading team's last boat, the one that decides a team race.
  //
  // The producer has already guaranteed the window never collides with speech — a quiet insert ends
  // the instant anyone says anything — so this only displays it; the commentary path is untouched.
  // The drone underneath keeps following the beat, so the picture is already back on the race when
  // the insert ends. Falls through to the presentation focus when there is no directive.
  // Historical programmes may carry an explicitly scheduled, evidence-indexed finish view; a live
  // result can instead arm the bounded fallback above as crossings arrive. They share one layout and
  // one composition rule, and neither is allowed to become a full-frame tour visit.
  // Keep the live programme moving through an unsupported exterior. Only an
  // admitted camera can take the screen, with its normal decode and clock gates.
  if(scene.renderer.domElement.dataset.pictureWithheld && !CAPTURE && !hybridSpec && !droneOnly && !won &&
      !scene._viewerCameraOverride && scene._camMode==='auto'){
    const alternate=isStrictPacketDirective(pictureInsert)?pictureInsert:
      continuousOnboard(d.race,d.cursorSec,focusGroup??[],$('bigShot')._dev);
    if(alternate) pictureInsert={...alternate,fullFrame:true,clearanceFallback:true};
  }
  // Analysis has exactly one optional camera surface. The source clock and
  // tactical presentation never depend on an onboard decoder being available.
  const time=d.cursorSec;
  const spectatorMode=!!hybridSpec && hybridCamera!=='auto';
  const establishing=venueBriefing;
  const editShot=hybridSpec && d.race.meta.replayDisplayEdition.shots.find(s=>s.start<=time && time<s.end);
  const roster=editShot?.role==='roster';
  const sceneHeld=!!scene.renderer.domElement.dataset.pictureWithheld;
  const followedBoat=hybridSpec && Object.hasOwn(d.race.boatMeta,hybridCamera) ? hybridCamera : null;
  const segments=(followedBoat ? d.race.meta.replayFollowSegments?.get(followedBoat) : d.race.meta.replayCameraSegments) || [];
  const active=segments?.find(p=>p.startSec<=time && time<p.endSec && (!followedBoat || p.boatId===followedBoat));
  const hasDeck=!!(hybridSpec && replayDeck && showOnboardInset && !establishing && (active || followedBoat));
  if(hasDeck){
    const id=followedBoat || active.boatId;
    const raw=followedBoat ? replayCameraTracks?.get(id) : null;
    const upcoming=segments.find(p=>p.startSec>time && p.startSec<time+1.6 && (!followedBoat || p.boatId===id));
    const bm=d.race.boatMeta[id];
    let label;
    if(id===editShot?.boat && ['start','finish'].includes(editShot.role)){
      label=editShot.role==='start'?'Start vessel':'Finish vessel';
    }else{
      const team=presentedTeam(d.race,{name:bm.teamName,teamId:bm.teamId});
      label=(sailingNationLabel({...team,nationCode:bm.nationCode})||team.name)+' '+boatDisplayText(d.race.meta,bm);
    }
    replayDeck.update(time,id,active,raw,upcoming,hybridClock,label,cameraDisplayRotationDeg(d.race.meta,id,CAMERA_DISPLAY_ROTATIONS));
  }else replayDeck?.hide();
  if(hybridSpec)pictureInsert=null;
  const nextOriginal=pictureInsert?.nextOriginal;
  if(nextOriginal) replayBytes.warm(new URL(nextOriginal.file,mediaBase).href,nextOriginal.outputSha256);
  const bigDev = pictureInsert ? pictureInsert.boatId : (won || droneOnly || boatWindow ? null : focusDev);
  updateBigShot(d, hybridSpec?null:bigDev, !!pictureInsert, pictureInsert); // live finish/onboard shot or presentation
  const windowPanel=$('bigShot');
  const anchored=boatWindow && !crewCamera && !pictureInsert?.clearanceFallback && pictureInsert?.boatId && windowPanel.classList.contains('full');
  windowPanel.classList.toggle('boat-window',!!anchored);
  const bounds = pictureInsert?.alternateSequence;
  windowPanel._boatWindowShot = anchored ? {
    boatId:pictureInsert.boatId, continuousOriginal:!!bounds, start:windowBounds?.start ?? pictureInsert.tSec, end:windowBounds?.end ?? pictureInsert.endSec,
  } : null;
  if(anchored){
    const pose=boatWindowTransform(d.cursorSec,windowPanel._boatWindowShot.start,windowPanel._boatWindowShot.end,
      scene.boatWindowAnchor(pictureInsert.boatId),!!bounds);
    windowPanel.style.setProperty('--boat-window-origin',pose ? pose.x+'% '+pose.y+'%' : '50% 50%');
    windowPanel.style.setProperty('--boat-window-scale',String(pose?.scale ?? 0));
  }
  const frame=$('frame');
  const layout=!establishing && !roster && (wideRace || scene.hybridViewer?.wideMoment || hasDeck) && !spectatorMode && !scene.fleetLocator?.viewerControlsCamera
    ? (scene.fleetLocator?.dockAmount>0?'split':'fleet') : '';
  if(layout) frame.dataset.wideTeamLayout=layout;
  else delete frame.dataset.wideTeamLayout;
  updateAdaptiveInsetLayout(d);
  // Apply the full-frame fade AFTER inset placement, whose reset intentionally clears PiP opacity.
  // The recorder compares this intended opacity with the browser's actual computed value.
  const strictPicture = isStrictPacketDirective(pictureInsert);
  if (strictPicture) refreshOnboardSourceVisibility($('bigShot'), d.cursorSec);
  const originalOpacity = strictPicture ? null : originalPictureOpacity(pictureInsert, d.cursorSec);
  window.__originalPictureReviewTrace = null;
  if (originalOpacity !== null) {
    const panel = $('bigShot');
    panel.style.transition = 'none';
    panel.style.opacity = String(originalOpacity);
    window.__originalPictureReviewTrace = {
      trackSec:d.cursorSec, boatId:pictureInsert.boatId, expectedOpacity:originalOpacity,
    };
  }

  windowPanel._replayDeck=hasDeck?replayDeck:null;
  const visibleCamera=visibleOnboardBoat(windowPanel,{
    includeInset:!!layout || !!hybridSpec,spectatorInset:!!hybridSpec,viewerOverride:!!(hybridSpec && hybridCamera!=='auto'),cameraMode:scene?._camMode});
  scene.fleetLocator?.setVisibleOnboardBoat(visibleCamera);
  const marker=$('onboardBoatMarker');
  if(marker){
    const anchor=(layout || hybridSpec) && visibleCamera && d.race.boatMeta[visibleCamera] && !windowPanel.classList.contains('full') &&
      !scene.renderer.domElement.dataset.pictureWithheld && scene.boatWindowAnchor(visibleCamera);
    marker.hidden=!(anchor && Math.abs(anchor.x)<1 && Math.abs(anchor.y)<1 && Math.abs(anchor.z)<1);
    if(!marker.hidden){
      marker.style.left=(anchor.x+1)*50+'%';
      marker.style.top=(1-anchor.y)*50+'%';
    }
  }

  // CRUISE tour furniture: the visited device's name plate + verification strip, and the camera
  // bias that parks the 3D subject beside (not behind) the tour's large right-side panel.
  updateTourPlate(won ? null : focusBeat);
  // A roster introduction and a live finish-camera insert both use an off-centre picture-in-picture.
  // Keep their 3D subject clear beside it. The winner gallery arrives after the finish presentation,
  // so it deliberately recentres the 3D view instead of reserving a corridor it no longer needs.
  const pipBias = finishCamera ? 0.14
    : focusDev ? 0.26
    : (onb && onb.shotType === 'tour-visit') ? 0.4
    : null;
  scene.setPipBias(pipBias != null, pipBias);
  driveRaceCard(d);                           // the versus card that opens a race
  updateCoverageNotice(d);                    // tracking outage: honest hold + explicit viewer notice
  updateWaitingCard(d);                       // only during a declared programme gap
  updateOpeningIdentity($('trwcOpening'), d.race.meta, d.cursorSec);
  updateRegattaReport($('frame'), d.race.meta, d.cursorSec, d.race.teams, id=>{
    const team=d.race.teams.find(t=>t.teamId===id);
    return team && proofFlagURL(presentedTeam(d.race,team),d.race.meta,54,36);
  });
  // Preserve source review diagnostics without a permanent engineering overlay.
  scene.limitedEvidencePicture?.layoutNotice();
  if(hybridClock){
    const draw=scene._completedSolidDraw;
    const worldDrawn=!sceneHeld && draw && draw.time===state.t && !draw.conflicts.length && !draw.unavailable.length;
    const flight=d.race.meta.programmeOpeningFlight;
    const openingVideo=$('replayOpeningFlight');
    const clipOnAir=establishing && flight && flight.startTrackSec<=time && time<flight.endTrackSec;
    const clipReady=updateOpeningClip(openingVideo,hybridClock,flight,!spectatorMode,time);
    // Stream the course before handover. During the covered flight the moving camera
    // would otherwise load an entire off-air route while the fleet and audio are being prepared.
    scene._tiles?.setOpeningCovered?.(clipOnAir && !spectatorMode && clipReady && flight.endTrackSec-time > 8);
    const waitingForCity=clipOnAir && !clipReady && !hybridClock.playing;
    $('frame').classList.toggle('opening-poster',!!waitingForCity);
    const locator=scene.fleetLocator;
    // The film uses the tactical panel to reconnect separated duels. Decode
    // latency, a compact rounding and the opening flight have no map cue.
    if(locator?.root && (scene.hybridViewer.tacticalInset==='off' || establishing || (roster && scene.hybridViewer.tacticalInset!=='on') || (!spectatorMode && !locator.wideMode)))
      locator.root.hidden=true;
    const frame=$('frame');
    const symbols=scene._analysisExposure?.time===state.t ? scene._analysisExposure.ids : [];
    const key=$('replayPositionKey');
    if(key)key.hidden=!worldDrawn || clipOnAir || !symbols.length;
    const board=$('replayOfficialWinner');
    const office=d.race.data?.officialResult;
    const complete=Number.isFinite(res?.maxFinishSec) && res?.finishers?.length===res?.expectedFinishers;
    const resultCover=!spectatorMode && sceneHeld && won && complete && office?.source==='race-office-database' &&
      office.winnerTeamId===res.winner && office.winnerName && time>=res.maxFinishSec;
    board.hidden=!resultCover;
    if(resultCover){
      const team=d.race.teams.find(team=>team.teamId===office.winnerTeamId);
      board.querySelector('span').textContent='Race '+d.race.meta.raceNumber+' · Final result';
      board.querySelector('h2').textContent=(team?.name || office.winnerName)+' wins';
    }
    const pictureReady=clipOnAir ? clipReady : (worldDrawn || resultCover);
    const ready=rosterPhotographs.ready() && pictureReady &&
      (!scene.limitedEvidencePicture || (!scene.limitedEvidencePicture.pending && !scene.limitedEvidencePicture.error));
    frame.dataset.replayPicture=spectatorMode?'spectator':establishing?
      (time<d.race.meta.programmeOpeningFlight.endTrackSec?'city-flight':'course'):
      roster?'roster':(won || resultCover)?'result':'race';
    hybridClock.setPresentationReady(ready);
    $('loading').style.display=ready?'none':'flex';
    if(!ready)$('loading').textContent=sceneHeld && !clipOnAir ? 'Preparing verified race picture…' :
      waitingForCity?'Preparing Stockholm 3D…':'Loading race…';
  }

  // Commentary plays at any speed, but ONLY once sound is enabled — otherwise the opening lines
  // (the welcome, at race-second 0) would be consumed while audio is still locked and then never
  // spoken. The broadcast is frozen at the start until the first click, so nothing is missed.
  //
  // Decide-at-sentence-end (no buffering): each frame, look at which UNITS have come DUE since we last
  // spoke and pick the FRESHEST — only when the speaker is free, so a line is never cut for colour. The
  // older due units are dropped as stale (they belong to a moment that's passed). A PRIORITY call
  // (gun / finish / countdown / penalty) goes next at the nearest sentence boundary; it never cuts a
  // commentator off mid-sentence. A unit may be a split comment's GROUP — once started, its parts read
  // out contiguously unless a committee call temporarily takes the microphone. Advancing spokenUntil
  // to the cursor is what drops the ordinary backlog.
  // A live page may advance visually without a gesture (OBS needs that), but Chromium will reject
  // an HTMLAudioElement until it has received one.  Do not consume commentary into that rejected
  // state: doing so used to advance `spokenUntil`, leaving both the voice and its delivered-audio
  // subtitle empty for a viewer who clicked a few seconds later.  The gateway supplies its click
  // before going on air; an interactive viewer supplies the same one by clicking the picture.
  // Recorded capture has no browser audio lane and keeps its deterministic scheduler unchanged.
  const commentaryReady = !hybridSpec && !programmeIdle && soundReady &&
    (CAPTURE || FEED_KIND !== 'live' || voiceUnlocked || TRUSTED_AUTOPLAY_AUDIO);
  if (commentaryReady) {
    // Returning from an EXTERNAL OBS scene is different from a telemetry camera cut: `programme`
    // remains the active bottom source under every ViewRegatta camera, so only the external cut
    // creates the suspension gap that queues this bridge. It owns the first free microphone and
    // hidden-period commentary is retired before ordinary fresh race narration resumes.
    if (!ttsSpeaking && pendingProgrammeReturnEvent) {
      const returning = pendingProgrammeReturnEvent;
      if (speakEvent(returning)) pendingProgrammeReturnEvent = null;
    }
    let due = null, prio = null, countdownPrio = null, orderedBoatIntro = null;
    // During the structural race identification, ordinary and priority new-race observations wait.
    // This serializes finish → next-race identity → live commentary without cutting the line already
    // on air or alternating two unrelated stories sentence by sentence.
    for (const u of (handoverNarrationLock ? [] : speakUnits)) {
      // A course guide is a single authored explanation.  During it, a countdown or an unrelated
      // colour line must not seize the only voice or pull the viewer away from the route being drawn.
      if (courseGuideActive && !u.parts.some((e) => e.courseGuide)) continue;
      if (u.tSec > spokenUntil && u.tSec <= d.cursorSec) {
        if (courseGuideActive && unitHasCourseGuide(u)) {
          // A course walk is authored as one ordered explanation. Real neural clips can run longer
          // than their conservative schedule, making several chapters due at once. Keep the OLDEST
          // unsaid chapter; choosing the normal freshest unit dropped alternating legs (1/3/5 or
          // 2/4/6 depending on which sentence first owned the lane).
          if (!due) due = u;
          if (u.prio && !prio) prio = u;
        } else if (unitHasBoatIntro(u)) {
          // The line-up is part of the race identification. If the course narration ran long,
          // several introductions can be due together; preserve the OLDEST one instead of applying
          // the live-colour freshest-line policy and showing only the final boat.
          if (!orderedBoatIntro) orderedBoatIntro = u;
        } else {
          due = u;                               // ordinary live commentary deliberately stays freshest
          if (u.prio) prio = u;
        }
        // Preserve every final-ten countdown beat in chronological order. A neural signal clip can
        // mix quietly under commentary; the browser fallback will wait for the next sentence rather
        // than interrupting it.
        if (!countdownPrio && u.parts.some((e) => e.type === 'countdown')) countdownPrio = u;
      }
    }
    if (orderedBoatIntro) {
      due = orderedBoatIntro;
      prio = orderedBoatIntro;
    }
    if (countdownPrio) {
      const countdownEvent = countdownPrio.parts.find((e) => e.type === 'countdown');
      // A real countdown clip has a dedicated bed lane, so start it at its clock time even while
      // the editorial microphone is occupied.  It is intentionally not turned into a priority
      // mic unit afterwards: that would speak it a second time after the commentator finishes.
      if (countdownEvent && hasCountdownBed(countdownEvent)) {
        speakEvent(countdownEvent);
        spokenUntil = Math.max(spokenUntil, countdownPrio.tSec);
        if (due === countdownPrio) due = null;
      } else {
        prio = countdownPrio;
      }
    }
    // Once a final-ten beat is waiting, do not replace it with the later number merely because
    // the render cursor has advanced.  It must claim the lane first; the following beats then
    // become eligible in their natural order.
    const countdownAlreadyQueued = pendingPriorityUnit &&
      pendingPriorityUnit.parts.some((e) => e.type === 'countdown');
    if (prio && prio !== pendingPriorityUnit && prio !== curUnit && !countdownAlreadyQueued &&
        !requiredHandoverIntroUnit && !requiredCourseGuideUnit) {
      // A signal gets the next available sentence boundary. Keep the remainder of a split unit so a
      // tactical explanation resumes after the signal instead of vanishing halfway through.
      pendingPriorityUnit = prio;
      // A countdown is an ordered signal series, never stale colour. Leave later number beats
      // eligible until each one has been mixed or spoken at a sentence boundary; ordinary priority
      // events retain the existing fresh-only behaviour.
      const preservesAuthoredOrder = unitHasCourseGuide(prio) || unitHasBoatIntro(prio);
      if (!prio.parts.some((e) => e.type === 'countdown') && !preservesAuthoredOrder) {
        spokenUntil = d.cursorSec;
      }
      if (curUnit) {
        suspendedUnit = curUnit;
        suspendedPartIdx = curPartIdx;
        curUnit = null;
      }
    }
    if (!ttsSpeaking && !pendingPriorityUnit && !requiredHandoverIntroUnit && requiredCourseGuideUnit) {
      // Never let the first sentence of the course explanation age out while the previous race is
      // being handed over. It is queued before ordinary fresh-only selection, then its subsequent
      // authored chapters retain the normal contiguous guide behaviour.
      pendingPriorityUnit = requiredCourseGuideUnit;
    }
    if (!ttsSpeaking && pendingPriorityUnit) {
      const next = pendingPriorityUnit;
      pendingPriorityUnit = null;
      spokenUntil = Math.max(spokenUntil, next.tSec);
      startUnit(next);
    } else if (!ttsSpeaking && curUnit) {        // a split comment is mid-flight — keep its parts contiguous
      if (curPartIdx < curUnit.parts.length) {
        speakEvent(curUnit.parts[curPartIdx++]);
      } else {
        if (curUnit === handoverIntroInProgress) {
          handoverIntroInProgress = null;
          handoverNarrationLock = false;
        }
        if (curUnit === activeBoatIntroUnit) {
          // Hold this boat through the authored dwell until the following introduction starts. The
          // last boat releases as soon as its line has completed and the race returns to fleet view.
          const laterIntro = speakUnits.some((unit) =>
            unitHasBoatIntro(unit) && unit.tSec > curUnit.tSec);
          if (!laterIntro) {
            activeBoatIntroUnit = null;
            activeBoatIntroDevice = null;
          }
        }
        curUnit = null;
      }
    }
    if (!ttsSpeaking && !curUnit && !pendingPriorityUnit && suspendedUnit) {
      const resume = suspendedUnit;
      const resumeAt = suspendedPartIdx;
      suspendedUnit = null;
      suspendedPartIdx = 0;
      if (resumeAt < resume.parts.length) {
        curUnit = resume;
        curPartIdx = resumeAt;
        speakEvent(curUnit.parts[curPartIdx++]);
      }
    }
    if (!ttsSpeaking && !curUnit && !pendingPriorityUnit && !suspendedUnit && due) {
      // Speaker free — say fresh colour, or the oldest structural boat introduction.
      startUnit(due);
      spokenUntil = unitHasBoatIntro(due) || unitHasCourseGuide(due)
        ? Math.max(spokenUntil, due.tSec) : d.cursorSec;
    }
    // else: speaker busy with only colour due — leave it; when the line ends we re-pick the freshest
    // (the ones that aged out by then are simply dropped). No backlog.
  }

  const showSec=hybridClock ? hybridClock.cursor-hybridSpec.startSec : d.showSec;
  const showLen=hybridSpec ? hybridSpec.endSec-hybridSpec.startSec : d.showLenSec;
  $('seek').value = String(Math.round(showSec / showLen * 1000));
  const hundredths=Math.floor((showSec+1e-7)*100)%100;
  const position=hybridClock && !hybridClock.playing
    ? fmtClock(Math.floor(showSec+1e-7))+'.'+String(hundredths).padStart(2,'0') : fmtClock(showSec);
  $('clock').textContent = `${position} / ${fmtClock(showLen)}`;
  };
  return updatedScene?.then?updatedScene.then(finishFrame):finishFrame();
  });
}

function resumeLiveProgramme(gapMs) {
  if (FEED_KIND !== 'live' || !director) return;
  rejoinLiveEdge({ announceReturn: true });
  console.info(`[broadcast] resumed after ${(gapMs / 1000).toFixed(1)}s hidden - rejoined live`);
}

function rejoinLiveEdge({ announceReturn = false } = {}) {
  if (FEED_KIND !== 'live' || !director) return;
  director.resumeLive();
  stopVoice();
  if (announceReturn) {
    const returnLines = director.race && director.race.meta && director.race.meta.programme &&
      director.race.meta.programme.returnCommentary;
    if (Array.isArray(returnLines) && returnLines.length) {
      pendingProgrammeReturnEvent = returnLines[programmeReturnRotation % returnLines.length];
      programmeReturnRotation += 1;
    }
  }
  requiredHandoverIntroUnit = null;
  requiredCourseGuideUnit = null;
  courseGuideSpeechAnchor = null;
  courseGuideSpeechStarts = new Map();
  resetCountdownDelivery();
  resetStartSignalToneDelivery();
  discardCommentaryAfterResume = true;
}

function takeResumeSample() {
  const sample = frameClock.sample();
  if (sample.resumed) resumeLiveProgramme(sample.gapMs);
  return sample;
}

function loop() {
  const sample = takeResumeSample();
  // Picture and sound have separate browser permission models.  Speech synthesis can remain locked
  // until the first operator gesture, but a live programme must keep moving regardless.  Gating the
  // show clock on `soundReady` turned an audio-autoplay denial into a frozen, apparently still
  // broadcast.  Commentary will join as soon as its own channel is available; the visual clock
  // never waits for it.
  const dt = playing ? sample.dtMs : 0;
  const renderStarted = performance.now();
  renderFrame(dt, speed);
  beacon.tick(renderStarted, performance.now() - renderStarted); // bounded scalar timing only; never stores frames
  requestAnimationFrame(loop);
}

// A visible transition normally arrives before the first resumed rAF. Sampling here resets the
// frame baseline promptly; the rAF fallback above still catches platforms that emit no lifecycle
// event when the whole machine sleeps.
document.addEventListener('visibilitychange', () => {
  if (!CAPTURE && document.visibilityState === 'visible') {
    takeResumeSample();
    recoverProgrammeAudio();
  }
});
window.addEventListener('pageshow', (event) => {
  if (!CAPTURE && event.persisted) {
    takeResumeSample();
    recoverProgrammeAudio();
  }
});

// Deterministic capture harness (enabled by ?capture=1). The recorder drives the page frame by
// frame — each step() advances the show clock by exactly one output frame and renders it — and can
// checkpoint/restore the director + eased-camera state so a mid-capture browser crash resumes from
// the last saved frame instead of restarting. No wall-clock, no audio: the recorder muxes audio.
const guidanceContinuation = new GuidanceContinuation();

function installCaptureHooks() {
  playing = false;                                  // the stepper owns the clock; never free-run
  // Hide the demo transport controls (play/pause, speed, seek, mute, lang) — they overlay the bottom
  // of the 1920×1080 frame, so the recorded video must show only the broadcast picture, not the bar.
  const ctl = document.getElementById('controls'); if (ctl) ctl.style.display = 'none';
  const cam = document.getElementById('camctl'); if (cam) cam.style.display = 'none';   // SpaceMouse control off in the recording
  const fps = +(QP.get('capfps') || 30);
  const captureMediaTimeouts = (options) => {
    const requestedLoadTimeout = Number(options?.mediaLoadTimeoutMs);
    const requestedSeekTimeout = Number(options?.mediaSeekTimeoutMs);
    return {
      load: Number.isFinite(requestedLoadTimeout) && requestedLoadTimeout > 0
        ? requestedLoadTimeout : 650,
      seek: Number.isFinite(requestedSeekTimeout) && requestedSeekTimeout > 0
        ? requestedSeekTimeout : 650,
    };
  };
  let recordedSourceAdvanced=false,recordedCameraInitialized=false;
  window.__cap = {
    ready: true,
    fps,
    async step(options) {
      recordedSourceAdvanced=true;
      const stepStarted = performance.now();
      // Keep worker scheduling independent of the GPU and encoder wall clock.
      await waitLiveHullClearance(scene,director.currentCursorSec()+1/fps);
      beginProducerGeometry();
      try {
        await renderFrame(1000 / fps, 1);
        window.__cap.lastGeometryBatch=await finishProducerGeometry();
      } catch(error) {abortProducerGeometry();throw error;}
      const renderedAt = performance.now();
      // The fixed-clock producer runs outside requestAnimationFrame. Submit the
      // completed picture now so GPU execution can overlap media/DOM settlement;
      // do not block with finish(), read pixels, or advance another source frame.
      scene.renderer.getContext().flush();
      const submittedAt = performance.now();
      const mediaTimeouts = captureMediaTimeouts(options);
      await settleCaptureMedia(activeProgrammeCursorSec, mediaTimeouts.load, mediaTimeouts.seek);
      window.__cap.lastStepTiming = {renderCpuMs:renderedAt-stepStarted,
        gpuSubmitMs:submittedAt-renderedAt,mediaWaitMs:performance.now()-submittedAt};
      // Return the readiness of THIS camera view to the frame recorder. Opening and crash-resume
      // warm-ups cannot predict every later roster/course/finish move; when a move exposes uncached
      // tiles, the recorder redraws this same frame in place before it takes the screenshot.
      return programmeWorldReady();
    },
    mediaState(media) {return {currentTime:producerMediaTime(media),seeking:!!producerMediaSeeking(media)};},
    async settleMedia(options) {
      const mediaTimeouts = captureMediaTimeouts(options);
      await settleCaptureMedia(activeProgrammeCursorSec, mediaTimeouts.load, mediaTimeouts.seek);
    },
    // Re-render the current frame WITHOUT advancing the clock — drives scene/tiles.update() so the
    // photoreal world streams in. The recorder calls this until worldReady() before the first capture,
    // so the video opens on the full landscape (capture mode has no rAF free-run to stream tiles).
    warm() { renderFrame(0, 0); },
    warmRecordedCamera(dtSec) {
      if(recordedSourceAdvanced || !hasRecordedProgrammeBinding(scene) || dtSec!==1/25)
        throw Error('Recorded camera warm-up requires initial verified source binding');
      if(!recordedCameraInitialized){renderFrame(0,0);recordedCameraInitialized=true;}
      scene.__warmRecordedCamera(dtSec);
    },
    worldReady() { return programmeWorldReady(); },
    dirState() {
      const D = director;
      return { nowMs: D.nowMs, cur: D.cur, mode: D.mode, cursorMs: D.cursorMs,
               offIndex: D.offIndex, offCursorMs: D.offCursorMs };
    },
    // Opening warm-up repeatedly advances one camera integration step and then rewinds only the
    // programme clock. It must not use the checkpoint restore below: that deliberately re-binds the
    // race, which discards an asynchronously hydrated fleet before a later main-scene render can
    // prove that the complete models reached the delivered canvas.
    setDirClockState(s) {
      const D = director;
      D.nowMs = s.nowMs; D.cur = s.cur; D.mode = s.mode; D.cursorMs = s.cursorMs;
      D.offIndex = s.offIndex; D.offCursorMs = s.offCursorMs;
      // The next held step must integrate one output frame, even though the
      // previous held frame had the same cursor. Keep camera momentum intact.
      scene.__setCaptureClockTime(D.currentCursorSec());
    },
    setDirState(s) {
      guidanceContinuation.beginRestore();
      this.setDirClockState(s);
      curIndex = -1; spokenUntil = Infinity;        // force a clean re-bind on the next rendered frame
      forceRebind = true;                           // …a REBIND, not a race change — fly no hand-over
    },
    guidanceState(binding, frame) {
      return captureGuidanceHistory(scene, {binding, frame, fps,
        sourceSec: director.currentCursorSec(), raceIndex: director.tick(0, 0).index});
    },
    queueGuidanceState(snapshot, authorization) {
      guidanceContinuation.stage(snapshot, {...authorization, fps});
    },
    guidanceClock() { return {sourceSec: director.currentCursorSec(), raceIndex: director.tick(0, 0).index}; },
    receiverObservation() { return observeReceivers(scene,{sourceSec:director.currentCursorSec()}); },
    camState() { return scene.__camState(); },
    clearanceDiagnostics() { return inspectRenderClearance(scene); },
    integrationDiagnostics(geometry=false) {
      // Capture admission always needs runtime evidence, regardless of historical query flags.
      return { ...integrationReviewDiagnostics(scene,this.shot(),this.dirState(),geometry),
        insetLayout: window.__proofInsetLayoutTrace || null,
        authoredTransition: {schema:scene.feed?.meta?.onboardTransitions?.schema || null,
          viewerOverride:!!scene._viewerCameraOverride,mode:scene._camMode || 'auto',active:scene._authoredTransitionTrace || null},
        originalPictureReview: originalPictureDiagnostics(window.__originalPictureReviewTrace, $('bigShot'), getComputedStyle) };
    },
    // The live scene + the current presentation, for VERIFYING behaviour against the real render
    // (core/tests/shoot_*.mjs drives a headless Chrome and reads these back). Capture/debug surface
    // only — nothing in the broadcast path reads them.
    get scene() { return scene; },
    shot() {
      const s = scene, d = director.tick(0, 0);
      // The camera's own world — whether it is looking at the race being sailed or at another one —
      // comes from the scene itself (`__focusState`), so this hook and the headless focus probe
      // measure the identical thing rather than two hand-rolled copies of it.
      return { ...s.__focusState(),
               areaBox: s._areaBox || null, ceilY: s._ceilY,
               metaIdle: !!(d.race && d.race.meta && d.race.meta.idle), cursorSec: d.cursorSec };
    },
    // The frame recorder stores this sparse envelope next to its screenshots. `renderFrame` has
    // already resolved the actual drone/onboard picture and updated MarineAmbience, so the offline
    // mux does not have to infer height or boat proximity from an authored shot name.
    ambient() { return marineAmbience.snapshot ? marineAmbience.snapshot() : null; },
    ambientMode() {
      const perspective = marineAmbience.snapshot ? marineAmbience.snapshot() : null;
      return perspective?.programmeCameraKind || 'drone';
    },
    setCamState(s) { scene.__setCamState(s); },
  };
}

// Static (non-per-frame) UI strings — set at startup and whenever the language changes.
function applyStaticUi() {
  $('lang').value = lang;
  $('speed').value = String(speed);
  $('playBtn').textContent = playing ? ui().pause : ui().play;
  $('muteBtn').textContent = muted ? ui().voiceOff : ui().voiceOn;
}

async function main() {
  // Pick the data source: config.feed, overridable with ?feed=live|file. FileFeed (demo) reads the
  // static manifest + JSON; LiveFeed streams from LiveFeedServer over SSE (no manifest file — the race
  // header arrives in the `init` message). Both honour the same BroadcastFeed contract, so nothing
  // else in the renderer changes. Loaded lazily.
  const feedKind = FEED_KIND;
  const Feed = FileFeed;
  let manifest, manifestUrl, manifestBytes, recordedPreparation=null;
  const recorderJob=globalThis.__viewregattaRecorderJob??null;
  if(recorderJob && (!CAPTURE || feedKind==='live' || Number(QP.get('capfps')||30)!==25))
    throw Error('Verified recorder input requires recorded capture at25fps');
  if (feedKind === 'live') {
    manifestUrl = location.href;                                  // resolve the events URL against the page
    // winnerGraceS is COUPLED to the producer's RESULT_HOLD_S (45 s, live/race_queue.py): the winner
    // gallery is held for this long after the winner, and the producer must not publish the next
    // race before then or it lands on top of this race's wrap-up. Keep this the LARGER of the two.
    // Both grew together (25→45, 40→60) once the producer's hold was measured against the ~22 s
    // presentation delay: at 25 s the viewer's cursor had passed the winner by three seconds when
    // the next race went up, so the wrap-up the production layer was written for never aired.
    // `?token=` is forwarded to the feed when the producer is running with VR_FEED_TOKEN set.
    // The scene and the feed come from ONE origin, so the token the OBS source URL carries is
    // the same one the SSE needs — the page must pass it on or it locks itself out.
    const _tok = QP.get('token');
    const _events = QP.get('events') || '/events';
    manifest = { races: [{ id: 'live',
                           feed: _tok ? _events + (_events.includes('?') ? '&' : '?') +
                                        'token=' + encodeURIComponent(_tok) : _events }],
                 params: { winnerGraceS: 60, preStartS: 30, fastReplayX: 5 } };
  } else {
    // A versioned analysis service may supply an alternate manifest without replacing this renderer.
    // The URL parameter is the integration seam used by the RIE-directed alpha presentation.
    manifestUrl = new URL(QP.get('manifest') || CFG.manifestUrl, document.baseURI);
    const response=await fetch(manifestUrl);
    manifestBytes=new Uint8Array(await response.arrayBuffer());
    manifest = JSON.parse(new TextDecoder().decode(manifestBytes));
    // ?race=<id> renders a SINGLE race from the manifest (used by the per-race recorder so each demo
    // MP4 covers one flight). Unknown id → leave the full manifest (whole show) rather than blank.
    const only = QP.get('race');
    if (only) {
      const picked = manifest.races.filter((r) => r.id === only);
      if (picked.length) manifest = { ...manifest, races: picked };
    }
  }
  // A race may carry its feed INLINE (manifest entry `data`, the self-contained merged manifest) or
  // reference an external feed file (`feed`, resolved against the manifest URL). Inline wins; live mode
  // always uses `feed` ('/events').
  if(recorderJob)recordedPreparation=await prepareRecordedProgramme({job:recorderJob,
    manifestBytes,manifestUrl,capture:CAPTURE,feedKind});
  if(recordedPreparation) {
    races=[recordedPreparation.feed];
  } else if (manifest.hybrid) {
    hybridSpec=validateHybridProgramme(manifest.hybrid);
    const policyResponse=await fetch(new URL('./replay-policy-8f66ed689c38c3cd.json','https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/app-996b06024df2da9b.js'));
    if(!policyResponse.ok)throw Error('Missing replay picture policy');
    const policy=await policyResponse.json();
    if(policy.programme!==hybridSpec.programmeSha256 || !Array.isArray(policy.windows))throw Error('Replay picture policy belongs to another programme');
    requiredOriginals=policy.windows;
    if (policy.wordCaptions) {
      const bytes=await verifiedHybridBytes(new URL('word-captions.en-89bbc43b7ea996b8.json','https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/app-996b06024df2da9b.js'),policy.wordCaptions.sha256);
      const data=JSON.parse(new TextDecoder().decode(bytes));
      if (data.audioSha256!==hybridSpec.audio.sha256 || !Array.isArray(data.cues) || !data.cues.length ||
        data.cues.some(([a,b,group,text],i)=>!Number.isFinite(a)||!Number.isFinite(b)||a<0||b<=a||
          b>hybridSpec.endSec||!Number.isSafeInteger(group)||typeof text!=='string'||!text.trim()||
          (i && a<data.cues[i-1][1]))) throw Error('Invalid word captions for replay soundtrack');
      replayWordCaptions=data.cues;
    }
    if (RECORD_LAYOUT || feedKind==='live' || manifest.races.length!==1 || manifest.races[0].data)
      throw new Error('Interactive playback requires one externally bound recorded programme.');
    const entry=manifest.races[0];
    const programme=Object.hasOwn(entry,'programme')
      ? await loadProgrammePackage(entry.programme,manifestUrl,{expectedSourceSha256:hybridSpec.programmeSha256})
      : JSON.parse(new TextDecoder().decode(await verifiedHybridBytes(new URL(entry.feed,manifestUrl),hybridSpec.programmeSha256)));
    races=[new FileFeed(programme)];
    const replayMeta=races[0].meta;
    // Reuse the package's bounded, source-timed hull display offsets.
    if (policy.hullCorrections?.length) {
      const review=replayMeta.presentationClearanceReview;
      if (!review?.patches || policy.hullCorrections.some(({window,offsets})=>{
        if (!Array.isArray(window) || window.length!==4 || !window.every(Number.isFinite) ||
          window.some((t,i)=>t<0 || t>hybridSpec.endSec || (i>0 && t<=window[i-1]))) return true;
        return Object.entries(offsets).some(([id,v])=>!Object.hasOwn(races[0].boatMeta,id) ||
          !Array.isArray(v) || v.length!==2 || !v.every(Number.isFinite) || Math.hypot(...v)>2.8 ||
          1.875*Math.hypot(...v)/Math.min(window[1]-window[0],window[3]-window[2])>.35);
      })) throw Error('Invalid bounded hull display correction');
      replayMeta.presentationClearanceReview={...review,patches:[...review.patches,...policy.hullCorrections]};
    }
    if(!policy.edition || !policy.mounts || !policy.openingEndPose)throw Error('Missing reviewed picture edition');
    if(!Array.isArray(policy.insetMotion) || !policy.insetMotion.length)throw Error('Missing source-timed inset edition');
    replayMeta.replayInsetMotion=policy.insetMotion;
    replayMeta.replayDisplayEdition=policy.edition;
    replayMeta.replayCameraSegments=[...policy.edition.shots.flatMap(s=>s.segments),...policy.insetMotion]
      .sort((a,b)=>a.startSec-b.startSec);
    replayMeta.replayFollowSegments=new Map();
    for(const segment of [...replayMeta.replayCameraSegments,...policy.followMotion].sort((a,b)=>a.startSec-b.startSec)){
      const byBoat=replayMeta.replayFollowSegments;
      if(!byBoat.has(segment.boatId))byBoat.set(segment.boatId,[]);
      byBoat.get(segment.boatId).push(segment);
    }
    replayMeta.cameraDisplayRotationDegByRef={...replayMeta.cameraDisplayRotationDegByRef,...policy.mounts};
    replayMeta.replayOpeningEndPose=policy.openingEndPose;
    // Feed positions and the scorer retain their original station timeline.
    replayMeta.replayStationDisplay={presentationMarkOffsets:[
      ...(replayMeta.presentationMarkOffsets || []),...policy.chartStationOffsets]};
    if(hybridSpec.onboardFiles) {
      const binding=hybridSpec.onboardFiles;
      const bytes=await verifiedHybridBytes(new URL(binding.url,manifestUrl),binding.sha256);
      replayCameraTracks=replayCameraIndex(races[0],JSON.parse(new TextDecoder().decode(bytes)),hybridSpec.programmeSha256);
    }
    if(hybridSpec.commentaryProgramme) {
      const commentary=await loadProgrammePackage(hybridSpec.commentaryProgramme,manifestUrl);
      races[0].recordedSpeechProgramme=admitHybridCommentary(programme,commentary,hybridSpec.startSec,hybridSpec.endSec);
    }
    const meta=races[0].meta;
    if (!recordedSpeechSchedule(races[0]).length
        || hybridSpec.startSec < 0 || hybridSpec.endSec > (meta.trackEndUtcMs-meta.trackStartUtcMs)/1000+.05)
      throw new Error('The interactive programme has no matching measured schedule or track window.');
    playing=false; speed=1; soundReady=true; muted=false; lang='en';
    document.documentElement.classList.add('hybrid-programme');
  } else {
    races = await Promise.all(manifest.races.map((r) =>
      Object.hasOwn(r,'programme') ? (async()=>{
        if(Object.hasOwn(r,'data') || feedKind==='live')throw Error('Ambiguous or live recorded programme package');
        return new FileFeed(await loadProgrammePackage(r.programme,manifestUrl));
      })() : r.data ? new FileFeed(r.data) : Feed.load(new URL(r.feed, manifestUrl).href)));
  }
  for(const [index,entry] of manifest.races.entries())if(Object.hasOwn(entry,'recordedClearance')){
    if(feedKind==='live'||(!CAPTURE&&!hybridSpec))throw Error('Recorded clearance requires a recorded programme');
    await bindRecordedClearance(races[index],entry,manifestUrl,{endSec:hybridSpec?.endSec});
  }
  // Pre-rendered neural audio is safe in a live programme whenever the rendered line matches EXACTLY.
  // A stale clip therefore cannot ever say a wrong team, boat or distance: it simply misses and the
  // normal live fallback speaks the new line.  Skipping the index wholesale in live mode threw away
  // high-quality clips for stable material such as the course guide, signals and rule explainers.
  // A visual-only local review does not need to fetch the potentially multi-megabyte neural-audio
  // catalogue before the race world becomes inspectable.  Keep the normal programme path intact;
  // the opt-out is deliberately explicit and is used only by local picture review.
  if (!hybridSpec && !QP.has('skipAudioIndex')) await refreshAudioIndex();
  if (!hybridSpec && !recordedPreparation && feedKind !== 'live') applyReplayCommentaryVariation(races, audioIndex, lang);
  if (feedKind === 'live' && !QP.has('skipAudioIndex')) setInterval(refreshAudioIndex, 5000);
  const directorParams = { ...(manifest.params || {}) };
  if (QP.has('repeat')) directorParams.repeat = _truthy(QP.get('repeat'));
  if (hybridSpec) directorParams.repeat=false;
  director = new Director(races, directorParams, { live: feedKind === 'live', liveLagMs: CFG.liveLagMs });
  // LIVE hand-over to the next race: the feed swapped it in place (no page reload), so re-derive the
  // show clock and force the per-race rebind on the next frame — the SAME path a recorded demo takes
  // when the show moves from one race to the next (`d.index !== curIndex` in renderFrame: setRace,
  // fresh speak units). The scene, the photoreal tiles and the audio stay up.
  for (const r of (feedKind === 'live' ? races : [])) {        // FileFeed: nothing streams in
    r.onRaceChange = () => {
      director.raceChanged();
      curIndex = -1;                    // → renderFrame rebinds scene + commentary on the next frame
      liveRaceSwap = false;              // the mandatory hand-over card and voice release the swap
      prevTileOrder = [];               // boat tiles belong to the previous race's fleet
      windArrowDeg = null;              // re-seed the unwrapped wind arrow (never blend across a seam)
      finishCurrentVoiceBeforeRaceChange();
    };
    // A producer stall can exhaust the 22-second buffer without breaking SSE.  The first recovered
    // delta is current, but the monotonic presentation clock is then still parked at the old edge.
    // Rejoin once and discard commentary for the skipped outage; this is a data recovery, not a
    // return from an external OBS insert, so it deliberately adds no "welcome back" line.
    r.onLiveRecovery = () => {
      rejoinLiveEdge();
      console.info('[broadcast] producer recovered - rejoined delayed live edge');
    };
  }
  if (QP.get('start') === 'gun' && races[0] && races[0].meta.gunUtcMs != null) {
    director.seek(races[0].meta.gunUtcMs);
  }
  if (QP.has('startRace') && races[0] && races[0].meta.gunUtcMs != null) {
    const raceOffset = Number(QP.get('startRace'));
    if (Number.isFinite(raceOffset)) director.seek(races[0].meta.gunUtcMs + raceOffset * 1000);
  }
  // 3D world: 'photoreal' (Google Photorealistic 3D Tiles — textured buildings) or 'terrain' (bare
  // terrain + grey OSM buildings), mapped to the Cesium ion asset id.
  // Precedence: URL ?world= > the event config via feed meta (venue.world) > config.js.
  //
  // The mapping is EXPLICIT and an unknown name falls to TERRAIN. It used to read
  // `_world === 'terrain' ? '1' : '2275207'`, so everything except that one exact string drew
  // photoreal — `?world=none`, `?world=sea` and every misspelling silently bought a Google
  // Photorealistic session (one per page load). Terrain is the cheap bucket, and falling there costs
  // a plainer backdrop where a throw would black the picture on air over a typo. The fall is not
  // silent: it is reported upward, because nobody reads an OBS source's console.
  const _metaVenue = races[0] && races[0].meta && races[0].meta.venue;
  const worldCredit = $('worldCredit');
  const publicWorld = publicVenueWorld(_metaVenue);
  worldCredit.textContent = publicWorld?.attribution || '';
  worldCredit.hidden = !publicWorld;
  const _worldWanted = (QP.get('world') || (_metaVenue && _metaVenue.world) || CFG.world || 'terrain')
    .toLowerCase();
  const worldAssetId = WORLD_ASSET_ID[_worldWanted] || WORLD_ASSET_ID.terrain;
  const _world = worldAssetId === WORLD_ASSET_ID.photoreal ? 'photoreal' : 'terrain';
  if (_world !== _worldWanted) {
    renderWorldRequested = _worldWanted;
    console.warn(`unknown world '${_worldWanted}' — drawing ${_world}`);
  }
  let venueWaterRuntime = null;
  if (visualTheme?.waterWorld === 'venue-asset') {
    const {loadVenueWaterAsset} = await import('https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/venue_water_asset_v1.js');
    const {integrationVenueDescriptor} = await import('https://apps-viewregatta-public-race58.storage.googleapis.com/interactive-58-20261216-r1/core/audience2/assets/visual-v2/venue-water-integration-registry.js');
    if (!visualTheme.competitionWater || visualTheme.waterReview?.mode !== 'auto') {
      throw new Error('Integrated venue proof requires explicit competition-water review');
    }
    const descriptor=integrationVenueDescriptor(_metaVenue);
    if (!descriptor) throw new Error('No registered integrated venue asset');
    venueWaterRuntime=await loadVenueWaterAsset(descriptor,{review:visualTheme.waterAssetReview});
    venueWaterRuntime.sourceDescriptor=descriptor;
    if (venueWaterRuntime.asset.sources?.some(source => source.kind === 'osm')) {
      worldCredit.textContent = [worldCredit.textContent, '© OpenStreetMap contributors'].filter(Boolean).join(' · ');
      worldCredit.hidden = false;
    }
  }
  for(const race of races){await rosterPhotographs.prepare(race);rosterPhotographs.ready();}
  const viewerProfile = hybridSpec && !CAPTURE ? currentPerformanceProfile('auto') : null;
  const performanceRole = viewerProfile?.id === 'light'
    ? 'viewer-mobile' : 'producer';
  document.documentElement.classList.toggle('mobile-replay', performanceRole === 'viewer-mobile');
  scene = new RaceScene($('scene'), races[0], { worldAssetId, lang, visualTheme, venueWaterRuntime, performanceRole, edgeAntialias: viewerProfile?.edgeAntialias, spectatorCamera: !!hybridSpec && !RECORD_LAYOUT, audienceReplay: !!hybridSpec || reviewExcerpt });
  if(recordedPreparation)bindPreparedRecordedProgramme(scene,recordedPreparation);
  // Diagnostic handle, alongside the recorder's `window.__cap`. An operator on a struggling venue box
  // can read `__scene._ad` in the console to see which resolution rung the adaptive scaler settled on
  // and why; it is also what lets the adaptive logic be driven with synthetic frame times in a test.
  window.__scene = scene;
  scene.resize(1920, 1080);   // 3D fills the WHOLE frame; the left panel overlays on top of it
  $('loading').style.display = 'none';
  renderWorld = _world;                      // the beacon (installed at module scope) reports it

  // Hands-off broadcast (OBS browser source, ?feed=live, or ?autoplay): no user gesture ever arrives to
  // unlock playback, so the clock would sit frozen (the loop gates on soundReady). Auto-start here by
  // marking sound ready so the rAF loop advances; the VISUALS never needed a gesture. Audio is not
  // primed only for a renderer which declares the trusted flag that its dedicated launcher paired
  // with Chromium's no-gesture autoplay policy. A normal viewer still needs a real gesture. This is
  // also the reload recovery path: a navigation clears the Web Speech queue even though the Chrome
  // process retains its autoplay policy, so prime a silent utterance again before the first live line.
  // The capture path is excluded — its stepper owns time and recorded narration is clip-backed.
  if (!CAPTURE && !hybridSpec && (feedKind === 'live' || QP.has('autoplay'))) {
    soundReady = true;                          // run the VISUALS hands-off (right for an OBS/CEF source)
    frameClock.reset();
    if (TRUSTED_AUTOPLAY_AUDIO) unlockVoice();   // trusted dedicated renderer: restore voice hands-off
    const ctl = $('controls'); if (ctl) ctl.style.display = 'none';  // hide demo transport bar (speed/seek/…)
  }

  $('playBtn').onclick = () => {
    if (hybridClock) {
      const start=!(hybridClock.playing || hybridClock.resumeAfterBuffer);
      const opening=$('replayOpeningFlight');
      if(start && hybridClock.ready && opening && !opening.hidden && hybridCamera==='auto')
        opening.play().catch(()=>{});
      hybridClock.setPlaying(start);
      return;
    }
    playing = !playing;
    $('playBtn').textContent = playing ? ui().pause : ui().play;
    if (!playing) stopVoice();
    frameClock.reset();
  };
  $('speed').onchange = (e) => { speed = +e.target.value; if (hybridClock) hybridClock.setSpeed(speed); };
  $('muteBtn').onclick = () => {
    muted = !muted;
    if (hybridClock) hybridClock.setMuted(muted);
    if (muted) stopVoice();
    syncWaitingMusic(waitingMusicSpec);
    $('muteBtn').textContent = muted ? ui().voiceOff : ui().voiceOn;
  };
  $('seek').oninput = (e) => {
    if (hybridClock) {
      // Seeking stays in the same qualified race. Invalidating curIndex would
      // start a race handover and leave the paused scene climbing away from it.
      hybridClock.seek(hybridSpec.startSec+(+e.target.value/1000)*(hybridSpec.endSec-hybridSpec.startSec));
      return;
    }
    director.seek(director.startMs + (+e.target.value / 1000) * (director.endMs - director.startMs));
    curIndex = -1; spokenUntil = Infinity; stopVoice();
  };
  $('lang').onchange = (e) => {
    lang = (e.target.value in UI) ? e.target.value : 'en';
    applyStaticUi();
    // The partner boards carry a relationship text ("I samarbete med"), so they are language-bearing
    // scene objects and have to be re-typeset like any other label.
    if (scene) scene.setLang(lang);
    stopVoice();
  };

  if (hybridSpec) {
    const key=document.createElement('span');key.id='replayPositionKey';key.hidden=true;key.textContent='◇ Position only';$('frame').append(key);
    const status=document.createElement('span'); status.id='hybridStatus'; status.role='status';
    status.textContent='Loading verified soundtrack…';
    const camera=document.createElement('select'); camera.id='hybridCamera'; camera.ariaLabel='3D camera';
    const choices=[['auto','Programme camera'],['overview','Fleet overview'],['free','Free camera']];
    for (const team of races[0].teams || []) for (const boat of team.boats || [])
      choices.push([boat.deviceId,`${team.fullName || team.name} ${boatDisplayText(races[0].meta,boat)}`]);
    for (const [value,label] of choices) camera.add(new Option(label,value));
    const setSelection = value => { camera.value = value; hybridCamera = value; };
    scene.hybridViewer = new HybridViewerCamera(scene,
      recordedCameraSampler(races[0].meta.hybridProgrammeCamera, hybridSpec.startSec, hybridSpec.endSec), setSelection);
    scene.hybridViewer.hasInsetColumn=()=>showOnboardInset || scene.hybridViewer.tacticalInset!=='off';
    scene.hybridViewer.transportSpeed=()=>hybridClock?.speed??1;
    scene.hybridViewer.transportPaused=()=>!hybridClock?.playing;
    scene.hybridViewer.reviewedWide=hybridSpec.programmeSha256==='a1eb2bb85008eec6dab3fb36675a3234a79d52cd4884bad8a8f05ac6fee442f4' &&
      races[0].meta.trackStartUtcMs===1786693188435 && races[0].course.center.lat===59.324045 && races[0].course.center.lon===18.046385;
    camera.onchange = () => { setSelection(camera.value); scene.hybridViewer.choose(camera.value); };
    const hint = document.createElement('span');
    hint.id = 'hybridCameraHint';
    hint.textContent = 'Drag to orbit · Scroll or pinch to zoom';
    hint.title = 'After dragging from Programme camera, stop for 5 seconds to fly back. Select Free camera to stay.';
    camera.setAttribute('aria-describedby', hint.id);
    const tactical=document.createElement('select');
    tactical.id='tacticalInsetMode';tactical.setAttribute('aria-label','Tactical inset');
    tactical.setAttribute('aria-controls','replayTacticalInset');
    for(const mode of ['auto','on','off'])tactical.add(new Option('Tactical inset '+mode,mode));
    const tacticalKey='viewregatta:interactive:tactical-inset';
    try{const saved=sessionStorage.getItem(tacticalKey);if(['auto','on','off'].includes(saved))tactical.value=saved;}catch{}
    scene.hybridViewer.tacticalInset=tactical.value;
    tactical.onchange=()=>{
      scene.hybridViewer.tacticalInset=tactical.value;
      if(tactical.value==='off' && scene.fleetLocator?.root)scene.fleetLocator.root.hidden=true;
      try{sessionStorage.setItem(tacticalKey,tactical.value);}catch{}
    };
    // The broadcast theme replaces its entire legacy footer. Keep the optional
    // analysis transcript in the visible frame, independent of either footer.
    $('frame').append($('subtitleSlot'));
    const captions=document.createElement('select'); captions.id='hybridCaptions'; captions.ariaLabel='Subtitles';
    const captionLanguages=semanticCaptionLanguages(recordedCaptionSchedule(races[0]));
    captions.add(new Option('Subtitles off','off'));
    captions.add(new Option('Original transcript','original'));
    if (captionLanguages.length) {
      for (const language of captionLanguages) captions.add(new Option(`Subtitles: ${language}`,language));
      recordedCaptionLanguage=captionLanguages.includes('en') ? 'en' : captionLanguages[0];
      captions.value=recordedCaptionLanguage;
    } else {
      captions.value='original';
    }
    if (!recordedCaptionsEnabled) captions.value='off';
    captions.onchange=()=>{
      recordedCaptionsEnabled=captions.value!=='off';
      recordedCaptionLanguage=['off','original'].includes(captions.value) ? null : captions.value;
    };
    const inset=document.createElement('button');
    inset.type='button'; inset.id='onboardInsetToggle';
    inset.setAttribute('aria-controls','replayDeck');
    const preference='viewregatta:interactive:onboard-inset';
    try{showOnboardInset=sessionStorage.getItem(preference)!=='off';}catch{}
    const updateInsetButton=()=>{
      inset.textContent=showOnboardInset?'Onboard inset on':'Onboard inset off';
      inset.setAttribute('aria-pressed',String(showOnboardInset));
    };
    updateInsetButton();
    inset.onclick=()=>{
      showOnboardInset=!showOnboardInset;
      if(!showOnboardInset){replayDeck?.hide();$('onboardBoatMarker').hidden=true;}
      updateInsetButton();
      try{sessionStorage.setItem(preference,showOnboardInset?'on':'off');}catch{}
    };
    $('controls').append(camera,inset,tactical,captions,status,hint);
    if (performanceRole === 'viewer-mobile') {
      const more = document.createElement('details');
      more.id = 'replaySettings';
      const summary = document.createElement('summary');
      summary.textContent = 'More';
      summary.setAttribute('aria-label','More playback controls');
      const panel = document.createElement('div');
      panel.append($('speed').closest('label'), $('muteBtn'), inset, tactical, captions, $('clock'), hint);
      $('lang').closest('label').hidden = true; // the verified soundtrack has one language
      more.append(summary, panel);
      $('controls').append(more);
      $('seek').setAttribute('aria-label','Race time');
      document.addEventListener('pointerdown', event => {
        if (more.open && !more.contains(event.target)) more.open = false;
      });
      more.addEventListener('keydown', event => {
        if (event.key === 'Escape') { more.open = false; summary.focus(); }
      });
    }
    new ResizeObserver(fitFrame).observe($('controls'));
    $('lang').value='en'; $('lang').disabled=true; $('speed').value='1';
    $('playBtn').textContent=ui().play; $('playBtn').disabled=true;
    const audioUrl = new URL(hybridSpec.audio.url,manifestUrl);
    const audioBlob = performanceRole === 'viewer-mobile'
      ? await verifiedMediaBlob(audioUrl,hybridSpec.audio.sha256,'audio/mp4')
      : new Blob([await verifiedHybridBytes(audioUrl,hybridSpec.audio.sha256)],{type:'audio/mp4'});
    const audio=new Audio(); audio.preload='auto';
    hybridClock=new HybridProgrammeClock(audio,hybridSpec,{presentationReady:false,onSeek(time,options){if(!options?.frameStep)hybridSeekPending=true;},onState(state){
      playing=state.playing; status.textContent=state.message;
      if (performanceRole === 'viewer-mobile') status.hidden = state.ready && !state.error;
      $('playBtn').disabled=(!state.ready && !state.buffering) || !!state.error;
      $('playBtn').textContent=state.playing || state.buffering ? ui().pause : ui().play;
    }});
    if(replayCameraTracks?.size){
      replayDeck=new ReplayDeck($('frame'),mediaBase);


    }
    setupReplayTransport($('frame'),$('playBtn'),hybridClock);
    if(performanceRole!=='viewer-mobile')hint.textContent='Space: play/pause · ←/→: one frame · Shift + ←/→: 5 s';
    audio.src=URL.createObjectURL(audioBlob);
    director.seek(races[0].meta.trackStartUtcMs+hybridSpec.startSec*1000);
    window.__viewRegattaHybrid={clock:hybridClock,camera};
  }

  // SpaceMouse (3Dconnexion) operator camera — OPT-IN (?spacemouse=1 / config.js manualCam), interactive
  // /live browser only, never in the deterministic recorder. The button opens the device on first click
  // (WebHID needs a user gesture), then cycles AUTO→STEER→MANUAL; the puck's own button and the 'm' key
  // cycle too.
  //
  // The control is hidden IN THE MARKUP and revealed here, never the reverse. It used to render
  // visible and be hidden by the `else` below, which is code that runs after `main()` has awaited the
  // feed manifest and the audio index — so every page carried a "🎥 SpaceMouse" button through its
  // whole load, and any early throw left it there for good.
  const smBtn = $('spacemouseBtn');
  const smPill = $('camModePill');
  if (!CAPTURE && MANUAL_CAM && ('hid' in navigator)) {
    const cam = $('camctl');
    if (cam) cam.style.display = '';        // drop the inline hide; the stylesheet's flex applies
    manualCam = new ManualCamera();
    const MODES = ['auto', 'steer', 'manual'];
    const LABELS = { auto: 'AUTO', steer: 'STEER', manual: 'MANUAL' };
    const refreshPill = () => {
      if (!smPill) return;
      smPill.textContent = LABELS[scene._camMode] || 'AUTO';
      smPill.dataset.mode = scene._camMode;
    };
    cycleCamMode = () => {
      const i = MODES.indexOf(scene._camMode);
      scene.setCamMode(MODES[(i + 1) % MODES.length]);
      refreshPill();
    };
    if (smBtn) smBtn.onclick = async () => {
      if (!manualCam.connected) {
        const ok = await manualCam.connect();
        if (!ok) return;
        smBtn.classList.add('on');
        if (smPill) smPill.style.display = '';
        refreshPill();
      } else { cycleCamMode(); }
    };
    window.addEventListener('keydown', (e) => {
      if (manualCam.connected && (e.key === 'm' || e.key === 'M')) cycleCamMode();
    });
  }
  // No `else` hiding it: the markup already does, from first paint. Hiding here as well would put the
  // default in two places, and the one that ran late is the one that was wrong.

  applyStaticUi();         // reflects initial lang / speed / audio (from ?query or config.js)
  window.addEventListener('resize', fitFrame);
  fitFrame();
  if (CAPTURE) installCaptureHooks();   // recorder drives frames via window.__cap; no rAF free-run
  else requestAnimationFrame(loop);
}

main().catch((e) => { $('loading').style.display=''; $('loading').textContent = 'Error: ' + e.message; console.error(e); });
