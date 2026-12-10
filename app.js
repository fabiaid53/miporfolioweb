const contenido = document.getElementById("contenido-dinamico");

document.getElementById("btn-sobre-mi").addEventListener("click", () => {
  contenido.innerHTML = `
    <h3>Sobre mí</h3>
    <p>
      Soy una desarrolladora Python especializada en aplicaciones web con Django y tecnologías frontend.
      Experiencia en desarrollo de proyectos, diseño de bases de datos, creación de interfaces web
      y automatización de procesos .
      Interés en arquitecturas backend modernas, APIs REST y desarrollo de soluciones escalables
    </p>
  `;
});
document.getElementById("btn-certificados").addEventListener("click", () => {

    contenido.innerHTML = `
        <h3>📜 Certificaciones</h3>

        <p>
            Puedes consultar todos mis certificados y diplomas
            en el siguiente enlace:
        </p>

        <a
            href="https://drive.google.com/drive/folders/1QCTQ7kGw_sLciujL_kWeLgcS5j7oXfnx?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-certificados"
        >
            Ver certificados →
        </a>
    `;

});


document.getElementById("btn-proyectos").addEventListener("click", () => {
  contenido.innerHTML = `
    <h3>Portfolio de desarrollo</h3>
    <ul>
      <li>Proyectos Django</li>
      <li>Aplicaciones Python</li>
      <li>EcoTech Solutions</li>
      <li>Desarrollo web</li>
      <li>Proyectos experimentales de IA</li>
      <li>Automatizaciones con n8n</li>


    </ul>
  `;
});

document.getElementById("btn-contacto").addEventListener("click", () => {
  contenido.innerHTML = `
    <h3>Contacto</h3>
    <p>📧 fabianaida@outlook.com</p>
    <p>💼 https://www.linkedin.com/in/fabi-aid-tango1953/
    <p>🐙https://github.com/soypamelo1974-wq 
    <p> 📞 tel +54 9 261 3627457</p>
  `;
});

document.getElementById("btn-pdf").addEventListener("click", () => {
  window.print();
});

document.getElementById("btn-videos").addEventListener("click", () => {
  document.getElementById("video-principal").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});