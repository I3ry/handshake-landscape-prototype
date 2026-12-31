const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { jobs } = require('../model');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
test('native clients share the exact fictional web listings', () => {
    assert.deepEqual(JSON.parse(read('shared/jobs.json')), jobs);
});
test('iOS target bundles shared data and supports iPhone and iPad landscape', () => {
    const plist = read('ios/LandscapePrototype/Info.plist');
    const project = read('ios/LandscapePrototype.xcodeproj/project.pbxproj');
    assert.match(plist, /UISupportedInterfaceOrientations~ipad/);
    assert.equal((plist.match(/UIInterfaceOrientationLandscapeLeft/g) || []).length, 2);
    assert.equal((plist.match(/UIInterfaceOrientationLandscapeRight/g) || []).length, 2);
    assert.match(project, /TARGETED_DEVICE_FAMILY = "1,2"/);
    assert.match(project, /\.\.\/shared\/jobs\.json/);
});
test('Android bundles shared jobs without an orientation lock or network permission', () => {
    const manifest = read('android/app/src/main/AndroidManifest.xml');
    const gradle = read('android/app/build.gradle.kts');
    assert.doesNotMatch(manifest, /android:screenOrientation|android\.permission\.INTERNET/);
    assert.match(gradle, /assets\.srcDir\("\.\.\/\.\.\/shared"\)/);
    assert.match(gradle, /kotlin\.plugin\.compose/);
});
