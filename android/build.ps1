# Author: Aniruddha DuttaChowdhury - ADChowdhury
# Release build (not debuggable). Use -Bundle to build the signed .aab instead of the .apk.
# -DebugBuild makes a temporary debuggable APK (WebView debugging) for emulator checks only.
param([switch]$Bundle, [switch]$DebugBuild)
$ErrorActionPreference = 'Stop'
$version = '0.58.41'
$apkName = if ($DebugBuild) { "taskvilla-v$version-debug.apk" } else { "taskvilla-v$version.apk" }
$debugArgs = @(); if ($DebugBuild) { $debugArgs = @('--debug-mode') }
$sdkTask = if (Test-Path -LiteralPath "$env:ANDROID_SDK_ROOT\build-tools\36.0.0\aapt.exe") { $env:ANDROID_SDK_ROOT } else { Join-Path $env:LOCALAPPDATA 'Android\Sdk' }
$buildToolsTask = Join-Path $sdkTask 'build-tools\36.0.0'
$androidJar = "$sdkTask\platforms\android-36\android.jar"
$jdkTask = 'C:\jdk-27'
$bundletool = 'C:\workspace\tools\bundletool\bundletool-all-1.18.3.jar'
$env:JAVA_HOME = $jdkTask
$env:SKIP_JDK_VERSION_CHECK = '1'
$env:JAVA_OPTS = '--enable-native-access=ALL-UNNAMED'
function CheckBuild([string]$step) { if ($LASTEXITCODE -ne 0) { throw "$step failed ($LASTEXITCODE)" } }
Push-Location $PSScriptRoot
try {
 Remove-Item -Recurse -Force work\classes,work\dex -ErrorAction SilentlyContinue
 New-Item -ItemType Directory -Force -Path work\classes,work\dex,signing,"releases\v$version" | Out-Null
 if (!(Test-Path -LiteralPath 'signing\taskvilla-review.keystore')) {
  & "$jdkTask\bin\keytool.exe" -genkeypair -keystore 'signing\taskvilla-review.keystore' -alias taskvilla-review -keyalg RSA -keysize 2048 -validity 10000 -storepass android -keypass android -dname 'CN=Aniruddha DuttaChowdhury, OU=ADChowdhury, O=ADChowdhury, C=IN'
  CheckBuild 'Create review signing key'
 }
 if ($Bundle) {
  # AAB: aapt2 owns the resource IDs, so R.java comes from the same link step.
  Remove-Item -Recurse -Force work\aab -ErrorAction SilentlyContinue
  New-Item -ItemType Directory -Force -Path work\aab\module | Out-Null
  & "$buildToolsTask\aapt2.exe" compile --dir res -o work\aab\res.zip
  CheckBuild 'Compile resources (aapt2)'
  & "$buildToolsTask\aapt2.exe" link --proto-format -o work\aab\proto.apk -I $androidJar --manifest AndroidManifest.xml -A assets --java src --auto-add-overlay work\aab\res.zip
  CheckBuild 'Link resources (aapt2)'
 } else {
  & "$buildToolsTask\aapt.exe" package -f -m -M AndroidManifest.xml -I $androidJar -S res -J src
  CheckBuild 'Generate resources'
 }
 & "$jdkTask\bin\javac.exe" --release 8 -classpath $androidJar -d work\classes (Get-ChildItem -LiteralPath src -Recurse -Filter '*.java' | ForEach-Object FullName)
 CheckBuild 'Compile Java'
 & "$buildToolsTask\d8.bat" --lib $androidJar --min-api 26 --output work\dex (Get-ChildItem -LiteralPath work\classes -Recurse -Filter '*.class' | ForEach-Object FullName)
 CheckBuild 'Compile DEX'
 if ($Bundle) {
  $aabName = "taskvilla-v$version.aab"
  $mod = 'work\aab\module'
  Push-Location $mod
  try { & "$jdkTask\bin\jar.exe" xf ..\proto.apk; CheckBuild 'Unpack proto APK' } finally { Pop-Location }
  New-Item -ItemType Directory -Force -Path "$mod\manifest","$mod\dex" | Out-Null
  Move-Item -Force "$mod\AndroidManifest.xml" "$mod\manifest\AndroidManifest.xml"
  Copy-Item work\dex\classes.dex "$mod\dex\classes.dex"
  & "$jdkTask\bin\jar.exe" cMf work\aab\base.zip -C $mod .
  CheckBuild 'Zip base module'
  Remove-Item -Force "releases\v$version\$aabName" -ErrorAction SilentlyContinue
  & "$jdkTask\bin\java.exe" -jar $bundletool build-bundle --modules=work\aab\base.zip --output="releases\v$version\$aabName"
  CheckBuild 'Build bundle'
  & "$jdkTask\bin\jarsigner.exe" -keystore signing\taskvilla-review.keystore -storepass android -keypass android -sigalg SHA256withRSA -digestalg SHA-256 "releases\v$version\$aabName" taskvilla-review | Out-Null
  CheckBuild 'Sign bundle'
  & "$jdkTask\bin\jarsigner.exe" -verify "releases\v$version\$aabName"
  CheckBuild 'Verify bundle'
  return
 }
 & "$buildToolsTask\aapt.exe" package -f @debugArgs -M AndroidManifest.xml -I $androidJar -S res -A assets -F work\unsigned.apk
 CheckBuild 'Package APK'
 Push-Location work\dex
 try { & "$buildToolsTask\aapt.exe" add -f '..\unsigned.apk' classes.dex; CheckBuild 'Add DEX' } finally { Pop-Location }
 & "$buildToolsTask\zipalign.exe" -f -p 4 work\unsigned.apk work\aligned.apk
 CheckBuild 'Align APK'
 & "$buildToolsTask\apksigner.bat" sign --ks signing\taskvilla-review.keystore --ks-key-alias taskvilla-review --ks-pass pass:android --key-pass pass:android --out "releases\v$version\$apkName" work\aligned.apk
 CheckBuild 'Sign APK'
 & "$buildToolsTask\apksigner.bat" verify --verbose --print-certs "releases\v$version\$apkName"
 CheckBuild 'Verify APK'
} finally { Pop-Location }
