# Deploying Sangam Diagnostics Directly to Hostycare (`www.sangamdiagnostics.com`)

Vercel has been completely removed from this project. Your Next.js 16 application now builds as a **self-contained standalone Node.js bundle** (`output: "standalone"`) and deploys automatically from **GitHub Actions -> Hostycare FTP/FTPS** directly into your Hostycare cPanel **"Setup Node.js App"** server.

---

## Step 1: Create the Node.js App in Hostycare cPanel (One-Time Setup)

1. Log in to your **Hostycare cPanel** (`103.243.232.111`).
2. Open **Software -> Setup Node.js App** and click **Create Application**:
   - **Node.js version:** `20.x` (or `22.x` if listed)
   - **Application mode:** `Production`
   - **Application root:** `sangamdiagnostics` *(creates `/home/<cpanel_user>/sangamdiagnostics`)*
   - **Application URL:** `sangamdiagnostics.com` *(cPanel also routes `www.sangamdiagnostics.com` automatically if `www` is an alias/CNAME in your domain)*
   - **Application startup file:** `app.js`
3. Click **Create**.

> Keep `sangamdiagnostics.com` pointed to Hostycare (`103.243.232.111`) — no DNS changes to third-party hosts are needed!

---

## Step 2: Add Hostycare FTP Secrets in GitHub (One-Time Setup)

Open your GitHub repository **Settings -> Secrets and variables -> Actions**:

### Repository Secrets (`New repository secret`)
| Secret Name | Value |
| :--- | :--- |
| `FTP_SERVER` | Your Hostycare FTP host (e.g. `ftp.sangamdiagnostics.com` or `103.243.232.111`) |
| `FTP_USERNAME` | Your Hostycare cPanel username (or dedicated FTP account username) |
| `FTP_PASSWORD` | Your Hostycare cPanel / FTP password |

### Optional Repository Variables (`Variables` tab, only if non-default)
| Variable Name | Default | When to Change |
| :--- | :--- | :--- |
| `FTP_TARGET_DIR` | `/sangamdiagnostics/` | Set to `./` ONLY if you created a dedicated FTP sub-account scoped directly to `/home/<cpanel_user>/sangamdiagnostics` |
| `FTP_PROTOCOL` | `ftps` | Change to `ftp` if Hostycare rejects TLS over port 21 |
| `FTP_PORT` | `21` | Only change if your Hostycare FTP uses a custom port |
| `FTP_SECURITY` | `loose` | Set to `strict` only if your FTP server certificate exactly matches `FTP_SERVER` |

---

## Step 3: Trigger Deploy & Verify Live Site

1. Go to GitHub **Actions -> Deploy Sangam Diagnostics to Hostycare -> Run workflow** (after adding the secrets above, or push any commit to `main`).
2. The workflow compiles Next.js on Linux, bundles `.next/standalone`, `.next/static`, `public/`, `.data/`, `app.js`, and `tmp/restart.txt`, and syncs them directly to Hostycare over FTP/FTPS.
3. In Hostycare cPanel -> **Setup Node.js App**, click **Restart** once after the very first upload (future FTP deploys update `tmp/restart.txt` automatically).
4. Visit `https://www.sangamdiagnostics.com` and verify `/`, `/rate-list`, `/tests`, `/packages`, and `/api/tests`.

### Manual Upload Fallback
Each GitHub Actions run also attaches **`sangam-hostycare-bundle.zip`** under Workflow Artifacts for 7 days if you ever want to upload and extract manually via **cPanel File Manager**.

### Local Bundle Command
```bash
npm run build:hostycare
```
Generates `./deploy-bundle/` locally with `app.js` + `server.js` ready to run via `node app.js`.
