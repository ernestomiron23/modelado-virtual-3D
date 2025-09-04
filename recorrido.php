<?php include("header.php"); ?>
<section id="recorrido" class="wrap grid" style="gap:20px">
    <div class="card">
      <h2>Recorrido 3D • Visor principal</h2>
        <p>
En este apartado podrás visualizar el recorrido virtual del plantel.  
<strong>Una herramienta diseñada para que los nuevos integrantes conozcan y se familiaricen con cada espacio</strong>, 
descubriendo de manera interactiva las áreas que serán parte de su formación académica.
</p>

      <div class="frame3d reveal">
        <model-viewer id="main-viewer" data-src="assets/models/universidad.glb" alt="Recorrido 3D del campus" camera-controls auto-rotate ar interaction-prompt="auto" exposure="1.2" environment-image="neutral" style="width:100%;height:100%"></model-viewer>
      </div>
      <div class="cta-row">
        <button class="btn" id="btn-autorotate">⏺ Auto-rotate</button>
        <button class="btn" id="btn-wireframe">🧰 Calidad baja (rendimiento)</button>
      </div>
    </div>
  </section>
<?php include("footer.php"); ?>
