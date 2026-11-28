import {existsSync, readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

const localKey=process.env.LOCALAPPDATA
 ? resolve(process.env.LOCALAPPDATA,'SightSpeak','local-https','key.pem')
 : null;
const localCertificate=resolve(process.cwd(),'public','sightspeak-local-ca.crt');
const hasLocalCertificate=localKey&&existsSync(localKey)&&existsSync(localCertificate);
if(process.env.SIGHTSPEAK_HTTPS==='1'&&!hasLocalCertificate)
 throw new Error('HTTPS requested, but the local certificate files are missing.');
const https=process.env.SIGHTSPEAK_HTTPS==='1'&&hasLocalCertificate
 ? {key:readFileSync(localKey),cert:readFileSync(localCertificate)}
 : undefined;
const base=process.env.GITHUB_ACTIONS?'/sightspeak/':'/';

export default defineConfig({base,plugins:[react()],server:{https}});