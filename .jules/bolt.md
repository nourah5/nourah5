## 2024-05-20 - Ensure Clean Working Tree After Frontend Verification
**Learning:** The frontend verification process using Playwright scripts generates test artifacts like `.webm` videos, `.png` screenshots, and server log files. Leaving these untracked files in the working directory before submitting a code review request or PR violates clean commit practices.
**Action:** Always include a cleanup step to remove untracked verification artifacts (`verify_feature.py`, `dev_server.log`, `.png`, and `video_dir`) before submitting changes.
