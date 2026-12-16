# Make / Believe

A static tutorial site with three embedded canvas experiments. Serve this directory with `python3 -m http.server 8000` and open http://localhost:8000. No application build step or API key is needed. The optional Google Fonts stylesheet requires a network connection; system fonts are the fallback.

The prompts shown in the site describe the implemented features. This project was created in a single coding session with human-directed AI assistance; they are concise build briefs, not a verbatim transcript of every instruction or an assertion that the first generation worked without changes.

Deploy this directory as a Render static site connected to a Git repository. Use a publish directory pointing to this folder (or `.` if this folder is the repository root), and a no-op build command such as `true`. Choose a distinctive readable service name and verify the resulting URL in Render; name availability is not guaranteed.
