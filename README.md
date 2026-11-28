# SightSpeak starter prototype

Responsive web app starter for VS Code / Antigravity. It includes browser camera access, client-side COCO-SSD object detection, left/centre/right labels, browser speech recognition/synthesis where supported, and OCR using Tesseract.

## Run
1. Install Node.js 18+ (recommended).
2. Extract this ZIP.
3. Open the `SightSpeak` folder in VS Code or Antigravity.
4. Open Terminal in the project folder and run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the Vite URL (usually http://localhost:5173) and grant camera permission.

## Use on a phone
- For a layout preview, open the Vite `Network` URL on a phone connected to the same Wi-Fi network as the laptop.
- Phone camera and microphone access require HTTPS. From the project folder in PowerShell, create a local certificate for the laptop's Wi-Fi IP:
  ```powershell
  $certDir = Join-Path $env:LOCALAPPDATA "SightSpeak\local-https"
  New-Item -ItemType Directory -Force $certDir, public
  openssl req -x509 -newkey rsa:2048 -sha256 -nodes -days 365 -keyout "$certDir\key.pem" -out public\sightspeak-local-ca.crt -subj "/CN=SightSpeak Local HTTPS" -addext "subjectAltName=IP:10.17.105.210" -addext "basicConstraints=critical,CA:TRUE" -addext "keyUsage=critical,digitalSignature,keyEncipherment,keyCertSign,cRLSign" -addext "extendedKeyUsage=serverAuth"
  ```
  Replace `10.17.105.210` with the laptop's current Wi-Fi IP. The private key stays in `%LOCALAPPDATA%\SightSpeak\local-https`, outside the project.
- The normal `npm run dev` is HTTP for laptop use (`http://localhost:5173`). To start a separate HTTPS server for the phone, use a second PowerShell terminal:
  ```powershell
  $env:SIGHTSPEAK_HTTPS = "1"
  npm run dev -- --host 0.0.0.0
  ```
- Use the HTTPS `Network` URL and port printed in that terminal (Vite picks another port if 5173 is already in use). On Android, open `https://<laptop-wi-fi-IP>:<port>/sightspeak-local-ca.crt`, download the certificate, then install it from Android Settings under Security / Encryption & credentials as a CA certificate. Android menu names vary by version. After installing, open `https://<laptop-wi-fi-IP>:<port>/` in Chrome and allow camera and microphone access.
- The certificate is specific to the laptop's current Wi-Fi IP. If the IP changes, generate a new certificate and install its certificate on the phone. Remove the development CA from Android after testing if you no longer need it.
- Use a current mobile browser that supports the required camera and speech APIs. Speech recognition support varies by browser and operating system.

## Public app link
- The GitHub Actions workflow deploys the public site to `https://kavya5534.github.io/sightspeak/` whenever code is pushed to `main`.
- If Pages has not been enabled for the repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source.
- The app uses the browser's online speech-recognition service. A `network` error can mean Chrome's speech service, microphone permission, or selected language is unavailable even when the phone has internet.

## Notes / limitations
- Camera works only on localhost or secure HTTPS.
- COCO-SSD and OCR assets initially require internet/downloads; offline support is not fully configured.
- Speech recognition availability depends on browser and device. Speech synthesis voices depend on OS/browser.
- This is an early prototype: no reliable obstacle-distance sensing, GPS routing, offline maps, production agent/tool framework, AgntID integration, or formal security controls.
- Do not use for independent mobility or safety decisions; use cane/guide dog and appropriate support.
- Browser-based camera detection is a demo of functionality, not validated assistive technology.
