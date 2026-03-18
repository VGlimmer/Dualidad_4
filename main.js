const config = {
    type: Phaser.AUTO,
    width: 360,
    height: 640,
    parent: "juego click",
    backgroundColor: "#ff0404c1",
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: {
        create: crear
    }
};

const game = new Phaser.Game(config)

let boton;
let contador = 0;
let textoContador;
let textoEstado;

let juegoTerminado = false;

function crear() {
    // Pentágono 
    boton = this.add.polygon(
        this.scale.width / 2,
        this.scale.height / 2,
        [0, -80, 76, -25, 47, 65, -47, 65, -76, -25], 
        Phaser.Display.Color.RandomRGB().color // color inicial random
    )

    // Definir la zona interactiva como el propio polígono
    boton.setInteractive(
        new Phaser.Geom.Polygon([
            new Phaser.Geom.Point(0, -80),
            new Phaser.Geom.Point(76, -25),
            new Phaser.Geom.Point(47, 65),
            new Phaser.Geom.Point(-47, 65),
            new Phaser.Geom.Point(-76, -25)
        ]),
        Phaser.Geom.Polygon.Contains
    )

    // Texto centrado dentro del pentágono
    this.add.text(this.scale.width / 2, this.scale.height / 2, "Click", {
        fontSize: "25px",
        color: "#abb767"
    }).setOrigin(0.5)

    // Contador y estado
    textoContador = this.add.text(this.scale.width / 2, 50, "Clics: 0", {
        fontSize: "24px",
        color: "#ffffff"
    }).setOrigin(0.5)

    textoEstado = this.add.text(this.scale.width / 2, 90, "No lo haga compa", {
        fontSize: "24px",
        color: "#ff0000"
    }).setOrigin(0.5)

    // Evento de clic
    boton.on("pointerdown", () => cambiarColor(this))
}

function cambiarColor(scene){
    if(juegoTerminado) return

    scene.tweens.add({
        targets: boton,
        scaleX: 1.2,
        scaleY: 1.2,
        duration: 100,
        yoyo: true
    })

    contador++
    textoContador.setText("Clics: " + contador)

    // Color random en cada clic
    let nuevoColor = Phaser.Display.Color.RandomRGB().color
    boton.setFillStyle(nuevoColor)

    // Condición de fin de juego (ejemplo: 10 clics)
    if(contador >= 10){
        textoEstado.setText("¡oh no... Lo hiciste!")
        boton.disableInteractive()
        juegoTerminado = true
    }
}