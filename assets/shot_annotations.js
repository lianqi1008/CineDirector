/* Reorganize the existing annotation nodes, preserving their playback handlers. */
(function () {
  'use strict';
  document.querySelectorAll('.sample').forEach(function (sample) {
    var stage = sample.querySelector('.stage');
    var source = stage && stage.querySelector('.src');
    if (!source) return;
    stage.classList.add('shot-workbench');
    var heading = stage.querySelector('h5 em');
    if (heading) heading.textContent = 'Choose a shot or play the source scene. Annotations follow playback.';
    var layout = document.createElement('div'); layout.className = 'shot-workbench-layout';
    var media = document.createElement('div'); media.className = 'shot-workbench-media';
    var annotations = document.createElement('div'); annotations.className = 'shot-workbench-annotations';
    source.before(layout); layout.append(media, annotations);
    media.append(source.querySelector('figure.tile'));
    var video = media.querySelector('video');
    var selector = source.querySelector('.tl-row.shots');
    var label = document.createElement('p'); label.className = 'shot-selector-label';
    label.textContent = 'Explore the eight source shots'; media.append(label, selector);
    selector.querySelector('.tl-lab').remove();
    selector.querySelectorAll('button').forEach(function (button, i) {
      button.setAttribute('aria-label', 'Show annotations for shot ' + (i + 1));
    });
    var continuity = document.createElement('details'); continuity.className = 'shot-continuity';
    var summary = document.createElement('summary'); summary.textContent = 'Scene continuity across shots';
    continuity.append(summary, source.querySelector('.timeline')); media.append(continuity);
    var note = document.createElement('p'); note.className = 'shot-source-note';
    note.textContent = 'Original film excerpt · all times are relative to the source scene. Select an action time to inspect its evidence.';
    media.append(note); source.remove();
    var panels = Array.from(stage.querySelectorAll('.shotpanel'));
    panels.forEach(function (panel, index) {
      annotations.append(panel);
      var columns = panel.querySelector('.sp-grid');
      var first = columns.firstElementChild;
      var facts = document.createElement('dl'); facts.className = 'shot-facts';
      ['Camera', 'Composition', 'Setting'].forEach(function (title) {
        var h = Array.from(first.querySelectorAll('h6')).find(function (x) { return x.textContent === title; });
        if (!h) return;
        var row = document.createElement('div'); var dt = document.createElement('dt');
        dt.textContent = title; var dd = document.createElement('dd');
        dd.append(h.nextElementSibling); row.append(dt, dd); facts.append(row); h.remove();
      });
      panel.querySelector('.shot-kf').after(facts);
      panel.querySelectorAll('.tm').forEach(function (time) {
        var match = time.textContent.match(/([\d.]+)–([\d.]+) s/);
        if (!match) return;
        var button = document.createElement('button'); button.className = 'shot-action-seek';
        button.type = 'button'; button.textContent = time.textContent;
        button.dataset.time = match[1];
        button.setAttribute('aria-label', 'Inspect action at ' + match[1] + ' seconds');
        button.onclick = function () {
          var t = Number(button.dataset.time);
          video.pause();
          if (video.readyState >= 1) video.currentTime = t;
          else { video.addEventListener('loadedmetadata', function () { video.currentTime = t; }, {once:true}); video.load(); }
        };
        time.replaceWith(button);
      });
      var payload = window.cineShotNotes;
      var notes = payload && payload.shots[index];
      if (notes) {
        var details = document.createElement('details'); details.className = 'shot-evidence-notes';
        var title = document.createElement('summary'); title.textContent = 'Evidence and annotation limits'; details.append(title);
        function paragraph(label, content) {
          var p = document.createElement('p'); var b = document.createElement('b'); b.textContent = label + ' ';
          p.append(b, document.createTextNode(content)); details.append(p);
        }
        notes.uncertainty.forEach(function (x) { paragraph('Camera / visibility:', x); });
        notes.actions.forEach(function (action, i) {
          action.uncertainty.forEach(function (x) { paragraph('Action ' + (i+1) + ':', x); });
          paragraph('Action ' + (i+1) + ' evidence frames:', action.evidence_frames.join(', '));
        });
        notes.dialogue_notes.forEach(function (x) { paragraph('Dialogue:', x); });
        panel.append(details);
      }
    });
    function sync() {
      sample.querySelectorAll('.seg-shot').forEach(function (button) {
        button.setAttribute('aria-pressed', button.classList.contains('on') ? 'true' : 'false');
      });
    }
    new MutationObserver(sync).observe(annotations, {subtree:true, attributes:true, attributeFilter:['hidden']});
    sync();
  });
}());
