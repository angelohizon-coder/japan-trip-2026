# Japan in winter

A static itinerary for December 17–29, 2026. During the trip, the home page selects today in Japan. Select another date, search the trip, or open a direct link such as `#dec-24`.

- Open **Stops** in the phone’s bottom bar or **Browse stops** in the desktop timeline. Filter by **Must do**, **Rides** or **Japanese**. The Japanese list opens phrases directly.
- Tap **Short on time?** under the day’s priorities for a suggested shortcut. Check **Haneda route** for the three airport options.
- Tap **Done** or **Skipped** to move a card to the bottom. **First unmarked** takes you to the earliest remaining stop. Use **Undo** to reverse the last change, or reopen a card by tapping its selected status. Progress stays in this browser for this site address.
- Tap **Add note** on an activity, then **Save note**. You can edit it any time or remove it by clearing the text and saving. Notes stay in the current browser and work offline.

To take the trip offline, visit the HTTPS site or the localhost preview while connected. In **Trip resources**, choose **Save for offline** and wait for confirmation, then reopen the same site address in that browser. The itinerary and photos are saved locally. External maps and booking pages require a connection.

## Local preview

Open `index.html` in Chrome for a quick preview. To preview over HTTP, install Python 3 if needed, open PowerShell in the folder containing `index.html`, and run the following command.

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Open [December 24 in the local preview](http://127.0.0.1:8080/#dec-24). Press `Ctrl+C` in PowerShell to stop the server.

## GitHub Pages after approval

1. Sign in to GitHub with access to `angelohizon-coder/japan-trip-2026`. From the approved Git checkout containing `index.html`, run `git push -u origin main` after committing any approved changes. Authenticate Git if prompted. The original Word document stays outside the checkout.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **main** and **/(root)**, and save. Branch publishing requires the branch to exist on GitHub first. [GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. After GitHub reports a successful deployment, open the URL shown in **Settings → Pages** and verify `#dec-24` and `#haneda-route`. The default project path uses the repository name, `/japan-trip-2026/`. The site uses relative paths and also runs under `/japan-trip/` if hosted there.

Photo credits and license links appear alongside each image. The My Maps link opens the original external viewer.
