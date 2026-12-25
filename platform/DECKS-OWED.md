# Decks we are waiting on

Read from Google Drive on 25 December 2026. The download cap is 26,214,400 bytes:
a file above it does not come through, so a session whose deck is above the cap is
waiting on a PDF export or a split, not on an upload.

## EB5, folder id 1ZgFCuPiEeXRkPaHvCAB2ejyQK4BWyjzE

| Session | Filename | Bytes | State |
| --- | --- | --- | --- |
| 4 | EB5-Session4-COMPLETE.pptx | 47,887,011 | over the cap, waiting for a PDF or a split |
| 7 | EB5-Session7-COMPLETE.pptx | 27,008,255 | over the cap, waiting for a PDF or a split |

Sessions 1, 2, 3, 5 and 6 came through and are built.

## EB4, folder id 1mnD4vwm6MNRh-M3QfSJWw6l7Se7mA-Cb

| Session | Filename | Bytes | State |
| --- | --- | --- | --- |
| 3 | EB4-Session3-COMPLETE.pptx | 52,082,420 | over the cap, waiting for a PDF or a split |
| 5 | EB4-Session5-COMPLETE.pptx | 31,582,509 | over the cap, waiting for a PDF or a split |
| 7 | EB4-Session7-COMPLETE.pptx | 126,705,432 | over the cap, waiting for a PDF or a split |

Sessions 1, 2, 4 and 6 came through and open. Session 1 is built, Session 2 is
built with its preparation stage absent because its preparation is for Session 3.

## What is owed inside built sessions

- EB5 Session 6: no preparation stage, because it introduces EB5 Session 7.
- EB4 Session 2: no preparation stage, because it introduces EB4 Session 3.
- EB4 Session 4: no preparation stage, because it introduces EB4 Session 5
  (31,582,509 bytes, over the cap). The page is on disk, waiting on its audio.
- EB4 Session 6: no preparation stage, because it introduces EB4 Session 7
  (126,705,432 bytes). Script pushed; page next.
- EB5 Session 5: built and live, and the preparation that introduces it lives in
  EB5 Session 4, so that preparation arrives with Session 4.
