import {
  vhsGlossaryGroups,
  vhsIssues,
  vhsNavGroups,
  vhsParameterGroups,
  vhsPresetSummaries,
  type VhsGlossaryGroup,
  type VhsIssue,
  type VhsNavGroup,
  type VhsParameter,
  type VhsParameterGroup,
  type VhsPresetSummary,
} from './vhs-simulator'

const navGroupLabels = ['Getting started', 'Workflow', 'Parameters', 'Operation and support']

const navCopy: Record<string, Pick<VhsNavGroup['items'][number], 'label' | 'description' | 'keywords'>> = {
  overview: { label: 'Overview and compatibility', description: 'Scope and system requirements', keywords: 'overview compatibility system requirements after effects windows cuda directx cpu' },
  install: { label: 'Installation', description: 'Install, update, and remove', keywords: 'installation update remove uninstall media core aex' },
  'quick-start': { label: 'Built-in presets', description: 'Six ready-made looks', keywords: 'preset looks styles samples' },
  glossary: { label: 'Glossary', description: 'CRT, TVL, RF, and related terms', keywords: 'glossary meaning crt television tvl ccd awb yc rf agc dropout tracking sync' },
  preview: { label: 'Lightweight and Accurate', description: 'Choosing a preview mode', keywords: 'lightweight accurate preview render queue stopped' },
  parameters: { label: 'Parameter index', description: 'Ranges and defaults', keywords: 'parameter index default range' },
  camera: { label: 'Consumer camcorder capture', description: 'Consumer-camera detail, color, and noise', keywords: 'camera camcorder tvl awb ccd chroma clipping low light' },
  'vhs-signal': { label: 'VHS signal and color', description: 'Blur, color bleed, and dub loss', keywords: 'vhs signal yiq color under recording speed tvl rf dub' },
  tape: { label: 'Tape and transport faults', description: 'Jitter, noise, and picture breakup', keywords: 'tape dropout tracking head clogging sync bottom noise transport' },
  crt: { label: 'CRT display and final output', description: 'Scanlines, glow, mask, and curvature', keywords: 'crt scanline bloom shadow mask curvature frame mix output' },
  troubleshooting: { label: 'Troubleshooting', description: 'Symptoms, checks, and fixes', keywords: 'troubleshooting diagnosis no effect missing gpu language crash' },
  terms: { label: 'Terms of Use', description: 'License and usage conditions', keywords: 'terms license commercial organization project delivery redistribution refund warranty liability' },
}

export const vhsNavGroupsEn: VhsNavGroup[] = vhsNavGroups.map((group, index) => ({
  label: navGroupLabels[index] ?? group.label,
  items: group.items.map((item) => ({ ...item, ...navCopy[item.id] })),
}))

type ParameterCopy = Partial<Pick<VhsParameter, 'range' | 'defaultValue' | 'choiceLabels' | 'scopeLabel' | 'guide' | 'related' | 'note'>> & {
  role: string
}

const parameterCopy: Record<string, ParameterCopy> = {
  preset: {
    range: '6 presets + unselected',
    defaultValue: 'Select a Preset',
    choiceLabels: ['Select a Preset', '6 built-in presets'],
    role: 'Choose a look and click Apply This Preset to write its starting values to the visible controls.',
    note: 'After application, the rendered result is determined only by the parameter values shown in the Effect Controls panel.',
  },
  'preview-quality': {
    range: 'Lightweight Preview / Accurate Preview',
    defaultValue: 'Accurate Preview',
    choiceLabels: ['Lightweight Preview', 'Accurate Preview'],
    role: 'Lightweight reduces playback cost. Accurate includes the fine noise and signal-failure stages.',
    guide: 'Use Lightweight to judge motion and timing, then Accurate to judge texture and final output.',
  },
  'accurate-when-stopped': {
    range: 'On / Off',
    defaultValue: 'On',
    role: 'When enabled, this uses Lightweight Preview during playback and switches back to Accurate Preview when playback stops. When disabled, stopped frames also use Lightweight Preview.',
    note: 'Render Queue output always uses Accurate processing, regardless of this setting.',
  },
  'camera-strength': {
    role: 'Raises the combined consumer-camcorder character, including hard edges, chroma softness, clipping, and low-light noise.',
    scopeLabel: 'Camera master',
    guide: 'For modern footage that should read as consumer camcorder material, 45-75% is a useful range.',
  },
  'camera-tvl': {
    role: 'Lower values soften horizontal luma detail and edges, producing the gentler image of an older lens and imaging chain.',
    guide: 'Typical consumer camcorders from the period are roughly 280-380 TVL.',
  },
  'camera-chroma-blur': {
    role: 'Higher values spread color boundaries while preserving more of the luma edge, so color appears lower-resolution than detail.',
    guide: 'A recognizable consumer-camcorder look is usually around 40-70%.',
    related: 'Camera Chroma Offset moves the color image; Camera Chroma Blur widens only its boundaries.',
  },
  'camera-chroma-offset': {
    role: 'Moving away from zero shifts chroma horizontally so red and blue color edges separate from the luma outline.',
    guide: 'Use about -2 to 3 px for subtle misregistration and 3-6 px for an obvious aged look.',
    related: 'Camera Chroma Blur softens color; Camera Chroma Offset moves the entire chroma image left or right.',
  },
  'camera-edge': {
    role: 'Higher values harden edges and create light and dark halos associated with in-camera consumer sharpening.',
    guide: 'A natural consumer-camera range is about 30-60%.',
  },
  'camera-clipping': {
    role: 'Higher values push highlights toward white and shadows toward black, narrowing the apparent dynamic range.',
    guide: 'A natural consumer-camera range is about 25-55%.',
  },
  'ccd-noise': {
    role: 'Higher values add luma and chroma grain to dark areas and make low-light tonal steps coarser.',
    guide: 'Try 30-55% for interiors and 55-85% for visibly underexposed footage.',
  },
  'camera-awb': {
    role: 'Higher values make the overall image drift slowly between warm and cool as an automatic white-balance circuit hunts.',
    guide: 'A natural consumer-camera range is about 15-40%.',
  },
  'recording-speed': {
    range: 'SP / LP / EP',
    defaultValue: 'SP - Standard Play',
    choiceLabels: ['SP - Standard Play', 'LP - Long Play', 'EP - Extended Play'],
    role: 'Moving from SP to LP or EP produces softer detail with more noise and transport instability, like a longer recording mode.',
    scopeLabel: 'Recording mode',
    guide: 'Use SP for standard VHS and EP for common consumer extended-play recording.',
  },
  'vhs-strength': {
    role: 'Raises the combined VHS-stage result, including blur, chroma bleed, noise, tape wear, and transport faults.',
    scopeLabel: 'VHS master',
    guide: 'Use 45-75% for a restrained result and 75-100% for clearly degraded tape.',
  },
  'pixel-scale': {
    role: 'Lower values reduce the working pixel count used by the camera and VHS signal stages, making overall detail coarser.',
    guide: 'About 66.7% gives a roughly 720p working image from a 1080p composition.',
    related: 'This is the digital working resolution before TVL and scan-line limits; it reduces detail in both axes.',
  },
  'luma-bandwidth': {
    role: 'Lower values soften horizontal luma detail and contrast edges, producing the characteristic gentle VHS image.',
    guide: 'Typical VHS SP sits around 200-260 TVL.',
    related: 'Processing Pixel Scale reduces the full working raster; Luma Bandwidth softens only horizontal brightness detail.',
  },
  'vertical-lines': {
    role: 'Lower values remove vertical detail, making the picture softer from top to bottom like an older copied recording.',
    guide: 'Use 480 for normal detail and about 240-360 for an older copy.',
    related: 'TVL controls horizontal detail. Vertical Scan Lines controls vertical detail and is separate from the visible horizontal bands made by CRT Scanlines.',
  },
  'vcr-edge': {
    role: 'Higher values harden luma boundaries and add black-and-white halos around edges.',
    guide: 'About 40-70% usually looks natural.',
  },
  'vhs-chroma-blur': {
    role: 'Higher values spread color farther than luma detail, producing broad VHS-like color bleed.',
    guide: 'Typical VHS is around 45-70%.',
    related: 'VHS Chroma Delay moves the color image; VHS Chroma Bandwidth Blur widens only its boundaries.',
  },
  'vhs-chroma-delay': {
    role: 'Higher values delay chroma horizontally so color trails beyond people and object edges.',
    guide: 'A typical range is about 1-5 px.',
    related: 'Chroma blur spreads color; chroma delay shifts the complete color signal horizontally.',
  },
  'saturation-loss': {
    role: 'Higher values reduce saturation and add a slight warm bias associated with aged tape and copied footage.',
    guide: 'A natural loss is usually around 10-35%.',
  },
  'tape-wear': {
    role: 'Higher values destabilize detail, color, and levels while increasing noise, creating the feel of a heavily used cassette.',
    guide: 'Try 10-25% for well-kept tape and 40-70% for a worn rental cassette.',
    related: 'Dub Generation adds cumulative copy loss; Tape Wear also adds playback instability and noise.',
  },
  'dub-generation': {
    range: '1st-5th generation',
    defaultValue: '1st - Original',
    choiceLabels: ['1st - Original', '2nd - One Copy', '3rd - Two Copies', '4th - Three Copies', '5th - Heavily Dubbed'],
    role: 'Later generations add the blur, fading, and noise that accumulate as a recording is copied repeatedly.',
    guide: 'A copy of a television recording is often 2nd-3rd generation.',
    related: 'Tape Wear represents physical wear and instability; Dub Generation emphasizes accumulated copy blur and fading.',
  },
  'field-persistence': {
    role: 'Higher values add a field-like smear around edges. The effect reconstructs it from neighboring scan lines in the current frame.',
    guide: 'A typical range is about 10-30%.',
  },
  'dot-crawl': {
    role: 'Higher values add moving dots and fine patterns at color boundaries, resembling composite Y/C crosstalk.',
    guide: 'A natural composite-video range is about 15-40%.',
  },
  'rf-nonlinearity': {
    role: 'Higher values crush bright and dark boundaries and noise irregularly, as if the recorded RF signal is approaching its limits.',
    guide: 'A natural range is about 10-35%.',
    related: 'VHS RF Noise Amount controls grain-like noise; RF Nonlinearity controls irregular compression and breakup of strong levels and noise.',
  },
  'vcr-agc': {
    role: 'Higher values make brightness and color density pump slowly as the playback deck automatic gain control hunts.',
    guide: 'A typical range is about 5-20%.',
  },
  'scan-jitter': {
    role: 'Higher values shift narrow horizontal lines left and right, making contours flicker laterally.',
    guide: 'Try 15-35% for ordinary VHS and 40-70% for a poorly tracking deck.',
  },
  'rf-noise': {
    role: 'Higher values add monochrome grain and chroma noise, making the tape signal look weak and rough.',
    guide: 'A clean SP recording is usually around 8-20%.',
    related: 'RF Nonlinearity distorts boundaries and the signal irregularly; VHS RF Noise Amount raises full-frame grain.',
  },
  dropout: {
    role: 'Higher values create more short horizontal streaks and missing picture fragments, like damage to the magnetic layer.',
    guide: 'Try 3-15% for ordinary tape and 20-50% for visibly damaged tape.',
  },
  'tracking-failure': {
    role: 'Higher values offset and break up the picture inside broad horizontal bands, creating severe tracking failure.',
    guide: 'A typical range is 0-12%.',
    related: 'Bottom Switching Distortion affects only the bottom of the frame. Tracking Failure damages broad bands without displacing the whole frame as strongly as Sync Loss.',
  },
  'head-clogging': {
    role: 'Higher values create more broad noise bands that temporarily remove the picture, resembling poor head contact.',
    guide: 'Keep this around 0-5% for ordinary footage.',
  },
  'sync-loss': {
    role: 'Higher values cause full-frame horizontal displacement, vertical rolling, and hue failure for a major picture collapse.',
    guide: 'For ordinary VHS texture, 0% is recommended.',
    related: 'Tracking Failure damages selected horizontal bands; Sync Loss disrupts the position and color of the entire frame.',
  },
  'bottom-distortion': {
    role: 'Higher values pull the bottom edge sideways, emphasizing the characteristic VHS head-switching bend.',
    guide: 'A natural VHS range is about 30-90%.',
    related: 'Tracking Failure creates broad bands; Bottom Switching Distortion stretches only the bottom of the frame.',
  },
  'bottom-height': {
    role: 'Higher values extend the damaged bottom band farther upward and increase the area it occupies.',
    guide: 'A typical band is about 2-5% high.',
    note: 'This control is available when Bottom Switching Distortion or Bottom Noise Band Strength is above 0%.',
  },
  'bottom-strength': {
    role: 'Higher values strengthen grain and contrast inside the bottom band, making it more prominent.',
    guide: 'A natural band is usually around 40-100%.',
  },
  'bottom-grain': {
    role: 'Higher values make the noise particles in the bottom band larger; lower values make them finer.',
    guide: 'About 70-160% usually reads as live-action video.',
    note: 'This control is available when Bottom Noise Band Strength is above 0%.',
  },
  'bottom-chroma': {
    role: 'Higher values shift chroma farther inside the bottom band, strengthening red and blue streaks and flicker.',
    guide: 'A typical range is about 60-120%.',
    note: 'This control is available when Bottom Switching Distortion or Bottom Noise Band Strength is above 0%.',
  },
  'noise-pattern': {
    role: 'Changing the number changes only the placement and shape of noise and damage, without changing their strength.',
    guide: 'Keep the same number across shots in one sequence for consistent damage patterns.',
  },
  'crt-strength': {
    role: 'Raises the combined CRT stage, including scanlines, highlight glow, the RGB mask, and screen curvature.',
    scopeLabel: 'CRT master',
    guide: 'A restrained CRT look is usually around 20-45%.',
    related: 'Set CRT Tube Black Frame to 0% to remove only the border. Set CRT Processing Strength to 0% to disable the complete CRT stage.',
  },
  'crt-frame': {
    role: 'Higher values widen the black outer edge, making the image appear to sit inside a visible CRT tube face.',
    guide: 'Use 0% for full-frame footage and 60-100% when the visible tube face is important.',
    related: 'CRT Processing Strength controls the whole display stage; CRT Tube Black Frame controls only the outer black edge.',
  },
  'crt-scanlines': {
    role: 'Higher values make dark horizontal lines more visible, strengthening the CRT electron-beam pattern.',
    guide: 'At 1080p, try about 25-50%.',
  },
  'crt-bloom': {
    role: 'Higher values spread bright light softly into surrounding pixels, making highlights appear to glow.',
    guide: 'A natural display range is about 20-45%.',
  },
  'crt-mask': {
    role: 'Higher values reveal a fine red, green, and blue grid, like viewing the phosphor structure of a CRT up close.',
    guide: 'For Full HD or larger final output, try about 15-35%.',
    related: 'CRT Scanlines make horizontal dark bands; CRT Shadow Mask overlays a fine RGB pattern.',
    note: 'The mask is reduced automatically at low display resolutions to avoid false grid artifacts.',
  },
  'crt-curvature': {
    role: 'Higher values make the center bulge outward and bend the corners back, strengthening the rounded CRT geometry.',
    guide: 'A natural consumer CRT range is about 10-30%.',
  },
  'final-mix': {
    role: '0% returns the source image, 100% shows the complete processed image, and intermediate values blend the overall effect.',
    scopeLabel: 'Final output',
    guide: 'For a restrained overlay, try about 50-85%.',
    note: 'This control is in the Effect Final Output group.',
  },
}

const groupCopy: Record<string, Pick<VhsParameterGroup, 'label' | 'description'> & Partial<Pick<VhsParameterGroup, 'condition'>>> = {
  'built-in-presets': { label: 'Preset', description: 'Apply one of the six built-in starting looks.' },
  'preview-controls': { label: 'Preview Quality', description: 'Display quality while editing.' },
  'camera-capture': { label: 'Consumer Camcorder Capture', description: 'Consumer-camcorder detail, color, and low-light noise.', condition: 'When Camera Capture Strength is 0%, the remaining camera controls do not affect the image.' },
  'vhs-recording': { label: 'VHS Recording / Resolution', description: 'Recording mode plus horizontal and vertical picture detail.', condition: 'When VHS Processing Strength is 0%, VHS signal and tape-degradation controls do not affect the image.' },
  'vhs-degradation': { label: 'VHS Color / Signal Degradation', description: 'Color bleed, chroma delay, saturation loss, and dub degradation.' },
  'tape-failure': { label: 'VHS Tape / Transport Faults', description: 'Transport jitter, tape damage, sync failure, and bottom-edge noise.', condition: 'When VHS Processing Strength is 0%, noise, tape damage, and transport faults do not affect the image.' },
  'crt-output': { label: 'CRT Display and Final Output', description: 'CRT scanlines, highlight glow, RGB mask, and screen curvature.', condition: 'When CRT Processing Strength is 0%, scanlines, glow, the black frame, and curvature do not affect the image.' },
}

export const vhsParameterGroupsEn: VhsParameterGroup[] = vhsParameterGroups.map((group) => ({
  ...group,
  ...groupCopy[group.id],
  parameters: group.parameters.map((parameter) => ({
    ...parameter,
    label: parameter.labelEn,
    ...parameterCopy[parameter.id],
  })),
}))

const glossaryGroupLabels = ['CRT display', 'Camera and resolution', 'VHS signal and playback']

const glossaryCopy: Record<string, Pick<VhsGlossaryGroup['terms'][number], 'term' | 'termEn' | 'description' | 'keywords'>> = {
  'term-crt': { term: 'CRT', termEn: 'Cathode-Ray Tube', description: 'The television and monitor technology widely used before flat panels. An electron beam scans the screen, producing visible horizontal structure, highlight spread, a fine color pattern, and curved screen geometry.', keywords: 'crt cathode ray tube television monitor electron beam display' },
  'term-scanlines': { term: 'Scanlines', termEn: 'Scanlines', description: 'Individual horizontal lines used to build a video image. Vertical Scan Lines controls vertical picture detail, while CRT Scanlines controls visible horizontal banding; despite the similar names, they are separate parameters.', keywords: 'scanline lines horizontal bands vertical scan lines crt scanlines' },
  'term-bloom': { term: 'Bloom', termEn: 'Phosphor Bloom', description: 'Light from a bright area spreading into nearby pixels. Raising CRT Phosphor Bloom makes white text and lamps glow with a softer edge.', keywords: 'bloom phosphor glow light spread highlight' },
  'term-shadow-mask': { term: 'Shadow mask', termEn: 'Shadow Mask', description: 'A fine metal mask that directs the electron beams to the correct red, green, and blue phosphors. CRT Shadow Mask recreates the RGB pattern seen close to a color CRT.', keywords: 'shadow mask rgb grid phosphor dot' },
  'term-curvature': { term: 'Screen curvature', termEn: 'Screen Curvature', description: 'The outward bulge of an older CRT face. Higher values strengthen the central bulge and the bend toward the corners.', keywords: 'screen curvature crt bulge corner distortion' },
  'term-tvl': { term: 'TVL', termEn: 'Television Lines', description: 'A measure of how much horizontal detail an analog image can distinguish. It is not a pixel count; lower values soften horizontal edges and fine detail.', keywords: 'tvl television lines horizontal resolution bandwidth pixels blur' },
  'term-ccd': { term: 'CCD', termEn: 'Charge-Coupled Device', description: 'An image sensor used in many consumer camcorders. CCD Low-Light Noise/Tonality adds brightness and color noise to darker parts of the picture.', keywords: 'ccd charge coupled device image sensor low light noise' },
  'term-awb': { term: 'AWB', termEn: 'Auto White Balance', description: 'A camera function that adjusts color so a neutral object appears neutral. Slow or uncertain correction makes the whole image drift between warm and cool.', keywords: 'awb auto white balance color temperature warm cool' },
  'term-luma-chroma': { term: 'Luma and chroma', termEn: 'Luma / Chroma', description: 'Luma carries brightness and edge detail; chroma carries color. VHS records color at much lower detail than luma, so color can bleed even when an edge remains visible.', keywords: 'luma chroma y c brightness color bleed' },
  'term-ntsc-j': { term: 'NTSC-J', termEn: 'NTSC Japan', description: 'The analog television system formerly used in Japan. The plug-in models NTSC-J VHS and does not model PAL or SECAM.', keywords: 'ntsc ntsc-j japan analog television pal secam' },
  'term-recording-speed': { term: 'SP, LP, and EP', termEn: 'Recording Speed', description: 'VHS recording speeds. SP is standard play; LP and EP extend recording time. The longer modes generally look softer and show more noise and transport instability.', keywords: 'sp lp ep recording speed standard long extended play' },
  'term-yc': { term: 'Y/C', termEn: 'Luma / Chroma', description: 'Y is the brightness signal and C is the color signal. When they are not separated cleanly, moving dots, fine patterns, and color bleed can appear at color boundaries.', keywords: 'y c luma chroma dot crawl crosstalk color bleed' },
  'term-rf': { term: 'RF', termEn: 'Radio Frequency', description: 'The high-frequency signal recorded on tape and read by the playback heads. RF Noise and RF Nonlinearity recreate roughness and loss in that recorded tape signal.', keywords: 'rf radio frequency tape signal playback head noise nonlinearity' },
  'term-agc': { term: 'AGC', termEn: 'Automatic Gain Control', description: 'Automatic control that stabilizes picture brightness or signal level. Slow response can make brightness and color density pump over time.', keywords: 'agc automatic gain control brightness saturation pump' },
  'term-dropout': { term: 'Dropout', termEn: 'Tape Dropout', description: 'Loss of recorded signal caused by damage to the tape surface or magnetic layer. It appears as short horizontal streaks or missing fragments of the picture.', keywords: 'dropout tape damage magnetic layer horizontal streak missing signal' },
  'term-tracking': { term: 'Tracking', termEn: 'Tracking', description: 'Alignment of the playback head with the recorded tracks on tape. Misalignment causes displaced picture inside broad horizontal bands and strong noise.', keywords: 'tracking playback head tape track horizontal band noise' },
  'term-sync': { term: 'Video sync and sync loss', termEn: 'Video Sync / Sync Loss', description: 'Timing information that positions the picture correctly in the horizontal and vertical directions. Loss of sync can cause horizontal displacement, vertical rolling, and hue failure.', keywords: 'video sync sync loss horizontal vertical roll hue' },
}

export const vhsGlossaryGroupsEn: VhsGlossaryGroup[] = vhsGlossaryGroups.map((group, index) => ({
  label: glossaryGroupLabels[index] ?? group.label,
  terms: group.terms.map((term) => ({ ...term, ...glossaryCopy[term.id] })),
}))

const presetCopy: Record<string, Omit<VhsPresetSummary, 'id'>> = {
  'good-home-sp': { name: 'Good Home SP', appearance: 'A well-kept standard-play recording with slightly softened edges and color.', use: 'Home videos of sports days, trips, and birthdays, or music videos and drama scenes that need only a restrained VHS character.' },
  'long-play-ep': { name: 'Long-Play EP', appearance: 'An extended-play recording with lower detail, broader color bleed, and stronger shadow noise.', use: 'Late-night television recorded unattended, films, sports broadcasts, and other material fitted onto one long cassette.' },
  'multi-generation-dub': { name: 'Multi-Generation Dub', appearance: 'Adds the blur, fading, and noise of a recording copied several times.', use: 'Multi-generation live recordings, unidentified leaked footage, or inserts presented as old archival material.' },
  'worn-rental-crt': { name: 'Rental-Worn CRT', appearance: 'Combines missing tape signal and unstable transport with a CRT display.', use: 'A rental tape playing on a living-room television, or an on-screen TV in an older film or horror scene.' },
  'tracking-failure': { name: 'Tracking Failure', appearance: 'Emphasizes broad horizontal bands, lateral displacement, and bottom-edge breakup.', use: 'The first moments of playback, interruptions in old surveillance recordings, or a brief collapse in horror and accident footage.' },
  'old-camcorder': { name: 'Old Home Video Camera', appearance: 'Adds hard edges, shadow grain, and slowly shifting color.', use: 'Weddings, trips, school events, and night street footage presented from a consumer-camcorder viewpoint.' },
}

export const vhsPresetSummariesEn: VhsPresetSummary[] = vhsPresetSummaries.map((preset) => ({ ...preset, ...presetCopy[preset.id] }))

const issueCopy: Record<string, Omit<VhsIssue, 'id'>> = {
  'not-listed': { question: 'The effect does not appear in the list', answer: 'Quit After Effects and any Adobe application using Dynamic Link. Confirm that the complete distribution folder is installed and that it is the Windows x64 build. Avoid installing an older copy at the same time.', keywords: 'effect missing list installation aex windows x64' },
  'camera-hidden': { question: 'Changing camera controls has no visible effect', answer: 'When Camera Capture Strength is 0%, the remaining camera controls are bypassed. Raise Camera Capture Strength before adjusting them.', keywords: 'camera capture no change strength zero' },
  'ccd-hidden': { question: 'CCD low-light noise is not visible', answer: 'CCD low-light noise is reduced automatically in bright areas. Inspect a dark area at Full resolution and 100% magnification.', keywords: 'ccd low light noise invisible bright full resolution' },
  'temporal-hidden': { question: 'Noise or movement is not visible on a still frame', answer: 'Time-varying controls may not reveal their motion on a single frame. Play several seconds of the composition to evaluate them.', keywords: 'time temporal noise movement still frame playback' },
  'accurate-hidden': { question: 'An Accurate control has no visible effect', answer: 'Controls marked [Accurate] are not rendered in Lightweight Preview. Change Preview Quality to Accurate Preview.', keywords: 'accurate lightweight no effect preview quality' },
  'pixel-scale-hidden': { question: 'Processing Pixel Scale looks unchanged', answer: 'At 100%, the working resolution matches the source. Lower it to about 50-70%, then compare at Full resolution and 100% magnification.', keywords: 'processing pixel scale unchanged 100 50 70 resolution' },
  'gpu-fallback': { question: 'The plug-in is not using the GPU', answer: 'Confirm that no files were moved out of or deleted from the distribution folder, then check the After Effects project settings and GPU driver. If the GPU path is unavailable, the plug-in falls back to CPU processing automatically.', keywords: 'gpu cuda directx cpu fallback files driver' },
  'ui-language': { question: 'The interface is garbled or switches languages', answer: 'This display issue does not change the rendered image. Restart After Effects and reinstall the complete distribution folder if it continues. When Japanese labels cannot be used safely, the plug-in falls back to English labels.', keywords: 'language japanese english garbled ui fallback' },
  'preview-state': { question: 'Playback remains Accurate, or stopped frames remain Lightweight', answer: 'Set Preview Quality to Lightweight Preview and check Use Accurate When Stopped. The state is detected during actual preview playback, not while scrubbing. Render Queue output is always Accurate by design.', keywords: 'lightweight accurate stopped playback render queue' },
  'pixel-vs-tvl': { question: 'Processing Pixel Scale and TVL seem identical', answer: 'Processing Pixel Scale changes the actual working raster. TVL limits horizontal analog luma detail, while Vertical Scan Lines limits vertical detail. Change one control at a time to compare them.', keywords: 'pixel scale tvl vertical lines difference resolution' },
  'crt-frame-zero': { question: 'Setting CRT Tube Black Frame to 0% does not disable the CRT look', answer: 'CRT Tube Black Frame removes only the black outer edge. Set CRT Processing Strength to 0% to disable the complete CRT stage.', keywords: 'crt black frame zero disable' },
  'mask-hidden': { question: 'Fine CRT structure is not visible', answer: 'Avoid Half or Quarter display resolution. Inspect the image at Full resolution and 100% magnification. The shadow mask is reduced automatically at low display resolutions to prevent false grid artifacts.', keywords: 'crt shadow mask scanlines invisible resolution full' },
  'bottom-weak': { question: 'Bottom-edge noise is too weak', answer: 'Bottom Noise Band Height, Bottom Switching Distortion, and Bottom Noise Band Strength set the visibility of the band. Bottom Grain changes particle size only. Raise Bottom Noise Chroma Shift if the color should break up more strongly.', keywords: 'bottom noise weak grain chroma shift distortion' },
  'too-broken': { question: 'The whole image is breaking up too much', answer: 'Lower Sync Loss and Tracking Failure, then check whether Tape Wear and Dub Generation are compounding each other. Finish by reducing VHS Processing Strength or Final Effect Mix.', keywords: 'too much broken sync tracking tape wear final mix' },
}

export const vhsIssuesEn: VhsIssue[] = vhsIssues.map((issue) => ({ ...issue, ...issueCopy[issue.id] }))

export const allVhsNavItemsEn = vhsNavGroupsEn.flatMap((group) => group.items)
export const allVhsParametersEn = vhsParameterGroupsEn.flatMap((group) => group.parameters)
export const allVhsGlossaryTermsEn = vhsGlossaryGroupsEn.flatMap((group) => group.terms)
