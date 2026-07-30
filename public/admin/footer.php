</main>
<footer class="wrap" style="padding:1rem 1rem 3rem;color:#576b7d;font-size:.82rem">
  <p style="margin:0">
    Changes save straight to the live website — there is no separate publish step.
    <?php if (!empty($data['updatedAt'])): ?>
      Last change: <?= e(date('j M Y, g:ia', strtotime($data['updatedAt']))) ?>.
    <?php endif; ?>
  </p>
</footer>
</body>
</html>
