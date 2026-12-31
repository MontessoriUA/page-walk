# Виртуальный iPhone или iPad нужной модели и версии системы: TYPE — «iPhone 15», OSV — 26
set -e
read RT VER TIP <<< "$(python3 - <<'PY'
import json, os, subprocess
j = lambda *a: json.loads(subprocess.check_output(['xcrun', 'simctl', 'list', *a, '-j']))
v = os.environ['OSV']; r = [x for x in j('runtimes')['runtimes'] if x.get('isAvailable') and '.iOS-' in x['identifier'] and (x['version'] == v or x['version'].startswith(v + '.')) and any(d['name'] == os.environ['TYPE'] for d in x.get('supportedDeviceTypes', []))]   # наборов одной версии бывает два, и не каждый умеет эту модель
r.sort(key=lambda x: [int(n) for n in x['version'].split('.')]); t = [d['identifier'] for d in j('devicetypes')['devicetypes'] if d['name'] == os.environ['TYPE']]
print(r[-1]['identifier'], r[-1]['version'], t[0])
PY
)"
echo "system $VER, $TIP"
defaults write com.apple.iphonesimulator ConnectHardwareKeyboard -bool false
UDID=$(xcrun simctl create walk "$TIP" "$RT"); xcrun simctl boot "$UDID"; open -a Simulator --args -CurrentDeviceUDID "$UDID" || true
xcrun simctl bootstatus "$UDID" -b > /dev/null; echo "ready"
# Xcode 27: окна Simulator больше нет, вместо него DeviceHub. Appium окна не видит и перезапускает телефон, это две минуты и частый отказ — работаем без окна (31.12.2026)
if [ -d "$(xcode-select -p)/../Applications/DeviceHub.app" ]; then echo "MC_BEZ_OKNA=1" >> "$GITHUB_ENV"; echo "no window"; fi
echo "MC_UDID=$UDID" >> "$GITHUB_ENV"; echo "MC_OS=$VER" >> "$GITHUB_ENV"
