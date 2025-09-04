<?php include("header.php"); ?>
<section id="proceso" class="wrap grid" style="gap:20px">
    <div class="card">
      <h2>¿Cómo creamos este sitio y los diseños 3D?</h2>
      <div class="process">
        <div class="step">
          <strong>1) Planeación</strong>
          <p>Definimos objetivos, mapa del sitio y estilo universo (paleta verde oscuro + neón).</p>
        </div>
        <div class="step">
          <strong>2) Captura/Modelado</strong>
          <p>Modelos en Blender / exportación <code>.glb</code> optimizados para web.</p>
        </div>
        <div class="step">
          <strong>3) Texturas</strong>
          <p>Texturas PBR livianas (2048 o menos), compresión y normal maps.</p>
        </div>
        <div class="step">
          <strong>4) Integración</strong>
          <p>Uso de <code>&lt;model-viewer&gt;</code> para orbitar, zoom y auto-rotate.</p>
        </div>
        <div class="step">
          <strong>5) Rendimiento</strong>
          <p>Carga diferida, poster placeholders y lazy rendering.</p>
        </div>
        <div class="step">
          <strong>6) Accesibilidad</strong>
          <p>Contraste, etiquetas y navegación por teclado.</p>
        </div>
      </div>
    </div>

    <div class="card">
      <h2>Galería de modelos</h2>
      <p>Aquí se pueden observar los modelos 3D, mostrando el proceso de diseño de cada uno por separado. Cada modelo puede explorarse con rotación, zoom y vista interactiva para apreciar detalles y texturas.</p>
      <div class="gallery" id="gallery">
        <!-- 1 -->
        <div class="tile reveal">
          <header>Modelo 1</header>
          <model-viewer data-src="assets/models/model1.glb" camera-controls auto-rotate ar interaction-prompt="auto" exposure="1.1" environment-image="neutral"></model-viewer>
          <footer>Edificio E</footer>
        </div>
        <!-- 2 -->
        <div class="tile reveal">
          <header>Modelo 2</header>
          <model-viewer data-src="assets/models/model2.glb" camera-controls auto-rotate ar interaction-prompt="auto" exposure="1.1" environment-image="neutral"></model-viewer>
          <footer>Edificio de Computo</footer>
        </div>
        <!-- 3 -->
        <div class="tile reveal">
          <header>Modelo 3</header>
          <model-viewer data-src="assets/models/model3.glb" camera-controls auto-rotate ar interaction-prompt="auto" exposure="1.1" environment-image="neutral"></model-viewer>
          <footer>Edificio C</footer>
        </div>
        <!-- 4 -->
        <div class="tile reveal">
          <header>Modelo 4</header>
          <model-viewer data-src="assets/models/model4.glb" camera-controls auto-rotate ar interaction-prompt="auto" exposure="1.1" environment-image="neutral"></model-viewer>
          <footer>Papeleria</footer>
        </div>
        <!-- 5 -->
        <div class="tile reveal">
          <header>Modelo 5</header>
          <model-viewer data-src="assets/models/model5.glb" camera-controls auto-rotate ar interaction-prompt="auto" exposure="1.1" environment-image="neutral"></model-viewer>
          <footer>Plaza de Eventos</footer>
        </div>
        <!-- 6 -->
        <div class="tile reveal">
          <header>Modelo 6</header>
          <model-viewer data-src="assets/models/model6.glb" camera-controls auto-rotate ar interaction-prompt="auto" exposure="1.1" environment-image="neutral"></model-viewer>
          <footer>Canchas</footer>
        </div>
        <!-- 7 -->
        <div class="tile reveal">
          <header>Modelo 7</header>
          <model-viewer data-src="assets/models/model7.glb" camera-controls auto-rotate ar interaction-prompt="auto" exposure="1.1" environment-image="neutral"></model-viewer>
          <footer>Palapas</footer>
        </div>
        <!-- 8 -->
        <div class="tile reveal">
          <header>Modelo 8</header>
          <model-viewer data-src="assets/models/model8.glb" camera-controls auto-rotate ar interaction-prompt="auto" exposure="1.1" environment-image="neutral"></model-viewer>
          <footer>Edificio CCAI</footer>
        </div>
        <!-- 9 -->
        <div class="tile reveal">
          <header>Modelo 9</header>
          <model-viewer data-src="assets/models/model9.glb" camera-controls auto-rotate ar interaction-prompt="auto" exposure="1.1" environment-image="neutral"></model-viewer>
          <footer>Cuidado de Bicicletas</footer>
        </div>
        <!-- 10 -->
        <div class="tile reveal">
          <header>Modelo 10</header>
          <model-viewer data-src="assets/models/model10.glb" camera-controls auto-rotate ar interaction-prompt="auto" exposure="1.1" environment-image="neutral"></model-viewer>
          <footer>Entrada</footer>
        </div>
      </div>
    </div>
  </section>
<?php include("footer.php"); ?>
